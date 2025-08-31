
"use client";

import { Suspense } from 'react';
import { AuthCallbackContent } from '@/components/auth/AuthCallbackContent';
import { Loader2 } from 'lucide-react';

export default function AuthCallbackPage() {
    return (
        <Suspense fallback={<div className="flex flex-col items-center justify-center min-h-screen"><Loader2 className="h-16 w-16 animate-spin text-primary" /><p className="mt-4 text-muted-foreground">Loading...</p></div>}>
            <AuthCallbackContent />
        </Suspense>
    )
}
