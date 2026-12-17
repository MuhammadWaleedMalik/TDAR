import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '../types';

type Account = {id: string; email: string; name: string; role: 'admin' | 'user'};
type Registration = Omit<User, 'id' | 'isAuthenticated'>;

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: Registration, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
const endpoint = '/api/site/';

function toUser(account: Account | null): User | null {
  if (!account) return null;
  const [firstName,...lastName] = account.name.split(' ');
  return {id:account.id,email:account.email,firstName,lastName:lastName.join(' '),role:account.role,isAuthenticated:true};
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}

export function AuthProvider({children}: {children: ReactNode}) {
  const [user,setUser] = useState<User | null>(null);
  const [isLoading,setIsLoading] = useState(true);
  useEffect(() => {
    let active = true;
    fetch(endpoint + 'session').then(response => response.json())
      .then(result => { if (active) setUser(toUser(result.user ?? null)); })
      .catch(() => {})
      .finally(() => { if (active) setIsLoading(false); });
    return () => { active = false; };
  }, []);

  async function submit(operation: string, data: Record<string, string>) {
    setIsLoading(true);
    try {
      const result = await fetch(endpoint + operation, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)});
      if (!result.ok) return false;
      const body = await result.json();
      setUser(toUser(body.user ?? null));
      return true;
    } catch {
      return false;
    } finally {
      setIsLoading(false);
    }
  }

  return <AuthContext.Provider value={{
    user,isLoading,
    login: (email,password) => submit('login',{email,password}),
    register: ({email,firstName,lastName},password) => submit('signup',{email,password,name:firstName + ' ' + lastName}),
    logout: () => { void submit('logout',{}); },
  }}>{children}</AuthContext.Provider>;
}
