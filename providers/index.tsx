import { PropsWithChildren } from 'react';
import DirectionProvider from './DirectionProvider';
import ThemeProvider from './ThemeProvider';
import { Toaster } from '@/shared/components/ui/sonner';
import AuthCartSyncProvider from './AuthCartSyncProvider';

export default function MainProvider({ children }: PropsWithChildren) {
  return (
    <DirectionProvider>
      <ThemeProvider>
        <AuthCartSyncProvider>{children}</AuthCartSyncProvider>
        <Toaster />
      </ThemeProvider>
    </DirectionProvider>
  );
}
