import {
  Attributes,
  createContext,
  createElement,
  FunctionComponent,
  PropsWithChildren,
  useCallback,
  useContext,
  useState,
} from 'react';

type DialogContextProps = {
  // eslint-disable-next-line @typescript-eslint/ban-types
  setDialog: (component: FunctionComponent<any>, params?: {}) => void;
  closeDialog: () => void;
};

export const DialogContext = createContext<DialogContextProps>({
  setDialog: () => {
    // Not implemented yet.
  },
  closeDialog: () => {
    // Not implemented yet.
  },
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
  // eslint-disable-next-line @typescript-eslint/ban-types
  const params: {} = {};
  let dialogComponent: FunctionComponent<any> | null = null;

  const openDialog = (
    component: FunctionComponent<any>,
    params?: Attributes,
  ) => {
    // setParams(params == undefined ? {} : params);
    dialogComponent = component;
    // console.log('finised');
  };

  const closeDialog = () => {
    dialogComponent = null;
  };

  return (
    <DialogContext.Provider value={{ closeDialog, openDialog }}>
      {children}
    </DialogContext.Provider>
  );
};
