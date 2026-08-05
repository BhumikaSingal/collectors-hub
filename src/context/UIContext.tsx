import React, { createContext, useContext, useState } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';

type Severity = 'error' | 'warning' | 'info' | 'success';

interface ActionButton {
  label: string;
  onClick: () => void;
}

interface UIContextValue {
  showMessage: (message: string, severity?: Severity, duration?: number, action?: ActionButton | null) => void;
}

const UIContext = createContext<UIContextValue | undefined>(undefined);

export const UIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState('');
  const [severity, setSeverity] = useState<Severity>('info');
  const [duration, setDuration] = useState<number | null>(3000);
  const [action, setAction] = useState<ActionButton | null>(null);

  const showMessage = (message: string, sev: Severity = 'info', dur = 3000, act: ActionButton | null = null) => {
    setMsg(message);
    setSeverity(sev);
    setDuration(dur);
    setAction(act);
    setOpen(true);
  };

  const handleClose = (_?: unknown, reason?: string) => {
    if (reason === 'clickaway') return;
    setOpen(false);
  };

  const handleAction = () => {
    if (action) {
      try {
        action.onClick();
      } catch (e) {
        // swallow
        // eslint-disable-next-line no-console
        console.error('Snackbar action failed', e);
      }
    }
    setOpen(false);
  };

  return (
    <UIContext.Provider value={{ showMessage }}>
      {children}
      <Snackbar
        open={open}
        autoHideDuration={duration ?? undefined}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        action={
          action ? (
            // use MUI Button for consistent styling
            <Button color="secondary" size="small" onClick={handleAction}>
              {action.label}
            </Button>
          ) : undefined
        }
      >
        <Alert onClose={handleClose} severity={severity} sx={{ width: '100%' }}>
          {msg}
        </Alert>
      </Snackbar>
    </UIContext.Provider>
  );
};

export const useUI = () => {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within UIProvider');
  return ctx;
};
