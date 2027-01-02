import { get } from '@/app/common/util/server-requests';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET(){
    const cookieStore = await cookies();
    const token = cookieStore.get('session')?.value;

    if(!token) 
        return NextResponse.json({ admin: null });

    try {
        const { name, role } = await get('clover/auth/admin', {
            headers: { Authorization: `Bearer ${token}` },
        });
        return NextResponse.json({ admin: { name, role } });
    } catch {
        cookieStore.delete('session');
        return NextResponse.json({ admin: null });
    }
}