'use client';
import Link from 'next/link';
import { useUser } from '@clerk/nextjs';

export function AdminLink() {
    const { user } = useUser();
    if (user?.publicMetadata.role === 'admin')
        return <Link href="/admin" target='_blank' className="text-xs font-semibold">Admin</Link>
    else
        return null
}
