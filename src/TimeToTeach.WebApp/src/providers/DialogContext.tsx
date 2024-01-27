import {
  createContext,
  FunctionComponent,
  PropsWithChildren,
  useContext,
  useState,
} from 'react';

import { GlobalDialog } from '../components/Common/Dialog/GlobalDialog';

type DialogProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dialogComponent: FunctionComponent<any>;
  // eslint-disable-next-line @typescript-eslint/ban-types
  params?: {};
};

type DialogContextProps = {
  setDialog: (props: DialogProps) => void;
  closeDialog: VoidFunction;
  dialog: DialogProps | null;
};

export const DialogContext = createContext<DialogContextProps>({
  setDialog: () => ({}),
  closeDialog: () => ({}),
  dialog: null,
});

export function useDialog(): DialogContextProps {
  const ctx = useContext(DialogContext);

  if (ctx == null) {
    throw new Error('Cannot use a dialog outside of DialogProvider');
  }

  return ctx;
}

export const DialogProvider: FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const [dialog, setDialog] = useState<DialogProps | null>(null);

  const closeDialog = () => {
    setDialog(null);
  };

  return (
    <DialogContext.Provider value={{ closeDialog, setDialog, dialog }}>
      <GlobalDialog />
      {children}
    </DialogContext.Provider>
  );
};
