import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET() {
    const cookieStore = await cookies();
    const state = crypto.randomUUID();

    cookieStore.set('clover_oauth_state', state, {
        httpOnly: true,
        maxAge: 60 * 10,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production'
    })

    const params = new URLSearchParams({
        client_id: process.env.CLOVER_APP_ID!,
        redirect_uri: process.env.CLOVER_REDIRECT_URI!,
        state,
    });

    const url = `${process.env.CLOVER_WEB_URL}/oauth/v2/authorize?${params}`;

    return NextResponse.redirect(url);
}