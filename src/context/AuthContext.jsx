import React, { createContext, useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import apiClient from '../services/api';
import { getUserLandingRoute, resolveAuthenticatedUser, shouldUseHospitalDashboard } from './authRouting';
import { DEMO_AUTH_STORAGE_KEY, getDemoUserFromToken, isDemoMode, isDemoToken } from '../demo/config';
export const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null), [loading, setLoading] = useState(true);
  const navigate = useNavigate(), location = useLocation();
  const logout = useCallback((redirectTo = '/login') => {
    if (isDemoMode) sessionStorage.removeItem(DEMO_AUTH_STORAGE_KEY);
    else {
      localStorage.removeItem('token'); sessionStorage.removeItem('ac_current_context');
      delete apiClient.defaults.headers.common.Authorization;
    }
    setUser(null); navigate(redirectTo);
  }, [navigate]);
  useEffect(() => {
    const run = async () => {
      const publicRoutes = ['/', '/login', '/signup', '/presentation', '/PresentationProfessionalDashboard', '/PresentationParentDashboard'];
      const isPublic = publicRoutes.some((route) => location.pathname === route || (route !== '/' && location.pathname.startsWith(route + '/')));
      if (isDemoMode) {
        const demoUser = getDemoUserFromToken(sessionStorage.getItem(DEMO_AUTH_STORAGE_KEY));
        setUser(demoUser ? await resolveAuthenticatedUser(demoUser) : null);
        if (demoUser && ['/login', '/signup'].includes(location.pathname)) navigate(getUserLandingRoute(demoUser), { replace: true });
        else if (!demoUser && !isPublic) navigate('/login', { replace: true });
        setLoading(false); return;
      }
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const response = await apiClient.get('/auth/verify'), apiUser = response.data;
          if (apiUser?.valid) {
            const appUser = await resolveAuthenticatedUser(apiUser); setUser(appUser);
            if (['/login', '/signup'].includes(location.pathname)) navigate(getUserLandingRoute(appUser));
          } else logout();
        } catch (error) { console.error('Auth: Falha ao verificar token.', error.message); logout(); }
      } else { setUser(null); if (!isPublic) navigate('/login'); }
      setLoading(false);
    };
    run();
  }, [location.pathname, logout, navigate]);
  const login = async (token, apiUserData) => {
    if (isDemoMode) {
      if (!isDemoToken(token)) throw new Error('Sessão de demonstração inválida.');
      sessionStorage.setItem(DEMO_AUTH_STORAGE_KEY, token);
      const appUser = await resolveAuthenticatedUser(apiUserData); setUser(appUser); navigate(getUserLandingRoute(appUser)); return;
    }
    localStorage.setItem('token', token); apiClient.defaults.headers.common.Authorization = 'Bearer ' + token;
    if (apiUserData?.tipo_usuario === 'medicos_terapeutas' && !shouldUseHospitalDashboard(apiUserData)) sessionStorage.removeItem('ac_current_context');
    const appUser = await resolveAuthenticatedUser(apiUserData); setUser(appUser); navigate(getUserLandingRoute(appUser));
  };
  return <AuthContext.Provider value={{ user, loading, login, logout }}>{!loading && children}</AuthContext.Provider>;
};
