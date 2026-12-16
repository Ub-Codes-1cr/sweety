import { createContext, useCallback, useContext, useState } from 'react';
import SFSymbol from './SFSymbol.jsx';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [message, setMessage] = useState('');
  const [visible, setVisible] = useState(false);

  const showToast = useCallback((msg) => {
    setMessage(msg);
    setVisible(true);
    setTimeout(() => setVisible(false), 2600);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className={visible ? 'dynamic-island visible' : 'dynamic-island'} role="status" aria-live="polite">
        <span className="dynamic-island-icon">
          <SFSymbol name="check" size={14} />
        </span>
        <span>{message}</span>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
