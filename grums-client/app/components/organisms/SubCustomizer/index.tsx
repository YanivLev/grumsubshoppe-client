'use client'

import SizeSelector from "./size-selector";
import { SubCustomizerProps } from "./size-selector";
import { useCartStore } from "@/app/store/cart.store";
import ModifierGroupSkeleton from '@/app/components/molecules/ModifierGroupSkeleton';
import EmptySidebar from "../SubSidebar/empty-sidebar"; 

export default function SubCustomizer(props: SubCustomizerProps) {

    const hasHydrated = useCartStore(state => state.hasHydrated);

    if ( !hasHydrated && props.editCartItemId) {
        return (
            <div className="flex flex-col lg:flex-row gap-20 lg:gap-50">
                <div className="lg:order-2 flex-grow min-w-0">
                <ModifierGroupSkeleton />
                <ModifierGroupSkeleton />
                </div>
                <EmptySidebar />
            </div>
        );
    }
    
    return <SizeSelector {...props} />
}