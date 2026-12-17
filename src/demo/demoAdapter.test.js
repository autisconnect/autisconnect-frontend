import { beforeEach, describe, expect, it } from 'vitest';
import { authenticateDemoCredentials, getDemoUserFromToken } from './config';
import { createDemoAdapter } from './demoAdapter';
import { resetDemoState } from './state';
const cfg = (method, url, data) => ({ method, url, baseURL: 'http://localhost:5000/api', data: data ? JSON.stringify(data) : undefined });
describe('Demo Mode', () => {
  beforeEach(() => { sessionStorage.clear(); resetDemoState(); });
  it('autentica os dois papéis sem API', () => {
    const prof = authenticateDemoCredentials('profissional@demo.autisconnect.example', 'DemoProf2026!');
    const parent = authenticateDemoCredentials('responsavel@demo.autisconnect.example', 'DemoResp2026!');
    expect(getDemoUserFromToken(prof.token).tipo_usuario).toBe('medicos_terapeutas');
    expect(getDemoUserFromToken(parent.token).tipo_usuario).toBe('pais_responsavel');
    expect(() => authenticateDemoCredentials('x@example.invalid', 'wrong')).toThrow();
  });
  it('responde dashboard, pacientes, ABA e relatório com dados fictícios', async () => {
    const api = createDemoAdapter();
    const dashboard = await api(cfg('get', '/professional/dashboard/901'));
    const patients = await api(cfg('get', '/professional/901/patients'));
    const sessions = await api(cfg('get', '/aba/sessions/301'));
    const analytics = await api(cfg('get', '/aba/ai/analytics/301'));
    const report = await api(cfg('get', '/aba/report/pdf/301'));
    expect(dashboard.data.stats.totalPatients).toBe(2);
    expect(patients.data[0].name).toContain('Demo');
    expect(sessions.data.length).toBeGreaterThan(0);
    expect(analytics.data.totalSessions).toBe(sessions.data.length);
    expect(report.data.type).toBe('application/pdf');
  });
  it('mantém alterações no armazenamento isolado da sessão', async () => {
    const api = createDemoAdapter();
    await api(cfg('post', '/professional/901/patients/301/notes', { title: 'Nota temporária', content: 'Fictício' }));
    const notes = await api(cfg('get', '/professional/901/patients/301/notes'));
    expect(notes.data[0].title).toBe('Nota temporária');
    expect(localStorage.getItem('token')).toBeNull();
    expect(sessionStorage.getItem('ac_demo_state_v1')).toContain('Nota temporária');
  });
  it('recusa endpoints desconhecidos sem enviar à rede', async () => {
    await expect(createDemoAdapter()(cfg('post', '/unknown/write', {}))).rejects.toMatchObject({ response: { status: 404 } });
  });
});
