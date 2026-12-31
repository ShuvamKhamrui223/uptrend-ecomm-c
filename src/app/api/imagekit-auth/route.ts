import { getUploadAuthParams } from '@imagekit/next/server';
import { isAdmin } from '@/lib/db';

export async function GET() {
  if (!(await isAdmin())) return new Response('Forbidden', { status: 403 });
  const publicKey = process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!;
  return Response.json({ publicKey, ...getUploadAuthParams({ publicKey, privateKey: process.env.IMAGEKIT_PRIVATE_KEY! }) });
}
