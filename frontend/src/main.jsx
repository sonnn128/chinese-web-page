import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { I18nProvider } from './i18n';
import App from './App';
import './index.css';
import { jsx as _jsx } from "react/jsx-runtime";
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      // 5 minutes
      retry: 1,
      refetchOnWindowFocus: false
    }
  }
});
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/_jsx(React.StrictMode, {
  children: /*#__PURE__*/_jsx(QueryClientProvider, {
    client: queryClient,
    children: /*#__PURE__*/_jsx(BrowserRouter, {
      future: {
        v7_startTransition: true,
        v7_relativeSplatPath: true
      },
      children: /*#__PURE__*/_jsx(I18nProvider, {
        children: /*#__PURE__*/_jsx(App, {})
      })
    })
  })
}));