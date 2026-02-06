const SESSION_EMAIL_KEY = 'crm_session_email';
const LOGOUT_SUCCESS_KEY = 'crm_logout_success';
const LOGIN_SUCCESS_KEY = 'crm_login_success';

export function getSessionEmail(): string | null {
  return sessionStorage.getItem(SESSION_EMAIL_KEY);
}

export function setSessionEmail(email: string): void {
  sessionStorage.setItem(SESSION_EMAIL_KEY, email);
}

export function clearSessionEmail(): void {
  sessionStorage.removeItem(SESSION_EMAIL_KEY);
}

export function setLogoutSuccess(): void {
  sessionStorage.setItem(LOGOUT_SUCCESS_KEY, 'true');
}

export function consumeLogoutSuccess(): boolean {
  const value = sessionStorage.getItem(LOGOUT_SUCCESS_KEY);
  if (value === 'true') {
    sessionStorage.removeItem(LOGOUT_SUCCESS_KEY);
    return true;
  }
  return false;
}

export function setLoginSuccess(): void {
  sessionStorage.setItem(LOGIN_SUCCESS_KEY, 'true');
}

export function consumeLoginSuccess(): boolean {
  const value = sessionStorage.getItem(LOGIN_SUCCESS_KEY);
  if (value === 'true') {
    sessionStorage.removeItem(LOGIN_SUCCESS_KEY);
    return true;
  }
  return false;
}
