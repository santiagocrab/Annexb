import { createContext, useContext, type ReactNode } from 'react';

interface CouncilorContextValue {
  councilorId: string;
  setCouncilorId: (id: string) => void;
}

const CouncilorContext = createContext<CouncilorContextValue | null>(null);

export function CouncilorProvider({
  councilorId,
  setCouncilorId,
  children,
}: CouncilorContextValue & { children: ReactNode }) {
  return (
    <CouncilorContext.Provider value={{ councilorId, setCouncilorId }}>
      {children}
    </CouncilorContext.Provider>
  );
}

export function useCouncilor() {
  const ctx = useContext(CouncilorContext);
  if (!ctx) throw new Error('useCouncilor must be used within CouncilorProvider');
  return ctx;
}

export function useCouncilorOptional() {
  return useContext(CouncilorContext);
}
