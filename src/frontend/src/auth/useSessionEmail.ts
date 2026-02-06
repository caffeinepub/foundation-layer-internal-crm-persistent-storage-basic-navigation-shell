import { useState, useEffect } from 'react';
import { getSessionEmail, setSessionEmail as saveSessionEmail } from './sessionEmail';

export function useSessionEmail() {
  const [sessionEmail, setSessionEmailState] = useState<string | null>(getSessionEmail());

  const setSessionEmail = (email: string) => {
    saveSessionEmail(email);
    setSessionEmailState(email);
  };

  useEffect(() => {
    // Sync with sessionStorage changes
    const handleStorageChange = () => {
      setSessionEmailState(getSessionEmail());
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return { sessionEmail, setSessionEmail };
}
