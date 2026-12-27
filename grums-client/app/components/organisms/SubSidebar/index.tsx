'use client';

import {  getModifierLabel , getModifierPrice} from '@/app/components/organisms/SubCustomizer/sub-builder';
import SpecialInstructionsInput from '@/app/components/molecules/SpecialInstructions';
import QuantitySelector from '@/app/components/molecules/QuantitySelector';
import { ICartItem } from '@/app/store/cart.store';

const MAX_QUANTITY = 10;

interface SubSidebarProps {
  preview: Omit<ICartItem, 'cartItemId'>;
  isEditing: boolean;
  onQuantityChange: (quantity: number) => void;
  onNoteChange: (note: string) => void;
  onAddToCart: () => void;
}

export default function SubSidebar({ preview, isEditing, onQuantityChange, onNoteChange, onAddToCart }: SubSidebarProps) {
  const removed = preview.removedModifiers ?? [];
  const hasLines = preview.modifiers.length > 0 || removed.length > 0;

  return (
    <div className="sticky lg:order-1 w-full lg:w-110 bg-gray-100 p-6 rounded-[2rem] h-fit shadow-md top-32 shrink-0">
      <h2 className="text-center text-2xl font-bold mb-6">Your Sub</h2>

      <div className="bg-white rounded-xl p-4 mb-4 shadow-inner">
        <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-200">
          {preview.quantity > 1 && <span className="text-md font-semibold">{preview.quantity}x</span>}
          <span className="text-lg font-semibold">{preview.name}</span>
        </div>

        {hasLines ? (
          <ul className="space-y-1">
          {preview.modifiers.map(mod => {
            const linePrice = getModifierPrice(mod.price, mod.isDefault, mod.isExtra, mod.isReplacement);
            return (
              <li key={mod.id} className="text-sm text-gray-600">
                {getModifierLabel(mod)}
                {linePrice > 0 && ` +$${(linePrice / 100).toFixed(2)}`}
              </li>
            );
          })}
            {removed.map(mod => (
              <li key={`removed-${mod.id}`} className="text-sm text-red-400">No {mod.name}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-400 text-center">No toppings selected</p>
        )}
      </div>

      <SpecialInstructionsInput value={preview.note ?? ''} onChange={onNoteChange} />

      <div className="flex justify-between items-center px-1 mb-4">
        <span className="font-semibold text-gray-700">Total</span>
        <span className="text-xl font-bold">${(preview.totalPrice / 100).toFixed(2)}</span>
      </div>

      <QuantitySelector quantity={preview.quantity} max={MAX_QUANTITY} onChange={onQuantityChange} />

      <button
        onClick={onAddToCart}
        className="w-full bg-black cursor-pointer text-white py-4 rounded-full font-bold transition-colors"
      >
        {isEditing ? 'Update Item' : 'Add to Cart'}
      </button>
    </div>
  );
}