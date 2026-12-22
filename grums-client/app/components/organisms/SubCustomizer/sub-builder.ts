import { DEFAULT_INGREDIENTS } from "@/app/common/util/recepies";

export function getDefaultIds(itemId: string) : string[] {
  return DEFAULT_INGREDIENTS[itemId ?? []].map(defaultMod => defaultMod.id);
}