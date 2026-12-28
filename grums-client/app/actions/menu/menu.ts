import 'server-only';
import { unstable_cacheLife as cacheLife } from 'next/cache';
import { get } from '@/app/common/util/server-requests';
import { ICategory } from '@/app/common/interfaces/category.interface';
import { IItem } from '@/app/common/interfaces/item.interface';
import { IItemGroup } from '@/app/common/interfaces/item-group.interface';
import { IMenuSection, MenuCard } from '@/app/common/interfaces/menu.interface';

async function getCategories(): Promise<ICategory[]> {
    'use cache'
    cacheLife('hours');
    return await get('clover/inventory/categories');
}

async function getItemGroup (id: string): Promise<IItemGroup> {
    'use cache';
    cacheLife('hours');
    return get(`clover/inventory/item-groups/${id}`);
}

async function getCategoryCards(categoryId: string): Promise<MenuCard[]> {
    'use cache'
    cacheLife('hours');
    const items: IItem[] = await get(`clover/inventory/categories/${categoryId}`);

    const groupIds = [...new Set(items.filter(item => item.itemGroup).map(item => item.itemGroup!.id))];
    const groups = await Promise.all(groupIds.map(getItemGroup));
    const groupsById = new Map(groups.map(group => [group.id, group]));  

    const cards: MenuCard[] = [];
    const seenGroupIds = new Set<string>();
    for (const item of items) {
        if (!item.itemGroup) {
            cards.push(item);
        } else if(!seenGroupIds.has(item.itemGroup.id)) {
            seenGroupIds.add(item.itemGroup.id);
            cards.push(groupsById.get(item.itemGroup.id)!);
        }
    }
    
    return cards;
}

export async function getMenu(): Promise<IMenuSection[]> {
    const categories = await getCategories();
    return Promise.all(
        categories.map(async category => ({
            id: category.id,
            name: category.name,
            cards: await getCategoryCards(category.id),
        }))
    );
}