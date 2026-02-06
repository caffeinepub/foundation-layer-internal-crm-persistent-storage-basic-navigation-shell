import { Outlet, useNavigate, useRouterState } from '@tanstack/react-router';
import { Home, Users, Phone, Settings, BarChart3, LogOut, Shield, UserCog } from 'lucide-react';
import { SiFacebook, SiX, SiLinkedin } from 'react-icons/si';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useSessionEmail } from '../auth/useSessionEmail';
import { clearSessionEmail, setLogoutSuccess } from '../auth/sessionEmail';
import { useUserRole } from '@/features/roles';
import { ROLE_LABELS } from '@/features/roles';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export default function AppShell() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { clear } = useInternetIdentity();
  const { sessionEmail } = useSessionEmail();
  const { data: userRole, isLoading: isLoadingRole } = useUserRole(sessionEmail);

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
    { path: '/leads', label: 'Leads', icon: Users },
    { path: '/calls', label: 'Calls', icon: Phone },
    { path: '/admin-users', label: 'Admin Users', icon: UserCog },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  const handleLogout = () => {
    setLogoutSuccess();
    clearSessionEmail();
    clear();
  };

  const roleLabel = userRole ? ROLE_LABELS[userRole] : 'Not set yet';

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Users className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-foreground">CRM Foundation</h1>
              <p className="text-xs text-muted-foreground">Internal Lead & Call Management</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {sessionEmail && (
              <div className="flex items-center gap-3">
                <div className="text-sm text-muted-foreground">
                  Signed in as: <span className="font-medium text-foreground">{sessionEmail}</span>
                </div>
                <Separator orientation="vertical" className="h-6" />
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-muted-foreground" />
                  {isLoadingRole ? (
                    <span className="text-sm text-muted-foreground">Loading role...</span>
                  ) : (
                    <Badge variant={userRole ? 'default' : 'outline'} className="text-xs">
                      {roleLabel}
                    </Badge>
                  )}
                </div>
              </div>
            )}
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Log out
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 border-r border-border bg-card">
          <nav className="flex flex-col gap-1 p-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path;
              return (
                <Button
                  key={item.path}
                  variant={isActive ? 'default' : 'ghost'}
                  className="justify-start gap-3"
                  onClick={() => navigate({ to: item.path })}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto bg-background">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="flex h-14 items-center justify-between px-6">
          <p className="text-sm text-muted-foreground">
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
          <div className="flex items-center gap-3">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <SiX className="h-4 w-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <SiFacebook className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <SiLinkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
