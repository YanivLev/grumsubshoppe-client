import { useState } from 'react';
import { Selections } from './sub-builder';

export function useSubSelections(initial: Selections) {
    const [selections, setSelections] = useState<Selections>(initial);

    // If mod chip is checked remove from selectedId list, otherwise add it
    function toggle(id: string) {
        setSelections(prev => {
          const isSelected = prev.selectedIds.includes(id);
      
          if (isSelected) {
            return {
              ...prev,
              selectedIds: prev.selectedIds.filter(x => x !== id),
              extraIds: prev.extraIds.filter(x => x !== id),
              lightIds: prev.lightIds.filter(x => x !== id),
            };
          }
      
          return { ...prev, selectedIds: [...prev.selectedIds, id] };
        });
      }
     
    function setExtra(id: string) {

    }

    function setLight(id: string) {

    }

    function setQuantity(quantity: number) {
        
    }

    function setNote(note: string) {

    }

    return { selections, toggle, setExtra, setLight, setQuantity, setNote };
}