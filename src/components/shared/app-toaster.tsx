import { Toaster } from 'react-hot-toast';

export function AppToaster() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        className: 'rounded-md! border bg-card! text-sm font-medium text-card-foreground!',
        error: { iconTheme: { primary: 'var(--destructive)', secondary: 'var(--destructive-foreground)' } },
        success: { iconTheme: { primary: 'var(--success)', secondary: 'var(--success-foreground)' } },
      }}
    />
  );
}
