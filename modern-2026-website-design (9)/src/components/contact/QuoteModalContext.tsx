import { createContext, useContext, useState, type ReactNode } from "react";

interface QuoteModalState {
  open: boolean;
  /** Texto opcional para saber desde dónde se abrió (ej. "Cotización de Servicios") */
  subject: string;
  openModal: (subject?: string) => void;
  closeModal: () => void;
}

const QuoteModalContext = createContext<QuoteModalState>({
  open: false,
  subject: "",
  openModal: () => {},
  closeModal: () => {},
});

export function useQuoteModal() {
  return useContext(QuoteModalContext);
}

export function QuoteModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState("");

  const openModal = (s = "Consulta general") => {
    setSubject(s);
    setOpen(true);
  };
  const closeModal = () => setOpen(false);

  return (
    <QuoteModalContext.Provider value={{ open, subject, openModal, closeModal }}>
      {children}
    </QuoteModalContext.Provider>
  );
}
