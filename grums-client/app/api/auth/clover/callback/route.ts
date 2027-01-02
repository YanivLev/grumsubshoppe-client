import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { post } from '@/app/common/util/server-requests';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;

    const returnedState = searchParams.get('state');
    const code = searchParams.get('code');
    const merchantId = searchParams.get('merchant_id');
    const employeeId = searchParams.get('employee_id');

    const cookieStore = await cookies();
    const savedState = cookieStore.get('clover_oauth_state')?.value;
    cookieStore.delete('clover_oauth_state');
    
    if(!returnedState || !savedState || returnedState !== savedState)
        return NextResponse.redirect(new URL('/admin/login?error=invalid_state', request.url));

    if (!code || !merchantId || !employeeId) 
        return NextResponse.redirect(new URL('/admin/login?error=missing_params', request.url));

    let token: string;

    try {
       ({ token } = await post('clover/auth/exchange', { code, merchantId, employeeId }));
    } catch {
        return NextResponse.redirect(new URL('/admin/login?error=login_failed', request.url));
    }

    cookieStore.set('session', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV  === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 8,
        path:'/',
    })

    return NextResponse.redirect(new URL('/admin', request.url)); 
}