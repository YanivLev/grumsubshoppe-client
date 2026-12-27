'use client';

import { IItem } from "@/app/common/interfaces/item.interface";
import { IModifierGroup } from "@/app/common/interfaces/modifier.interface";
import ModifierGroup from "@/app/components/organisms/ModifierGroup";
import SubSidebar from "@/app/components/organisms/SubSidebar";
import { buildCartItem, getDefaultIds } from "./sub-builder";
import useSubSelections from "./use-sub-selections";
import { useCartStore } from '@/app/store/cart.store';
import { useRouter } from 'next/navigation';

type VariationCustomizerProps = {
    item: IItem;
    modifierGroups: IModifierGroup[];
    itemPath: string;
    editCartItemId?: string;
};

export default function VariationCustomizer({ item, modifierGroups, itemPath, editCartItemId }: VariationCustomizerProps) {
    const defaultIds = getDefaultIds(item.id);
    console.log("Defaults", defaultIds)
    const { selections, toggle, setExtra, setLight, setQuantity, setNote } = useSubSelections({
        selectedIds: defaultIds,
        extraIds: [],
        lightIds: [],
        quantity: 1,
        note: '',
    });

    const preview = buildCartItem(item, modifierGroups, selections, itemPath);

    const addItem = useCartStore(state => state.addItem);
    const updateItem = useCartStore(state => state.updateItem);
    const openCart = useCartStore(state => state.openCart);
    const router = useRouter();

    function handleAddToCart() {
        if (editCartItemId) {
            updateItem(editCartItemId, preview);
            router.push('/#menu')
        }
        else {
            addItem(preview);
        }
        openCart();
        router.push('/#menu')
    }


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
  );
}