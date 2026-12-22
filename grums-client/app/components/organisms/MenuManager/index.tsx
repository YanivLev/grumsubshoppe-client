'use client';

import { useState, useEffect } from 'react';
import { Stack } from '@mui/material';
import PillButton from "@/app/components/atoms/PillButton";
import { IItem } from '@/app/common/interfaces/item.interface';
import { IItemGroup } from '@/app/common/interfaces/item-group.interface';
import { ICategory } from '@/app/common/interfaces/category.interface';
import ItemCard from '@/app/components/molecules/ItemCard';
import Search from '../../molecules/SearchBar';
import getItemsByCategory  from '@/app/actions/menu/get-items-by-category';
import getItemGroupById from '@/app/actions/item/get-item-group';

export default function MenuManager({ initialCategories }: {
  initialCategories: ICategory[]}) {

    const [searchValue, setSearchValue] = useState('');
    const [items, setItems] = useState<IItem[] | IItemGroup[]>([]);
    const [activeCategory, setActiveCategory] = useState(initialCategories[0]);

    useEffect(() => {
      if (!activeCategory?.id) return;
      getItemsByCategory(activeCategory.id).then( async (items) => {
        const result = [];
        const seenGroupIds = new Set<string>();
        const groupPromises: Promise<IItemGroup>[] = [];
        for (const item of items) {
          if (!item.itemGroup) {
            result.push(item);
          } else if (!seenGroupIds.has(item.itemGroup.id)) {
            seenGroupIds.add(item.itemGroup.id);
            result.push(await getItemGroupById(item.itemGroup.id));
          }
        }
        setItems(result);
      });
    }, [activeCategory]);

    const filteredItems = items.filter((item) =>
      item.name.toLowerCase().includes(searchValue.toLowerCase())
    );

    return (
      <div>
        <div className="flex flex-wrap justify-center gap-2 md:gap-5 mb-8">
          {initialCategories.map((cat) => (
            <PillButton
              key={cat.id}
              active={activeCategory?.id === cat.id}
              onClick={() => setActiveCategory(cat)}
            >
              {cat.name}
            </PillButton>
          ))}
        </div>
        <div className="mb-8">
          <Search onSearch={(v) => setSearchValue(v)} />
        </div>
        <div className="flex justify-center">
          <Stack spacing={4}>
          {filteredItems.map((item) =>
            item.itemGroup ? (
              <ItemCard key={item.id} item={item} />
            ) : (
              <ItemCard key={item.id} item={item} />
            )
          )}
          </Stack>
        </div>
      </div>
    );
  }