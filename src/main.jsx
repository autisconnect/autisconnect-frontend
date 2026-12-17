// src/main.jsx - VERSÃO FINAL COM tRPC FUNCIONANDO

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { InstitutionProvider } from './context/InstitutionContext';
import App from './App';
import { isDemoMode } from './demo/config';
import { installDemoNetworkGuard } from './demo/networkGuard';

// Estilos globais
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// === IMPORTS OBRIGATÓRIOS PARA tRPC ===
import { trpc, trpcClient } from './lib/trpc';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Cria o cliente do React Query (cache das queries)
const queryClient = new QueryClient();
const TrpcProvider = trpc.Provider;

if (isDemoMode) {
  document.body.classList.add('ac-demo-active');
  installDemoNetworkGuard();
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <InstitutionProvider>
        {/* PROVIDER DO tRPC - ESSENCIAL */}
        <TrpcProvider client={trpcClient} queryClient={queryClient}>
          {/* PROVIDER DO REACT QUERY - ESSENCIAL */}
          <QueryClientProvider client={queryClient}>
            <App />
          </QueryClientProvider>
        </TrpcProvider>
        </InstitutionProvider>
      </AuthProvider>
    </Router>
  </React.StrictMode>
);
