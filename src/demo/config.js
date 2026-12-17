export const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';
export const DEMO_AUTH_STORAGE_KEY = 'ac_demo_auth_v1';
export const DEMO_STATE_STORAGE_KEY = 'ac_demo_state_v1';
const TOKEN_PREFIX = 'ac-demo:';

export const DEMO_ACCOUNTS = [
  { label: 'Profissional', email: 'profissional@demo.autisconnect.example', password: 'DemoProf2026!', user: {
    userId: 901, username: 'Dra. Camila Demo', email: 'profissional@demo.autisconnect.example',
    tipo_usuario: 'medicos_terapeutas', nome_completo: 'Dra. Camila Nogueira (Demonstração)',
    specialty: 'Psicologia e intervenção ABA', clinic_id: 0, executive_access: false, is_demo: true
  } },
  { label: 'Responsável', email: 'responsavel@demo.autisconnect.example', password: 'DemoResp2026!', user: {
    userId: 902, username: 'Helena Demo', email: 'responsavel@demo.autisconnect.example',
    tipo_usuario: 'pais_responsavel', nome_completo: 'Helena Martins (Demonstração)',
    clinic_id: 0, executive_access: false, is_demo: true
  } }
];

export function authenticateDemoCredentials(email, password) {
  const normalized = String(email || '').trim().toLowerCase();
  const account = DEMO_ACCOUNTS.find((item) => item.email === normalized && item.password === String(password || ''));
  if (!account) throw new Error('Credenciais de demonstração inválidas. Use uma conta fictícia exibida nesta tela.');
  return { token: TOKEN_PREFIX + account.user.userId, user: { ...account.user } };
}
export function getDemoUserFromToken(token) {
  if (!String(token || '').startsWith(TOKEN_PREFIX)) return null;
  const id = Number(String(token).slice(TOKEN_PREFIX.length));
  const account = DEMO_ACCOUNTS.find((item) => item.user.userId === id);
  return account ? { ...account.user } : null;
}
export function isDemoToken(token) { return Boolean(getDemoUserFromToken(token)); }
