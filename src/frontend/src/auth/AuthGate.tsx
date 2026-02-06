import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useSessionEmail } from './useSessionEmail';
import LoginPage from '../pages/LoginPage';
import ConfirmEmailPage from '../pages/ConfirmEmailPage';

interface AuthGateProps {
  children: React.ReactNode;
}

export default function AuthGate({ children }: AuthGateProps) {
  const { identity, isInitializing } = useInternetIdentity();
  const { sessionEmail } = useSessionEmail();

  // Show loading state while initializing
  if (isInitializing) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Not logged in - show login page
  if (!identity) {
    return <LoginPage />;
  }

  // Logged in but no session email - show email confirmation
  if (!sessionEmail) {
    return <ConfirmEmailPage />;
  }

  // Logged in and has session email - show app
  return <>{children}</>;
}
