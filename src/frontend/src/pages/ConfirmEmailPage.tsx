import { useState, useEffect } from 'react';
import { useSessionEmail } from '../auth/useSessionEmail';
import { consumeLoginSuccess, setLoginSuccess } from '../auth/sessionEmail';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export default function ConfirmEmailPage() {
  const { setSessionEmail } = useSessionEmail();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [showLoginSuccess, setShowLoginSuccess] = useState(false);

  useEffect(() => {
    // Set login success flag and show confirmation
    setLoginSuccess();
    if (consumeLoginSuccess()) {
      setShowLoginSuccess(true);
    }
  }, []);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setSessionEmail(email);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Login Success Alert */}
        {showLoginSuccess && (
          <Alert className="border-primary/50 bg-primary/10">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            <AlertDescription className="text-foreground">
              Login successful! Please confirm your email to continue.
            </AlertDescription>
          </Alert>
        )}

        {/* Email Confirmation Card */}
        <Card>
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl">Confirm your email</CardTitle>
            <CardDescription>
              Please enter your email address to complete the sign-in process
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Error Alert */}
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Email Input */}
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoFocus
                />
              </div>

              {/* Submit Button */}
              <Button type="submit" className="w-full" size="lg">
                Continue to CRM
              </Button>
            </form>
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
