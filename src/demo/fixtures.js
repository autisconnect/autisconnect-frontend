export const DEMO_PATIENT_ID = 301;
export const DEMO_PROFESSIONAL_ID = 901;
export const DEMO_PARENT_ID = 902;

const seed = {
  patients: [
    { id: 301, professional_id: 901, parent_id: 902, name: 'Lia Aurora Demo', birthDate: '2017-08-14', gender: 'Feminino',
      diagnosis: 'Transtorno do Espectro Autista (TEA)', nivel_suporte: 'Nível 2',
      specialInfo: 'Perfil fictício. Prefere rotinas previsíveis e atividades visuais.',
      parent: 'Helena Martins (Demonstração)', status: 'ativo', email: 'lia.demo@example.invalid',
      phone: '(00) 00000-0000', observacoes: 'Dados totalmente fictícios.' },
    { id: 302, professional_id: 901, parent_id: 902, name: 'Theo Horizonte Demo', birthDate: '2015-05-21', gender: 'Masculino',
      diagnosis: 'Transtorno do Espectro Autista (TEA)', nivel_suporte: 'Nível 1',
      specialInfo: 'Perfil fictício. Demonstra interesse por histórias e sequências.',
      parent: 'Helena Martins (Demonstração)', status: 'ativo', email: 'theo.demo@example.invalid',
      phone: '(00) 00000-0000', observacoes: 'Dados totalmente fictícios.' }
  ],
  sessions: [
    { id: 701, patient_id: 301, professional_id: 901, sessionDate: '2026-11-04T13:00:00Z', createdAt: '2026-11-04T13:00:00Z', sessionType: 'Intervenção ABA', programName: 'Comunicação funcional', targetSkill: 'Solicitar ajuda', domain: 'Comunicação', totalTrials: 12, correctResponses: 9, promptLevel: 'Verbal', generalization: true, durationMinutes: 45, notes: 'Sessão simulada: apoio visual e reforço social.' },
    { id: 702, patient_id: 301, professional_id: 901, sessionDate: '2026-11-06T13:00:00Z', createdAt: '2026-11-06T13:00:00Z', sessionType: 'Intervenção ABA', programName: 'Interação social', targetSkill: 'Iniciar interação', domain: 'Interação Social', totalTrials: 10, correctResponses: 8, promptLevel: 'Gestual', generalization: true, durationMinutes: 40, notes: 'Sessão simulada: brincadeira compartilhada.' },
    { id: 703, patient_id: 301, professional_id: 901, sessionDate: '2026-11-08T13:00:00Z', createdAt: '2026-11-08T13:00:00Z', sessionType: 'Intervenção ABA', programName: 'Autonomia', targetSkill: 'Organizar materiais', domain: 'Autonomia', totalTrials: 10, correctResponses: 9, promptLevel: 'Independente', generalization: true, durationMinutes: 35, notes: 'Sessão simulada: realização independente em quatro etapas.' },
    { id: 704, patient_id: 301, professional_id: 901, sessionDate: '2026-11-10T13:00:00Z', createdAt: '2026-11-10T13:00:00Z', sessionType: 'Intervenção ABA', programName: 'Comunicação funcional', targetSkill: 'Responder a perguntas', domain: 'Comunicação', totalTrials: 12, correctResponses: 10, promptLevel: 'Gestual', generalization: false, durationMinutes: 45, notes: 'Sessão simulada.' },
    { id: 705, patient_id: 302, professional_id: 901, sessionDate: '2026-11-07T14:00:00Z', createdAt: '2026-11-07T14:00:00Z', sessionType: 'Intervenção ABA', programName: 'Flexibilidade cognitiva', targetSkill: 'Alternar atividade', domain: 'Comportamento', totalTrials: 10, correctResponses: 8, promptLevel: 'Verbal', generalization: true, durationMinutes: 40, notes: 'Registro fictício.' },
    { id: 706, patient_id: 302, professional_id: 901, sessionDate: '2026-11-09T14:00:00Z', createdAt: '2026-11-09T14:00:00Z', sessionType: 'Intervenção ABA', programName: 'Comunicação funcional', targetSkill: 'Seguir instrução de duas etapas', domain: 'Comunicação', totalTrials: 10, correctResponses: 9, promptLevel: 'Gestual', generalization: true, durationMinutes: 40, notes: 'Registro fictício.' }
  ],
  appointments: [
    { id: 801, patient_id: 301, patient_name: 'Lia Aurora Demo', professional_id: 901, appointment_date: '2026-11-11', appointment_time: '09:00', appointment_type: 'Sessão ABA', status: 'Agendada', payment_status: 'Isento', notes: 'Atendimento fictício.' },
    { id: 802, patient_id: 302, patient_name: 'Theo Horizonte Demo', professional_id: 901, appointment_date: '2026-11-11', appointment_time: '10:30', appointment_type: 'Acompanhamento', status: 'Confirmada', payment_status: 'Isento', notes: 'Atendimento fictício.' },
    { id: 803, patient_id: 301, patient_name: 'Lia Aurora Demo', professional_id: 901, appointment_date: '2026-11-13', appointment_time: '09:00', appointment_type: 'Orientação familiar', status: 'Agendada', payment_status: 'Isento', notes: 'Atendimento fictício.' }
  ],
  notes: [
    { id: 9011, patient_id: 301, professional_id: 901, title: 'Evolução da comunicação', content: 'Dado fictício: ampliação de pedidos espontâneos.', createdAt: '2026-11-08T15:00:00Z', date: '2026-11-08' },
    { id: 9012, patient_id: 301, professional_id: 901, title: 'Generalização', content: 'Dado fictício: prática em dois ambientes simulados.', createdAt: '2026-11-04T15:00:00Z', date: '2026-11-04' }
  ],
  medicalRecords: [
    { id: 9101, patient_id: 301, date: '2026-11-08', time: '13:00', type: 'Evolução clínica', title: 'Acompanhamento de habilidades', clinical_analysis: 'Registro clínico fictício, criado exclusivamente para demonstração.', observations: 'Participação adequada na atividade simulada.', conduct: 'Manter objetivos fictícios e revisar em sessão posterior.', family_visible: true }
  ],
  emotions: [
    { id: 1001, patient_id: 301, user_id: 301, emotion: 'alegria', intensity: 4, timestamp: '2026-11-04T14:00:00Z', createdAt: '2026-11-04T14:00:00Z', source: 'Simulação' },
    { id: 1002, patient_id: 301, user_id: 301, emotion: 'calma', intensity: 3, timestamp: '2026-11-05T14:00:00Z', createdAt: '2026-11-05T14:00:00Z', source: 'Simulação' },
    { id: 1003, patient_id: 301, user_id: 301, emotion: 'curiosidade', intensity: 4, timestamp: '2026-11-06T14:00:00Z', createdAt: '2026-11-06T14:00:00Z', source: 'Simulação' },
    { id: 1004, patient_id: 301, user_id: 301, emotion: 'alegria', intensity: 5, timestamp: '2026-11-08T14:00:00Z', createdAt: '2026-11-08T14:00:00Z', source: 'Simulação' },
    { id: 1005, patient_id: 301, user_id: 301, emotion: 'tranquilidade', intensity: 4, timestamp: '2026-11-09T14:00:00Z', createdAt: '2026-11-09T14:00:00Z', source: 'Simulação' }
  ],
  vocalizations: [
    { id: 1101, patient_id: 301, createdAt: '2026-11-08T15:00:00Z', analysis_data: { utteranceCount: 12, lexicalDiversity: 0.68, repetitions: 1 }, transcript: 'Registro fictício para demonstração.' }
  ],
  stereotypies: [
    { id: 1201, patient_id: 301, type: 'Movimento repetitivo simulado', context: 'Atividade estruturada', observations: 'Registro fictício', duration: 12, frequency: 2, createdAt: '2026-11-08T14:30:00Z' }
  ]
};
export const cloneDemoValue = (value) => JSON.parse(JSON.stringify(value));
export const createInitialDemoState = () => cloneDemoValue(seed);
