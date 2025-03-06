import { json } from "@sveltejs/kit";

export const POST = async ({ request, cookies }) => {
    const data = await request.json();
    const locale = data.locale ?? 'en';
    cookies.set('locale', locale, {
        path: '/',
        httpOnly: true
    });
    return json({ success: true });
}