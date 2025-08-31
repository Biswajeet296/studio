
"use client";

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

function VerifyContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const provider = searchParams.get('provider');
  const isSignUp = searchParams.get('isSignUp');
  
  const providerName = provider ? provider.charAt(0).toUpperCase() + provider.slice(1) : 'your provider';

  useEffect(() => {
    const timer = setTimeout(() => {
      let callbackUrl = `/auth/callback?provider=${provider}`;
      if (isSignUp) {
          callbackUrl += `&isSignUp=${isSignUp}`;
      }
      router.replace(callbackUrl);
    }, 2000); // 2-second delay to simulate redirection

    return () => clearTimeout(timer);
  }, [provider, isSignUp, router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="w-full max-w-sm text-center">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Connecting to {providerName}</CardTitle>
          <CardDescription>Please wait while we securely redirect you for verification. You will be returned to HomeFit automatically.</CardDescription>
        </CardHeader>
        <CardContent>
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
        </CardContent>
      </Card>
    </div>
  );
}


export default function VerifyPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <VerifyContent />
        </Suspense>
    )
}

    