import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export type FormData = { name: string; email: string; message: string; };
const FormContext = createContext<{ data: FormData | null; setData: (d: FormData) => void; }>({
  data: null,
  setData: () => {}
});

export const useFormData = () => useContext(FormContext);

export function FormProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<FormData | null>(null);
  return <FormContext.Provider value={{ data, setData }}>{children}</FormContext.Provider>;
}
