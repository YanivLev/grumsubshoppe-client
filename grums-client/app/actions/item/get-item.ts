"use server"

import {get} from "@/app/common/util/server-requests";

export default async function getItemById(itemId: string) {
    try {
    const data = await get(`clover/inventory/${itemId}`);
    return data;
    } catch (error) {
    console.error("Fetch Error:", error);
    return [];
    }
}
