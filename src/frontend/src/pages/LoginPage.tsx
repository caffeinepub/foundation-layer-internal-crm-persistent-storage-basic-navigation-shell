import { useEffect, useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { consumeLogoutSuccess } from '../auth/sessionEmail';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Users, CheckCircle2, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const { login, isLoggingIn, isLoginError } = useInternetIdentity();
  const [showLogoutSuccess, setShowLogoutSuccess] = useState(false);

  useEffect(() => {
    // Check for logout success flag
    if (consumeLogoutSuccess()) {
      setShowLogoutSuccess(true);
      // Hide after 5 seconds
      const timer = setTimeout(() => setShowLogoutSuccess(false), 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleLogin = async () => {
    try {
      await login();
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo and Title */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
              <Users className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">CRM Foundation</h1>
            <p className="text-sm text-muted-foreground mt-1">Internal Lead & Call Management</p>
          </div>
        </div>

        {/* Logout Success Alert */}
        {showLogoutSuccess && (
          <Alert className="border-primary/50 bg-primary/10">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            <AlertDescription className="text-foreground">
              You have been logged out successfully.
            </AlertDescription>
          </Alert>
        )}

        {/* Login Card */}
        <Card>
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl">Welcome back</CardTitle>
            <CardDescription>Sign in to access your CRM dashboard</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Error Alert */}
            {isLoginError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Login failed. Please try again or check your connection.
                </AlertDescription>
              </Alert>
            )}

            {/* Login Button */}
            <Button
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="w-full"
              size="lg"
            >
              {isLoggingIn ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent mr-2" />
                  Signing in...
                </>
              ) : (
                'Continue with Google'
              )}
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              By continuing, you agree to our terms of service and privacy policy.
            </p>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          © 2026. Built with ❤️ using{' '}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground hover:text-primary transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
