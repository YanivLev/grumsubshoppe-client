'use client';

import { useState, useEffect } from 'react';
import { IItem } from "@/app/common/interfaces/item.interface";
import { IModifierGroup } from "@/app/common/interfaces/modifier.interface";
import SizeVariant from '../../molecules/SizeVariant';
import VariationCustomizer from './variation-customizer';
import ModifierGroupSkeleton from '../../molecules/ModifierGroupSkeleton';
import SubSidebar from '../SubSidebar';
import EmptySidebar from '../SubSidebar/empty-sidebar';

type SubCustomizerProps = {
  name: string;
  variations: IItem[];
  modifiersByVariation: Record<string, IModifierGroup[]>;
  itemPath: string;
  editCartItemId?: string;
};

function handleAddToCart() {}

export default function SubCustomizer({ name, variations, modifiersByVariation, itemPath, editCartItemId }: SubCustomizerProps) {
  const [selectedVariationId, setSelectedVariationId] = useState<string | null>(
    variations.length == 1 ? variations[0].id : null
  );
  const selectedVariation = variations.find(variation => variation.id == selectedVariationId);
  const sizePicker = variations.length > 1 && (
    <SizeVariant
      variations={variations}
      selectedItemId={selectedVariationId ?? undefined}
      onSelect={(variation) => setSelectedVariationId(variation.id)}
    />
  );
  
  // Before a size is picked: same layout, skeletons, empty sidebar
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
  
  // After: the real customizer, with the picker passed in
  return (
    <VariationCustomizer
      key={selectedVariation.id}
      item={selectedVariation}
      modifierGroups={modifiersByVariation[selectedVariation.id] ?? []}
      itemPath={itemPath}
      editCartItemId={editCartItemId}
    />
  );

}


