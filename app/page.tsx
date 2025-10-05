'use client';

import { Suspense, useState, useEffect, ReactNode } from 'react';
import Terminal from '@/components/terminal';
import Loading from './loading';

interface DelayedSuspenseProps {
  delay: number;
  fallback: ReactNode;
  children: ReactNode;
}

function DelayedSuspense({ delay, fallback, children }: DelayedSuspenseProps) {
  const [showFallback, setShowFallback] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFallback(false);
    }, delay);

    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, [delay]);

  return showFallback ? fallback : <Suspense fallback={fallback}>{children}</Suspense>;
}

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <DelayedSuspense delay={8000} fallback={<Loading />}>
        <Terminal />
      </DelayedSuspense>
    </main>
  );
}