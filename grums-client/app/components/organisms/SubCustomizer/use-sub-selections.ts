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
              selectedIds: prev.selectedIds.filter(selectedMod => selectedMod !== id),
              extraIds: prev.extraIds.filter(selectedMod => selectedMod !== id),
              lightIds: prev.lightIds.filter(selectedMod => selectedMod !== id),
            };
          }
      
          return { ...prev, selectedIds: [...prev.selectedIds, id] };
        });
      }
     
    function setExtra(id: string) {
        setSelections(prev => {
            const isExtra = prev.extraIds.includes(id);

            if(isExtra) {
                return{
                    ...prev,
                    extraIds: prev.extraIds.filter(extraMod => extraMod !== id),
                }
            }
            return { 
                ...prev,
                extraIds: [...prev.extraIds, id],
                lightIds: prev.lightIds.filter(lightMod => lightMod !== id) 
            }
            
        })
    }

    function setLight(id: string) {

    }

    function setQuantity(quantity: number) {
        
    }

    function setNote(note: string) {

    }

    return { selections, toggle, setExtra, setLight, setQuantity, setNote };
}