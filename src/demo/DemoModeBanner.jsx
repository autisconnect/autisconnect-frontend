import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { DEMO_PATIENT_ID } from './fixtures';
import { getUserLandingRoute } from '../context/authRouting';
import './DemoModeBanner.css';
export default function DemoModeBanner() {
  const { user, logout } = useContext(AuthContext);
  const isParent = user?.tipo_usuario === 'pais_responsavel';
  const patientRoute = isParent ? '/patient-details-parent/' + DEMO_PATIENT_ID : '/patient-details/' + DEMO_PATIENT_ID;
  return <aside className="ac-demo-banner" role="region" aria-label="Modo demonstração">
    <strong>MODO DEMONSTRAÇÃO — DADOS FICTÍCIOS</strong>
    {user ? <nav className="ac-demo-banner__links" aria-label="Navegação da demonstração">
      <Link to={getUserLandingRoute(user)}>{isParent ? 'Meu painel' : 'Dashboard'}</Link>
      <Link to={patientRoute}>{isParent ? 'Perfil do paciente' : 'Pacientes e perfil'}</Link>
      {!isParent ? <Link to={'/aba/patient/' + DEMO_PATIENT_ID}>ABA</Link> : null}
      {!isParent ? <Link to={'/aba/report/' + DEMO_PATIENT_ID}>Relatórios</Link> : null}
      <Link to={patientRoute}>Monitoramento emocional</Link>
      <button type="button" onClick={() => logout('/login')}>Sair</button>
    </nav> : <Link className="ac-demo-banner__login" to="/login">Entrar na demonstração</Link>}
  </aside>;
}
