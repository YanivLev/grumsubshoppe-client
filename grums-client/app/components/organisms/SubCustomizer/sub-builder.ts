import { IModifier, IModifierGroup } from "@/app/common/interfaces/modifier.interface";
import { DEFAULT_INGREDIENTS } from "@/app/common/util/recepies";

export function getDefaultIds(itemId: string) : string[] {
  return DEFAULT_INGREDIENTS[itemId ?? []].map(defaultMod => defaultMod.id);
}

export function getAllModifiers(groups: IModifierGroup[]): IModifier[] {
    return groups.flatMap(group => group.modifiers?.elements ?? []);
}

export function getRemovedDefaults(itemId: string, groups: IModifierGroup[], selectedIds: string[]) : IModifier[] {
    const removedIds = getDefaultIds(itemId).filter(id => !selectedIds.includes(id));
    return getAllModifiers(groups).filter(modifier => removedIds.includes(modifier.id));
}