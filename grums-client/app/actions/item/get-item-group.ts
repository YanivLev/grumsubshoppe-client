"use server"

import {get} from "@/app/common/util/server-requests";

export default async function getItemGroupById(itemGroupId: string) {
    try {
        const data = await get(`clover/inventory/item-groups/${itemGroupId}`);
        return data;
    } catch (error) {
    console.error("Fetch Error:", error);
    return [];
    }
}
