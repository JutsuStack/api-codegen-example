'use client';

import type { ReactNode } from 'react';
import { ApiProvider } from '@/lib/api/hooks';
import { client } from '@/lib/api/client';

/** The generated hooks are a client module: provide the client once, in a Client Component. */
export function Providers({ children }: { children: ReactNode }) {
  return <ApiProvider client={client}>{children}</ApiProvider>;
}
