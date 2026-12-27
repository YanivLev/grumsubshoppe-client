'use client';

import { useState, useEffect } from 'react';
import { IItem } from "@/app/common/interfaces/item.interface";
import { IModifierGroup } from "@/app/common/interfaces/modifier.interface";
import SizeVariant from '../../molecules/SizeVariant';
import VariationCustomizer from './variation-customizer';
import ModifierGroupSkeleton from '../../molecules/ModifierGroupSkeleton';
import EmptySidebar from '../SubSidebar/empty-sidebar';
import { useCartStore } from '@/app/store/cart.store';

type SubCustomizerProps = {
  name: string;
  variations: IItem[];
  modifiersByVariation: Record<string, IModifierGroup[]>;
  itemPath: string;
  editCartItemId?: string;
};

export default function SubCustomizer({ name, variations, modifiersByVariation, itemPath, editCartItemId }: SubCustomizerProps) {
  
  const editCartItem = useCartStore(state =>
    state.items.find(cartItem => cartItem.cartItemId === editCartItemId)
  );

  function getInitialVariationId(): string | null {
    if (editCartItem) return editCartItem.itemId;
    if (variations.length == 1) return variations[0].id;
    return null;
  }

  const [selectedVariationId, setSelectedVariationId] = useState<string | null>(getInitialVariationId);
  const selectedVariation = variations.find(variation => variation.id == selectedVariationId);
  
  const sizePicker = variations.length > 1 && (
    <SizeVariant
      variations={variations}
      selectedItemId={selectedVariationId ?? undefined}
      onSelect={(variation) => setSelectedVariationId(variation.id)}
    />
  );
  
  // Before a size is picked, empty sidebar
  if (!selectedVariation) {
    return (
      <div className="flex flex-col lg:flex-row gap-20 lg:gap-50">
        <div className="lg:order-2 flex-grow min-w-0">
          {sizePicker}
          <ModifierGroupSkeleton />
          <ModifierGroupSkeleton />
        </div>
        <EmptySidebar />
      </div>
    );
  }
  
  return (
    <VariationCustomizer
      key={selectedVariation.id}
      item={selectedVariation}
      modifierGroups={modifiersByVariation[selectedVariation.id] ?? []}
      itemPath={itemPath}
      editCartItemId={editCartItemId}
      editCartItem={editCartItem}
    />
  );
}


