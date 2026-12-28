'use client';

import { useState } from 'react';
import { Stack } from '@mui/material';
import PillButton from '@/app/components/atoms/PillButton';
import ItemCard from '@/app/components/molecules/ItemCard';
import Search from '../../molecules/SearchBar';
import { IMenuSection } from '@/app/common/interfaces/menu.interface';

export default function MenuManager({ menu }: { menu: IMenuSection[] }) {
  const [activeId, setActiveId] = useState<string>(menu[0]?.id);
  const [searchValue, setSearchValue] = useState<string>('');

  const cards = menu.find(section => section.id === activeId)?.cards ?? [];
  const filteredCards = cards.filter(card => 
    card.name.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2 md:gap-5 mb-8">
        {menu.map(section => (
          <PillButton
            key={section.id}
            active={section.id === activeId}
            onClick={() => setActiveId(section.id)}
          >
            {section.name}
          </PillButton>
        ))}
      </div>

      <div className="mb-8">
        <Search onSearch={setSearchValue} />
      </div>

      <div className = "flex justify-center">
        <Stack spacing={4}>
          {filteredCards.map(card => <ItemCard key={card.id} item={card}/>)}
        </Stack>
      </div>
    </div>
  );
}
