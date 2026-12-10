'use client';

import { useState } from 'react';
import { logout } from '@/actions/auth/auth';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export function LogoutButton({ className }: { className?: string }) {
    const [isPending, setIsPending] = useState(false);

    const handleLogout = async () => {
        setIsPending(true);
        const result = await logout();
        setIsPending(false);

        if (result.success) {
            toast.success(result.message);
            window.location.href = '/';
        } else {
            toast.error('Logout failed');
        }
    };

    return (
        <button
            onClick={handleLogout}
            disabled={isPending}
            className={cn(
                "text-sm font-medium text-[#6B5F4E] transition-colors hover:text-[#A67C52] disabled:opacity-50",
                className
            )}
        >
            {isPending ? 'Signing out...' : 'Sign out'}
        </button>
    );
}
