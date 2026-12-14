import React from 'react';

type Id = string | null;
type AccordionContextType = [
  Id,
  (id: Id, silent?: boolean) => void,
  AccordionProps['headingLevel'],
];
const AccordionContext = React.createContext<AccordionContextType | null>(null);

export type AccordionProps = {
  /** To eller flere AccordionItem-komponenter */
  children: React.ReactNode;
  /** ID-en til det åpne panelet. Brukes for kontrollert modus, sammen med onToggle. */
  openId?: Id;
  /** Kalles når et panel åpnes eller lukkes. Mottar IDen til panelet som ble åpnet, eller null om det ble lukket. */
  onToggle?: (id: Id) => void;
  /** ID-en til panelet som skal være åpent som standard (ukontrollert modus) */
  defaultOpenId?: Id;
  /** Gjør tittelen i alle AccordionItem-ene til en overskrift på dette nivået, uten å endre utseendet. headingLevel på en AccordionItem overstyrer den. Uten headingLevel er titlene ikke overskrifter. */
  headingLevel?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
};

export const Accordion = ({
  openId: controlledOpenId,
  onToggle,
  defaultOpenId = null,
  headingLevel,
  children,
  ...rest
}: AccordionProps) => {
  const [internalOpenId, setInternalOpenId] = React.useState<Id>(defaultOpenId);
  const isControlled = controlledOpenId !== undefined;
  const openId = isControlled ? controlledOpenId : internalOpenId;

  const onToggleRef = React.useRef(onToggle);
  React.useEffect(() => {
    onToggleRef.current = onToggle;
  });

  const setOpenId = React.useCallback(
    (id: Id, silent = false) => {
      if (!isControlled) {
        setInternalOpenId(id);
      }
      if (!silent) {
        onToggleRef.current?.(id);
      }
    },
    [isControlled],
  );

  const contextValue = React.useMemo<AccordionContextType>(
    () => [openId, setOpenId, headingLevel],
    [openId, setOpenId, headingLevel],
  );

  return (
    <AccordionContext.Provider value={contextValue} {...rest}>
      {children}
    </AccordionContext.Provider>
  );
};

type UseAccordionArgs = {
  id: Id;
  defaultOpen?: boolean;
};

export const useAccordion: ({ id, defaultOpen }: UseAccordionArgs) => {
  isOpen: boolean;
  toggle: () => void;
  headingLevel: AccordionProps['headingLevel'];
} = ({ id, defaultOpen }: UseAccordionArgs) => {
  const contextValue = React.useContext(AccordionContext);
  if (!contextValue) {
    throw new Error('You need to wrap your AccordionItem inside an Accordion');
  }

  const [openId, setOpenId, headingLevel] = contextValue;

  React.useEffect(() => {
    if (defaultOpen) {
      setOpenId(id, true);
    }
  }, [defaultOpen, id, setOpenId]);

  const isOpen = openId === id;

  return {
    isOpen,
    toggle: () => setOpenId(isOpen ? null : id),
    headingLevel,
  };
};
