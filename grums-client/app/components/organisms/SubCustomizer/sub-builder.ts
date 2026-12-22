import { IItem } from "@/app/common/interfaces/item.interface";
import { IModifier, IModifierGroup } from "@/app/common/interfaces/modifier.interface";
import { DEFAULT_INGREDIENTS } from "@/app/common/util/recepies";

export type Selections = {
    selectedIds: string[];
    extraIds: string[];
    lightIds: string[];
    quantity: number;
    note: string;
}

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
    
    const modifiersPrice = selectedModifiers.reduce((sum, modifier) => {
        const isDefault = defaultIds.includes(modifier.id);
        const isExtra = selections.extraIds.includes(modifier.id);
        const price = modifier.price ?? 0;

        if (isDefault) return sum + (isExtra ? price : 0);
        return sum + (isExtra ? price * 2 : price);
    }, 0);

    return ((item.price ?? 0) + modifiersPrice) * selections.quantity;
}