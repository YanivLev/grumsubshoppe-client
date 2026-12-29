import { IItem } from "@/app/common/interfaces/item.interface";
import { IModifier, IModifierGroup } from "@/app/common/interfaces/modifier.interface";
import { DEFAULT_INGREDIENTS } from "@/app/common/util/recepies";
import { ICartItem, ICartModifier } from "@/app/store/cart.store";

export type Selections = {
    selectedIds: string[];
    extraIds: string[];
    lightIds: string[];
    quantity: number;
    note: string;
}

export type Replacement = { added: IModifier; removed: IModifier };

export function getDefaultIds(itemId: string) : string[] {
    return (DEFAULT_INGREDIENTS[itemId] ?? []).map(defaultMod => defaultMod.id);
}

export function getAllModifiers(groups: IModifierGroup[]): IModifier[] {
    return groups.flatMap(group => group.modifiers?.elements ?? []);
}

export function getRemovedDefaults(itemId: string, groups: IModifierGroup[], selectedIds: string[]) : IModifier[] {
    const removedIds = getDefaultIds(itemId).filter(id => !selectedIds.includes(id));
    return getAllModifiers(groups).filter(modifier => removedIds.includes(modifier.id));
}

export function calculatePrice(item: IItem, groups: IModifierGroup[], selections: Selections) : number {
    const defaultIds = getDefaultIds(item.id);
    const selectedModifiers = getAllModifiers(groups).filter(mod => selections.selectedIds.includes(mod.id));
    const repalcementIds = getReplacements(item.id, groups, selections).map(replacement => replacement.added.id);
    
    const modifiersPrice = selectedModifiers.reduce((sum, modifier) => {
        const isReplacement = repalcementIds.includes(modifier.id);
        const isDefault = defaultIds.includes(modifier.id);
        const isExtra = selections.extraIds.includes(modifier.id);
        const price = modifier.price ?? 0;

        if (isDefault) return sum + (isExtra ? price : 0);
        return sum + getModifierPrice(price, isDefault, isExtra, isReplacement);
    }, 0);

    return ((item.price ?? 0) + modifiersPrice) * selections.quantity;
}

export function getReplacements(itemId: string, groups: IModifierGroup[], selections: Selections): Replacement[] {
  const defaultIds = getDefaultIds(itemId);

  return groups.flatMap(group => {
    const modifiers = group.modifiers?.elements ?? [];

    const removed = modifiers.filter(mod => defaultIds.includes(mod.id) && !selections.selectedIds.includes(mod.id));
    const added = modifiers.filter(mod =>
        selections.selectedIds.includes(mod.id) &&
        (!defaultIds.includes(mod.id) || selections.extraIds.includes(mod.id))
      );

    const pairCount = Math.min(added.length, removed.length);
    return added.slice(0, pairCount).map((mod, i) => ({ added: mod, removed: removed[i] }));
  });
}

export function getModifierLabel(mod: ICartModifier) : string {
    if (mod.isReplacement && mod.replacedName) return `${mod.name} instead of ${mod.replacedName}`;
    if (mod.isExtra) return `Extra ${mod.name}`;
    if (mod.isLight) return `Light ${mod.name}`;
    if (!mod.isDefault) return `Add ${mod.name}`;
    return mod.name;
}

export function getModifierPrice(price: number, isDefault: boolean, isExtra: boolean, isReplacement: boolean): number {
    if (isReplacement) return isExtra && !isDefault ? price: 0;
    if (isDefault) return isExtra ? price : 0;
    return isExtra ? price * 2 : price;
}

export function getInitialSelections(defaultIds: string[], editCartItem?: ICartItem): Selections {
    if (!editCartItem) return {selectedIds: defaultIds, extraIds: [], lightIds: [], quantity: 1, note: ''};
    return {
        selectedIds: editCartItem.modifiers.map(mod => mod.id),
        extraIds: editCartItem.modifiers.filter(mod => mod.isExtra).map(mod => mod.id),
        lightIds: editCartItem.modifiers.filter(mod => mod.isLight).map(mod => mod.id),
        quantity: editCartItem.quantity,
        note: editCartItem.note ?? ''
    }
}

export function buildCartItem(item: IItem, groups: IModifierGroup[], selections: Selections, itemPath: string): Omit<ICartItem, 'cartItemId'> {
    const defaultIds = getDefaultIds(item.id);
    const selectedModifiers = getAllModifiers(groups).filter(mod => selections.selectedIds.includes(mod.id));
    const replacements = getReplacements(item.id, groups, selections);
    const replacedIds = replacements.map(r => r.removed.id);

    return {
        itemId: item.id,
        name: item.name,
        basePrice: item.price ?? 0,
        modifiers: selectedModifiers.map(mod => ({
            id: mod.id,
            name: mod.name,
            price: mod.price ?? 0,
            isDefault: defaultIds.includes(mod.id),
            isExtra: selections.extraIds.includes(mod.id),
            isLight: selections.lightIds.includes(mod.id),
            isReplacement: replacements.some(r => r.added.id === mod.id),
            replacedName: replacements.find(r => r.added.id === mod.id)?.removed.name,
        })),
        removedModifiers: getRemovedDefaults(item.id, groups, selections.selectedIds)
            .filter(mod => !replacedIds.includes(mod.id))
            .map(mod => ({ id: mod.id, name: mod.name })
        ),
        quantity: selections.quantity,
        totalPrice: calculatePrice(item, groups, selections),
        itemPath: itemPath,
        note: selections.note || undefined,
    };
}