import 'server-only';
import { unstable_cacheLife as cacheLife } from 'next/cache';
import { get } from '@/app/common/util/server-requests';
import { ICategory } from '@/app/common/interfaces/category.interface';
import { IItem } from '@/app/common/interfaces/item.interface';
import { IItemGroup } from '@/app/common/interfaces/item-group.interface';
import { IMenuSection, MenuCard } from '@/app/common/interfaces/menu.interface';

export async function getMenu(): Promise<IMenuSection[]> {
    'use cache';
    cacheLife('hours');
  
    const [categories, groups]: [ICategory[], IItemGroup[]] = await Promise.all([
      get('clover/inventory/categories'),
      get('clover/inventory/item-groups'),
    ]);

    const groupByItemId = new Map<string, IItemGroup>();
    for (const group of groups) {
      for (const item of group.items?.elements ?? []) {
        groupByItemId.set(item.id, group);
      }
    }

    return categories.map(category => {
      const cards: MenuCard[] = [];
      const seenGroupIds = new Set<string>();
  
      for (const item of category.items?.elements ?? []) {
        const group = groupByItemId.get(item.id);
        if (!group) {
          cards.push(item);
        } else if (!seenGroupIds.has(group.id)) {
          seenGroupIds.add(group.id);
          cards.push(group);
        }
      }
  
      return { id: category.id, name: category.name, cards };
    });
  }