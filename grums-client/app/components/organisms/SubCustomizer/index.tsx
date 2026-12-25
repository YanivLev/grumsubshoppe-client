'use client';

import { useState, useEffect } from 'react';
import { IItem } from "@/app/common/interfaces/item.interface";
import { IModifierGroup } from "@/app/common/interfaces/modifier.interface";
import ModifierGroup from "@/app/components/organisms/ModifierGroup";
import { buildCartItem, getDefaultIds } from "./sub-builder";
import useSubSelections from "./use-sub-selections";
import { Selections } from "./sub-builder";
import SubSidebar from '../SubSidebar';

type SubCustomizerProps = {
  item: IItem,
  variations?: IItem[],
  modifierGroups: IModifierGroup[],
  itemPath: string,
  editCartItemId?: string;
};

function handleAddToCart() {}

export default function SubCustomizer({ item, modifierGroups, itemPath, editCartItemId }: SubCustomizerProps) {
  const defaultIds = getDefaultIds(item.id);
  const { selections, toggle, setExtra, setLight, setQuantity, setNote } = useSubSelections({ selectedIds: defaultIds, extraIds: [], lightIds: [], quantity: 1, note: '' });
  const preview = buildCartItem(item, modifierGroups, selections, itemPath);

  
  // Draw one row of chips per modifier group
  return (
    <div className="flex flex-col lg:flex-row gap-20 lg:gap-50">
      <div className="lg:order-2 flex-grow min-w-0">
      {modifierGroups.map((group) => (
        <ModifierGroup
          key={group.id}
          group={group}
          defaultIds={defaultIds}
          selectedIds={selections.selectedIds}
          extraIds={selections.extraIds}
          lightIds={selections.lightIds}
          onToggle={toggle}
          onExtra={setExtra}
          onLight={setLight}
        />
      ))}
      </div>
      <SubSidebar
        preview={preview}
        isEditing={!!editCartItemId}
        onQuantityChange={setQuantity}
        onNoteChange={setNote}
        onAddToCart={handleAddToCart}
      />
    </div>
  )

}


