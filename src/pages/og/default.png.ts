import { ogImage } from '../../lib/og';

export const GET = async () => new Response(await ogImage(), { headers: { 'Content-Type': 'image/png' } });
