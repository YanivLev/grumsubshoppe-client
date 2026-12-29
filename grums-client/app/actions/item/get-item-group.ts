"use server"

import {get} from "@/app/common/util/server-requests";

export default async function getItemById(itemId: string) {
    try {
        const data = await get(`clover/inventory/item-groups/${itemId}`);
        return data;
    } catch (error) {
        throw error;
    }
}
