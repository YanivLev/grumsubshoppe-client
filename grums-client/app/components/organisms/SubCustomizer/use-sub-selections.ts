import { useState } from 'react';
import { Selections } from './sub-builder';

export default function useSubSelections(initial: Selections) {

    const QUANTITY_MAX = 100;
    
    const [selections, setSelections] = useState<Selections>({
        selectedIds: [],
        extraIds: [],
        lightIds: [],
        quantity: 1,
        note: '',
    });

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
        setSelections(prev => {
            const isLight = prev.lightIds.includes(id);

            if(isLight) {
                return {
                    ...prev,
                    lightIds: prev.lightIds.filter(lightMod => lightMod !== id),
                }
            }

            return {
                ...prev,
                extraIds: prev.extraIds.filter(extraMod => extraMod !== id),
                lightIds: [...prev.lightIds, id],
            }
        })
    }

    function setQuantity(quantity: number) {
        setSelections(prev => {
            return {
                ...prev,
                quantity: Math.min(Math.max(quantity, 1), QUANTITY_MAX),
            }
        })
    }

    function setNote(note: string) {
        setSelections(prev => {
            return {
                ...prev,
                note: note
            }
        })
    }

    return { selections, toggle, setExtra, setLight, setQuantity, setNote };
}