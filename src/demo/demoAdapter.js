import { cloneDemoValue, DEMO_PATIENT_ID, DEMO_PROFESSIONAL_ID, DEMO_PARENT_ID } from './fixtures';
import { getDemoState, updateDemoState } from './state';
function getPath(config) {
  const raw = String(config.url || ''), base = String(config.baseURL || window.location.origin);
  const joined = /^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : base.replace(/\/+$/, '') + '/' + raw.replace(/^\/+/, '');
  const url = new URL(joined, base);
  return { path: url.pathname.replace(/^\/api(?=\/|$)/i, '').replace(/\/$/, '') || '/', search: url.searchParams };
}
function ok(config, data, status = 200) { return { data, status, statusText: status === 201 ? 'Created' : 'OK', headers: { 'content-type': 'application/json' }, config, request: null }; }
function reject(config, message) { const error = new Error(message); error.config = config; error.response = ok(config, { error: message }, 404); return Promise.reject(error); }
const patientFor = (state, id) => state.patients.find((item) => Number(item.id) === Number(id));
const rowsFor = (state, key, id) => state[key].filter((item) => Number(item.patient_id) === Number(id));
function metrics(id) {
  const sessions = rowsFor(getDemoState(), 'sessions', id);
  const trials = sessions.reduce((n, item) => n + Number(item.totalTrials || 0), 0);
  const correct = sessions.reduce((n, item) => n + Number(item.correctResponses || 0), 0);
  return { totalSessions: sessions.length, avgAccuracy: trials ? Math.round(correct / trials * 100) : 0, generalizationRate: 67, promptDependency: 34, classification: 'Evolução consistente', overallStatus: 'PROGRESSO', narrative: 'Indicadores fictícios para demonstração.' };
}
function pdfFor(patient, analytics) {
  const lines = ['AUTISCONNECT - RELATORIO ABA DE DEMONSTRACAO', 'DADOS FICTICIOS - NAO E DOCUMENTO CLINICO', 'Paciente: ' + patient.name, 'Data: 10/11/2026', 'Sessoes simuladas: ' + analytics.totalSessions, 'Media de acerto: ' + analytics.avgAccuracy + '%'];
  let stream = 'BT\n/F1 12 Tf\n50 760 Td\n';
  lines.forEach((line, index) => { if (index) stream += '0 -24 Td\n'; stream += '(' + line.replace(/[^\x20-\x7E]/g, ' ').replace(/([\\()])/g, '\\$1') + ') Tj\n'; });
  stream += 'ET\n';
  const objects = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>', '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', '<< /Length ' + stream.length + ' >>\nstream\n' + stream + 'endstream'];
  let pdf = '%PDF-1.4\n', offsets = [0];
  objects.forEach((object, index) => { offsets.push(pdf.length); pdf += (index + 1) + ' 0 obj\n' + object + '\nendobj\n'; });
  const xref = pdf.length;
  pdf += 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n';
  offsets.slice(1).forEach((offset) => { pdf += String(offset).padStart(10, '0') + ' 00000 n \n'; });
  pdf += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF';
  return new Blob([pdf], { type: 'application/pdf' });
}
export async function handleDemoRequest(config) {
  const method = String(config.method || 'get').toUpperCase(), parsed = getPath(config), path = parsed.path, search = parsed.search;
  const data = typeof config.data === 'string' ? (() => { try { return JSON.parse(config.data); } catch { return {}; } })() : (config.data || {});
  const state = getDemoState(); let m;
  if (method === 'GET' && path === '/me/contexts') return ok(config, { contexts: [] });
  if (method === 'POST' && path === '/me/context') return ok(config, { currentContext: null });
  if (method === 'GET' && path === '/professional/invitations') return ok(config, []);
  if (method === 'GET' && (m = path.match(/^\/professional\/dashboard\/(\d+)$/))) return ok(config, { professional: { name: 'Dra. Camila Nogueira (Demonstração)', specialty: 'Psicologia e intervenção ABA' }, stats: { totalPatients: state.patients.length, todayAppointments: 2, weekAppointments: 6 } });
  if (method === 'GET' && (m = path.match(/^\/professional\/(\d+)\/patients$/))) {
    let items = cloneDemoValue(state.patients), status = String(search.get('status') || '').toLowerCase();
    if (status && status !== 'todos') items = items.filter((item) => String(item.status).toLowerCase() === status);
    return ok(config, items);
  }
  if (method === 'GET' && path.match(/^\/professional\/\d+\/assistants$/)) return ok(config, []);
  if (method === 'GET' && path.match(/^\/professional\/\d+\/patient-progress$/)) return ok(config, [
    { recorded_date: '2026-11-04', metric_type: 'Comunicacao', score: 3 }, { recorded_date: '2026-11-06', metric_type: 'Comunicacao', score: 4 },
    { recorded_date: '2026-11-04', metric_type: 'Interacao_Social', score: 3 }, { recorded_date: '2026-11-08', metric_type: 'Interacao_Social', score: 4 },
    { recorded_date: '2026-11-04', metric_type: 'Comportamento', score: 2 }, { recorded_date: '2026-11-08', metric_type: 'Comportamento', score: 3 }
  ]);
  if (method === 'GET' && path.match(/^\/professional\/\d+\/diagnosis-distribution$/)) return ok(config, { labels: ['TEA - Nível 1', 'TEA - Nível 2'], data: [1, 1] });
  if (method === 'GET' && path.match(/^\/professional\/\d+\/appointment-types$/)) return ok(config, { labels: ['Sessão ABA', 'Acompanhamento', 'Orientação familiar'], data: [4, 1, 1] });
  if (method === 'GET' && path.match(/^\/appointments\/professional\/\d+$/)) return ok(config, cloneDemoValue(state.appointments));
  if (method === 'GET' && (m = path.match(/^\/appointments\/patient\/(\d+)$/))) return ok(config, cloneDemoValue(rowsFor(state, 'appointments', m[1])));
  if (method === 'GET' && (m = path.match(/^\/professional\/(\d+)\/patients\/(\d+)\/notes$/))) return ok(config, cloneDemoValue(rowsFor(state, 'notes', m[2])));
  if (method === 'GET' && (m = path.match(/^\/professional\/(\d+)\/patients\/(\d+)\/medical-records$/))) return ok(config, cloneDemoValue(rowsFor(state, 'medicalRecords', m[2])));
  if (method === 'GET' && (m = path.match(/^\/professional\/(\d+)\/patients\/(\d+)$/))) return patientFor(state, m[2]) ? ok(config, cloneDemoValue(patientFor(state, m[2]))) : reject(config, 'Paciente fictício não encontrado.');
  if (method === 'GET' && path.match(/^\/aba\/overview\/\d+$/)) return ok(config, { totalAtividades: 12, taxaSucessoGeral: 78, independenciaMedia: 64, ultimaSessao: '2026-11-10' });
  if (method === 'GET' && path.match(/^\/aba\/activities\/\d+$/)) return ok(config, [
    { id: 1, nome: 'Comunicação funcional', descricao: 'Pedidos e respostas em atividade simulada.', utilizacao: 8, taxaSucesso: 78, totalTentativas: 34, ultimaSessao: '2026-11-10' },
    { id: 2, nome: 'Interação social', descricao: 'Trocas sociais estruturadas.', utilizacao: 5, taxaSucesso: 80, totalTentativas: 20, ultimaSessao: '2026-11-06' },
    { id: 3, nome: 'Autonomia', descricao: 'Organização de materiais.', utilizacao: 4, taxaSucesso: 90, totalTentativas: 10, ultimaSessao: '2026-11-08' }
  ]);
  if (method === 'GET' && (m = path.match(/^\/aba\/sessions\/(\d+)$/))) return ok(config, cloneDemoValue(rowsFor(state, 'sessions', m[1])));
  if (method === 'GET' && (m = path.match(/^\/aba\/session\/(\d+)$/))) { const row = state.sessions.find((x) => Number(x.id) === Number(m[1])); return row ? ok(config, cloneDemoValue(row)) : reject(config, 'Sessão fictícia não encontrada.'); }
  if (method === 'GET' && (m = path.match(/^\/aba\/ai\/analytics\/(\d+)$/))) return ok(config, metrics(m[1]));
  if (method === 'GET' && (m = path.match(/^\/aba\/ai\/forecast\/(\d+)$/))) { const a = metrics(m[1]); return ok(config, { trend: 'POSITIVA', predictedAccuracy: Math.min(96, a.avgAccuracy + 6), promptReduction: 18, generalizationProbability: 72, clinicalNarrative: 'Projeção ilustrativa, baseada apenas em registros fictícios.' }); }
  if (method === 'GET' && path.match(/^\/aba\/ai\/monitoring\/\d+$/)) return ok(config, { status: 'PROGRESSO', message: 'Monitoramento simulado; não é uma avaliação clínica.' });
  if (method === 'GET' && path.match(/^\/aba\/ai\/suggestions\/\d+$/)) return ok(config, [
    { suggestion: { programName: 'Comunicação em novos contextos' }, basedOnProgram: 'Comunicação funcional', reason: 'Amostra fictícia sugere ampliar a generalização.' },
    { suggestion: { programName: 'Autonomia em etapas' }, basedOnProgram: 'Autonomia', reason: 'Prática estruturada com redução gradual de prompts.' }
  ]);
  if (method === 'GET' && (m = path.match(/^\/aba\/report\/pdf\/(\d+)$/))) return ok(config, pdfFor(patientFor(state, m[1]) || state.patients[0], metrics(m[1])));
  if (method === 'GET' && (m = path.match(/^\/(emotions|vocalizations|stereotypies)\/(\d+)$/))) return ok(config, cloneDemoValue(rowsFor(state, m[1], m[2])));
  if (method === 'GET' && (m = path.match(/^\/iaemotions\/analysis\/(\d+)$/))) return ok(config, { summary: 'Indicadores emocionais fictícios para demonstração.', data: cloneDemoValue(rowsFor(state, 'emotions', m[1])) });
  if (method === 'GET' && (m = path.match(/^\/iavocalizations\/analysis\/(\d+)$/))) return ok(config, { summary: 'Análise ilustrativa de vocalizações fictícias.', data: cloneDemoValue(rowsFor(state, 'vocalizations', m[1])) });
  if (method === 'GET' && path === '/parent/my-children') return ok(config, cloneDemoValue(state.patients.filter((x) => Number(x.parent_id) === DEMO_PARENT_ID)));
  if (method === 'GET' && (m = path.match(/^\/parent\/patient\/(\d+)$/))) return patientFor(state, m[1]) ? ok(config, cloneDemoValue(patientFor(state, m[1]))) : reject(config, 'Paciente fictício não encontrado.');
  if (method === 'GET' && (m = path.match(/^\/parent\/patient\/(\d+)\/upcoming-appointments$/))) return ok(config, cloneDemoValue(rowsFor(state, 'appointments', m[1])));
  if (method === 'GET' && (m = path.match(/^\/parent\/patient\/(\d+)\/medical-records$/))) return ok(config, cloneDemoValue(rowsFor(state, 'medicalRecords', m[1]).filter((x) => x.family_visible)));
  if (method === 'GET' && path.match(/^\/parent\/patient\/\d+\/recommendations$/)) return ok(config, [{ id: 1, title: 'Rotina previsível', description: 'Sugestão fictícia: organizar transições com apoio visual.' }]);
  if (method === 'GET' && path === '/parent/professionals/list') return ok(config, [{ id: 901, name: 'Dra. Camila Nogueira (Demonstração)', specialty: 'Psicologia e intervenção ABA' }]);
  if (method === 'GET' && path.startsWith('/parent/services/search')) return ok(config, { results: [], total: 0, page: 1, pageSize: 20 });
  if (method === 'PUT' && (m = path.match(/^\/professional\/(\d+)\/patients\/(\d+)$/))) {
    if (!patientFor(state, m[2])) return reject(config, 'Paciente fictício não encontrado.');
    updateDemoState((draft) => Object.assign(patientFor(draft, m[2]), data));
    return ok(config, cloneDemoValue(patientFor(getDemoState(), m[2])));
  }
  if (method === 'POST' && (m = path.match(/^\/professional\/(\d+)\/patients\/(\d+)\/notes$/))) {
    const row = { id: Date.now(), patient_id: Number(m[2]), professional_id: Number(m[1]), ...data, createdAt: new Date().toISOString() };
    updateDemoState((draft) => draft.notes.unshift(row)); return ok(config, cloneDemoValue(row), 201);
  }
  if (method === 'POST' && path === '/appointments') { const row = { id: Date.now(), ...data, status: data.status || 'Agendada' }; updateDemoState((draft) => draft.appointments.unshift(row)); return ok(config, cloneDemoValue(row), 201); }
  if (method === 'POST' && path === '/aba/sessions') {
    const row = { id: Date.now(), patient_id: Number(data.patientId || data.patient_id || DEMO_PATIENT_ID), professional_id: DEMO_PROFESSIONAL_ID, createdAt: new Date().toISOString(), sessionDate: new Date().toISOString(), totalTrials: Number(data.totalTrials || 0), correctResponses: Number(data.correctResponses || 0), promptLevel: data.promptLevel || 'Verbal', generalization: Boolean(data.generalization), ...data };
    updateDemoState((draft) => draft.sessions.unshift(row)); return ok(config, cloneDemoValue(row), 201);
  }
  if (method === 'PUT' && (m = path.match(/^\/aba\/session\/(\d+)$/))) {
    if (!state.sessions.some((x) => Number(x.id) === Number(m[1]))) return reject(config, 'Sessão fictícia não encontrada.');
    updateDemoState((draft) => Object.assign(draft.sessions.find((x) => Number(x.id) === Number(m[1])), data));
    return ok(config, cloneDemoValue(getDemoState().sessions.find((x) => Number(x.id) === Number(m[1]))));
  }
  if (method === 'DELETE' && (m = path.match(/^\/aba\/session\/(\d+)$/))) { updateDemoState((draft) => { draft.sessions = draft.sessions.filter((x) => Number(x.id) !== Number(m[1])); }); return ok(config, { success: true }); }
  if (method === 'POST' && ['/aba/program/replace', '/aba/program/close'].includes(path)) return ok(config, { success: true, demo: true, message: 'Alteração fictícia mantida nesta sessão do navegador.' });
  return reject(config, 'Endpoint sem fixture no Demo Mode: ' + method + ' ' + path);
}
export function createDemoAdapter() { return (config) => handleDemoRequest(config); }
