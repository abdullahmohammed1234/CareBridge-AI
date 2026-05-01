import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './i18n'; // Initialize i18n

// Global error handlers to capture [object Object] errors
window.addEventListener('error', (event) => {
  const error = event.error;
  let message = 'Unknown Global Error';
  if (error instanceof Error) {
    message = `${error.name}: ${error.message}\nStack: ${error.stack}`;
  } else {
    try {
      message = JSON.stringify(error, null, 2);
    } catch (e) {
      message = 'Non-serializable error object';
    }
  }
  console.error('Captured Global Error Details:', message);
});

window.addEventListener('unhandledrejection', (event) => {
  const reason = event.reason;
  let message = 'Unknown Unhandled Rejection';
  
  if (reason instanceof Error) {
    message = `${reason.name}: ${reason.message}\nStack: ${reason.stack}`;
  } else if (reason && typeof reason === 'object') {
    try {
      message = `Object Rejection: ${JSON.stringify(reason)}`;
    } catch (e) {
      message = `Non-serializable object rejection: ${Object.keys(reason).join(', ')}`;
    }
  } else {
    message = `Primitive Rejection: ${String(reason) || 'Empty Rejection'}`;
  }
  
  console.error(`[UNHANDLED REJECTION] ${message}`);
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
