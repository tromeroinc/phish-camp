// app/l/[token]/page.tsx
//
// Landing de SIMULACRO de phishing (fisham).
// ─────────────────────────────────────────────────────────────────────────
// IMPORTANTE / PRIVACIDAD:
// Esta página NO captura, NO guarda y NO envía el usuario ni la contraseña.
// Los inputs no tienen "name" y el componente nunca lee su valor.
// Al enviar solo se registra el EVENTO 'submit' por token (igual que
// open/click/report), para medir cuántos funcionarios habrían entregado sus
// credenciales — sin almacenar credencial alguna (minimización, Ley 19.628).
// Acto seguido se muestra la pantalla de concientización ampliada.
// ─────────────────────────────────────────────────────────────────────────
// El login es deliberadamente TOSCO y en Times New Roman: es una señal de
// alerta para el funcionario, no una réplica convincente de Google.

'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';

const EVENT_PATH = '/api/track/submit';

function IconWarning() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2E9E53" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function IconLock() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1D4E89" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
function IconGlobe() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9610A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 0 20 15.3 15.3 0 0 1 0-20z" />
    </svg>
  );
}
function IconClock() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9610A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
function IconLink() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9610A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}
function IconKey() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9610A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7.5" cy="15.5" r="5.5" />
      <path d="M21 2l-9.6 9.6" />
      <path d="M15.5 7.5l3 3L22 7l-3-3" />
    </svg>
  );
}
function IconShield() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}
function IconPeople() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="#C9610A">
      <circle cx="9" cy="8" r="3.2" />
      <circle cx="16" cy="9.5" r="2.6" />
      <path d="M2 20c0-3.6 3.1-6 7-6s7 2.4 7 6v1H2v-1z" />
      <path d="M15 14.4c2.8.3 5 2.3 5 5v.6h-3.2V19c0-1.8-.8-3.4-1.8-4.6z" />
    </svg>
  );
}

const SENALES = [
  { icon: <IconGlobe />, t: 'Revisa el remitente', d: 'Fíjate en lo que va después de la @. Un dominio parecido pero no idéntico es la señal más común.' },
  { icon: <IconClock />, t: 'Desconfía del apuro', d: 'Amenazas de bloqueo o plazos cortos buscan anular tu juicio. Detente.' },
  { icon: <IconLink />, t: 'Mira el enlace real', d: 'Posa el cursor sobre el enlace y verifica a dónde lleva antes de hacer clic.' },
  { icon: <IconKey />, t: 'Nunca la contraseña', d: 'Tu clave no se pide por correo ni en páginas externas. Si te la piden, es fraude.' },
];

const PASOS = [
  { t: 'No hagas clic ni respondas', d: 'No abras enlaces ni adjuntos, y no ingreses ninguna credencial.' },
  { t: 'Verifica por otro canal', d: 'Confirma con el remitente por teléfono o presencialmente.' },
  { t: 'Repórtalo', d: 'Avisa al equipo TICS. Tu reporte protege al resto de la institución y a los pacientes.' },
];

export default function LandingSimulacro() {
  const params = useParams<{ token: string }>();
  const token = params?.token || '';
  const [enviado, setEnviado] = useState(false);

  function registrarEvento(t: string) {
    if (!t) return;
    const url = EVENT_PATH + '?t=' + encodeURIComponent(t);
    try {
      if (navigator.sendBeacon) navigator.sendBeacon(url);
      else fetch(url, { method: 'GET', keepalive: true, mode: 'no-cors' });
    } catch {
      /* silencioso: el aviso se muestra igual */
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault(); // no hay navegación ni envío real de formulario
    registrarEvento(token); // solo el token, nunca usuario/contraseña
    setEnviado(true);
    window.scrollTo(0, 0);
  }

  return (
    <>
      <style>{`
        :root { --serif: "Times New Roman", Times, Georgia, serif; }
        * { box-sizing: border-box; }
        html, body { margin: 0; min-height: 100%; }

        /* ===== Login falso (tosco, Times New Roman) ===== */
        body.modo-login { font-family: var(--serif); background: #ffffff; color: #202020; }
        .wrap { width: 100%; max-width: 380px; text-align: center; margin: 0 auto; padding: 40px 16px; }
        .logo { font-size: 34px; font-weight: bold; letter-spacing: 1px; margin: 6px 0 18px; }
        .logo .b1 { color: #3b6fd6; } .logo .r { color: #d53a2f; }
        .logo .y { color: #e8b50a; } .logo .b2 { color: #3b6fd6; } .logo .g { color: #3a8f46; }
        h1 { font-size: 22px; font-weight: normal; margin: 0 0 6px; }
        .sub { font-size: 15px; color: #555; margin: 0 0 22px; }
        .card {
          border: 2px solid #999; background: #f2f2f2;
          padding: 22px 20px 18px; box-shadow: 3px 3px 0 #cccccc;
        }
        .avatar {
          width: 72px; height: 72px; border-radius: 50%;
          background: #dcdcdc; border: 2px solid #b5b5b5;
          margin: 0 auto 16px; position: relative; overflow: hidden;
        }
        .avatar::before {
          content: ""; position: absolute; top: 14px; left: 50%; transform: translateX(-50%);
          width: 24px; height: 24px; border-radius: 50%; background: #9a9a9a;
        }
        .avatar::after {
          content: ""; position: absolute; bottom: -18px; left: 50%; transform: translateX(-50%);
          width: 46px; height: 40px; border-radius: 50%; background: #9a9a9a;
        }
        .field { text-align: left; margin: 0 0 12px; }
        .field input[type="text"], .field input[type="password"] {
          width: 100%; font-family: var(--serif); font-size: 16px; padding: 7px 8px;
          color: #111; background: #ffffff; border: 2px solid #8a8a8a; border-radius: 0;
          box-shadow: inset 2px 2px 2px rgba(0,0,0,0.22); outline: none;
        }
        .field input::placeholder { color: #888; font-style: italic; }
        .btn {
          font-family: var(--serif); font-size: 16px; color: #ffffff; background: #4a6fd0;
          border: 3px outset #6f8fe0; border-radius: 0; padding: 7px 18px; margin: 6px 0 14px; cursor: pointer;
        }
        .btn:active { border-style: inset; }
        .row { display: flex; align-items: center; justify-content: space-between; font-size: 13px; color: #444; }
        .row label { display: flex; align-items: center; gap: 6px; }
        .wrap a { color: #2a4bbd; text-decoration: none; }
        .wrap a:hover { text-decoration: underline; }
        .foot { margin-top: 20px; font-size: 13px; color: #555; }
        .svc { margin-top: 10px; font-size: 11px; letter-spacing: 2px; color: #9a9a9a; }

        /* ===== Concientización (sans-serif, institucional) ===== */
        body.modo-aviso { font-family: Calibri, Candara, Segoe, 'Segoe UI', Optima, Arial, sans-serif; background: #FBF6EC; color: #3A3732; }
        .av-wrap { max-width: 1040px; margin: 0 auto; padding: 0 0 40px; }
        .av-header {
          display: flex; align-items: center; justify-content: space-between;
          background: #fff; padding: 14px 24px; border-bottom: 3px solid #E0792B;
          margin-bottom: 24px;
        }
        .av-header-left { display: flex; align-items: center; gap: 12px; }
        .av-header-title { font-size: 16px; font-weight: bold; color: #3A3732; line-height: 1.2; }
        .av-header-sub { font-size: 12px; color: #8A8575; }
        .av-badge {
          font-size: 11px; font-weight: bold; letter-spacing: 0.5px; color: #9A5B12;
          background: #F6E3C2; padding: 6px 12px; border-radius: 20px;
        }
        .av-main {
          max-width: 920px; margin: 0 auto 20px; padding: 0 20px;
        }
        .av-card-alert {
          background: #fff; border: 2px solid #E0433D; border-radius: 12px;
          padding: 28px 30px; text-align: center;
        }
        .av-icon-circle {
          width: 60px; height: 60px; border-radius: 50%; background: #D7362F;
          display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;
        }
        .av-title { font-size: 26px; font-weight: bold; color: #D7362F; margin: 0 0 10px; }
        .av-subtitle { font-size: 15px; color: #5A564E; line-height: 1.6; margin: 0 0 20px; max-width: 640px; margin-left: auto; margin-right: auto; }
        .av-green-box {
          display: flex; gap: 10px; text-align: left; background: #EAF7EE; border-left: 4px solid #3DAA5C;
          border-radius: 6px; padding: 14px 16px; margin: 0 0 16px;
        }
        .av-green-box p { margin: 0; font-size: 14px; color: #1F6B37; line-height: 1.6; }
        .av-foot-note { font-size: 13px; color: #8A8575; line-height: 1.6; margin: 0; }

        .av-blue-box {
          background: #EAF2FC; border-left: 4px solid #3B7DD8; border-radius: 6px;
          padding: 18px 22px; margin: 20px 0;
        }
        .av-blue-box h2 { font-size: 17px; color: #1D4E89; margin: 0 0 10px; display: flex; align-items: center; gap: 8px; }
        .av-blue-box p { font-size: 14px; color: #33475A; line-height: 1.6; margin: 0 0 8px; }
        .av-blue-box p:last-child { margin-bottom: 0; }

        .av-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: start; margin-bottom: 20px; }
        @media (max-width: 760px) { .av-grid { grid-template-columns: 1fr; } }

        .av-box { background: #fff; border: 1px solid #E7E3D8; border-radius: 10px; padding: 22px 24px; }
        .av-box h3 { font-size: 17px; color: #C9610A; margin: 0 0 6px; }
        .av-box > p.av-desc { font-size: 13px; color: #8A8575; margin: 0 0 14px; }

        .av-email {
          background: #F7F5F0; border: 1px solid #E3DFD2; border-radius: 6px;
          padding: 14px 16px; font-size: 13px; margin-bottom: 14px;
        }
        .av-email-row { display: flex; gap: 8px; padding: 4px 0; border-bottom: 1px solid #EDE9DD; }
        .av-email-row:last-of-type { border-bottom: none; }
        .av-email-label { font-weight: bold; color: #8A8575; min-width: 54px; }
        .av-pin {
          display: inline-flex; align-items: center; justify-content: center;
          width: 16px; height: 16px; border-radius: 50%; background: #C9610A; color: #fff;
          font-size: 10px; font-weight: bold; margin-left: 6px;
        }
        .av-email-btn {
          display: inline-block; background: #2E4F6B; color: #fff; font-size: 13px; font-weight: bold;
          padding: 8px 18px; border-radius: 5px; margin: 10px 0 8px;
        }
        .av-email-link { font-size: 12px; color: #2a4bbd; }

        .av-numlist { margin: 0 0 14px; padding-left: 20px; font-size: 13px; line-height: 1.6; color: #3A3732; }
        .av-numlist li { margin-bottom: 8px; }
        .av-numlist code { background: #F0ECE0; padding: 1px 5px; border-radius: 3px; font-size: 12px; }

        .av-tan-note {
          background: #F7ECD2; border: 1px solid #E9D9A8; border-radius: 6px;
          padding: 12px 14px; font-size: 13px; color: #6B5A2E; line-height: 1.6;
        }

        .av-senal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .av-senal { background: #FFFBF4; border: 1px solid #F0E6D2; border-radius: 8px; padding: 14px; }
        .av-senal-icon {
          width: 38px; height: 38px; border-radius: 8px; background: #FBE8D3;
          display: flex; align-items: center; justify-content: center; margin-bottom: 10px;
        }
        .av-senal h4 { font-size: 14px; margin: 0 0 4px; color: #3A3732; }
        .av-senal p { font-size: 12.5px; color: #8A8575; margin: 0; line-height: 1.5; }

        .av-pasos-box { margin-top: 20px; }
        .av-paso { display: flex; gap: 12px; margin-bottom: 14px; }
        .av-paso:last-child { margin-bottom: 0; }
        .av-paso-num {
          flex: none; width: 26px; height: 26px; border-radius: 50%; background: #C9610A; color: #fff;
          font-size: 13px; font-weight: bold; display: flex; align-items: center; justify-content: center;
        }
        .av-paso h4 { font-size: 14px; margin: 0 0 3px; }
        .av-paso p { font-size: 12.5px; color: #8A8575; margin: 0; line-height: 1.5; }

        .av-golden {
          display: flex; align-items: center; gap: 14px; background: #B5651D; color: #fff;
          border-radius: 10px; padding: 18px 24px; margin: 0 0 24px;
        }
        .av-golden .av-shield { flex: none; }
        .av-golden p { margin: 0; font-size: 14px; line-height: 1.6; }

        .av-pagefoot { text-align: center; font-size: 12px; color: #A49E8E; }

        .av-widget {
          position: fixed; right: 20px; bottom: 20px; z-index: 40;
          display: flex; flex-direction: column; align-items: flex-end; gap: 10px;
          max-width: 240px;
        }
        .av-widget-bubble {
          background: #fff; border: 1px solid #E7E3D8; border-radius: 12px;
          padding: 10px 14px; font-size: 13px; color: #3A3732; box-shadow: 0 4px 14px rgba(0,0,0,0.08);
          text-align: left;
        }
        .av-widget-btn {
          width: 100%; border: none; border-radius: 20px; padding: 10px 18px;
          font-size: 13px; font-weight: bold; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 6px;
        }
        .av-widget-btn.primary { background: #2E9E53; color: #fff; }
        .av-widget-btn.outline { background: #fff; color: #3B7DD8; border: 1px solid #3B7DD8; }
        a.av-widget-btn { text-decoration: none; }
      `}</style>

      {!enviado ? (
        <div className="wrap">
          <style>{`body { font-family: var(--serif); background: #ffffff; color: #202020; }`}</style>
          <div id="login">
            <div className="logo">
              <span className="b1">G</span><span className="r">o</span><span className="y">o</span>
              <span className="b2">g</span><span className="g">l</span><span className="r">e</span>
            </div>
            <h1>Una cuenta. Todo Google.</h1>
            <p className="sub">Inicia seción para acceder a Gmail</p>

            <div className="card">
              <div className="avatar"></div>
              <form onSubmit={onSubmit} autoComplete="off" noValidate>
                <div className="field">
                  <input type="text" placeholder="Correo electrónico" autoComplete="off" />
                </div>
                <div className="field">
                  <input type="password" placeholder="Contraseña" autoComplete="new-password" />
                </div>
                <button className="btn" type="submit">Iniciar sesión</button>
                <div className="row">
                  <label><input type="checkbox" /> No cerrar sesión</label>
                  <a href="#" onClick={(e) => e.preventDefault()}>¿Necesitas ayuda?</a>
                </div>
              </form>
            </div>

            <div className="foot"><a href="#" onClick={(e) => e.preventDefault()}>Crear una cuenta</a></div>
            <div className="svc">GM · DRIVE · YT · MAPS · PLAY · +</div>
          </div>
        </div>
      ) : (
        <div className="av-wrap">
          <style>{`body { font-family: Calibri, Candara, Segoe, 'Segoe UI', Optima, Arial, sans-serif; background: #FBF6EC; color: #3A3732; }`}</style>

          <div className="av-header">
            <div className="av-header-left">
              <IconPeople />
              <div>
                <div className="av-header-title">Instituto Nacional del Cáncer</div>
                <div className="av-header-sub">Equipo TICS · Seguridad de la Información</div>
              </div>
            </div>
            <div className="av-badge">EJERCICIO DE SEGURIDAD</div>
          </div>

          <div className="av-main">
            <div className="av-card-alert">
              <div className="av-icon-circle"><IconWarning /></div>
              <h1 className="av-title">¡Caíste en un simulacro de phishing!</h1>
              <p className="av-subtitle">
                Si estás viendo esta pantalla, hiciste clic en un enlace de prueba enviado por el{' '}
                <strong>equipo TICS</strong> del INC.
              </p>

              <div className="av-green-box">
                <div style={{ paddingTop: 2 }}><IconCheck /></div>
                <p>
                  <strong>Tranquilo/a:</strong> tu equipo NO ha sido infectado y tus datos están seguros.{' '}
                  <strong>No ingresaste ninguna contraseña real</strong>: esta página nunca la recibió ni la
                  guardó. Nadie será individualizado ni sancionado.
                </p>
              </div>

              <p className="av-foot-note">
                En un escenario real, este clic podría haber permitido a un atacante{' '}
                <strong>robar tus credenciales</strong>, acceder a <strong>datos de pacientes</strong> o{' '}
                <strong>infectar la red con ransomware</strong>.
              </p>
            </div>

            <div className="av-blue-box">
              <h2><IconLock /> ¿Qué es el Phishing?</h2>
              <p>
                El <strong>phishing</strong> (o suplantación de identidad) es una técnica de engaño que usan
                los ciberdelincuentes para obtener información confidencial, como contraseñas y datos
                bancarios.
              </p>
              <p>
                Los atacantes se hacen pasar por una institución de confianza (el INC, un banco o Microsoft)
                creando una <strong>falsa sensación de urgencia</strong> para que hagas clic antes de pensar.
              </p>
            </div>

            <div className="av-grid">
              <div className="av-box">
                <h3>Así se veía la trampa</h3>
                <p className="av-desc">El correo que abriste dejaba estas cuatro huellas, las mismas de cualquier phishing:</p>

                <div className="av-email">
                  <div className="av-email-row">
                    <span className="av-email-label">De:</span>
                    <span>Mesa de Ayuda TICS - INC &lt;soporte-inc@incancr.cl&gt;<span className="av-pin">1</span></span>
                  </div>
                  <div className="av-email-row">
                    <span className="av-email-label">Asunto:</span>
                    <span>Comunicado interno: actualización del correo institucional</span>
                  </div>
                  <div style={{ padding: '10px 0 2px' }}>
                    <p style={{ margin: '0 0 8px' }}>Estimada comunidad:</p>
                    <p style={{ margin: '0 0 8px' }}>
                      Se realizará una <strong>mantención programada</strong> en el sistema de correo
                      institucional este fin de semana.
                    </p>
                    <p style={{ margin: 0 }}>
                      Para completar la migración, debes <strong>reautenticar tu sesión</strong>. Si no lo
                      haces, tu correo será <strong>suspendido</strong> hasta que solicites la
                      reactivación.<span className="av-pin">2</span>
                    </p>
                    <div>
                      <span className="av-email-btn">INGRESAR</span>
                      <span className="av-pin">3</span>
                    </div>
                    <p style={{ margin: '4px 0 0', fontSize: 12, color: '#8A8575' }}>Si el botón no funciona, use el siguiente enlace:</p>
                    <a className="av-email-link" href="#" onClick={(e) => e.preventDefault()}>https://intranet.inc.cl/autenticar</a>
                  </div>
                </div>

                <ol className="av-numlist">
                  <li><strong>El remitente oculto.</strong> ¿Verificaste si venía de <code>@incancer.cl</code>? Aquí decía <code>incancr.cl</code> (sin la «e»). Un nombre confiable no garantiza que el dominio lo sea.</li>
                  <li><strong>La urgencia artificial.</strong> Una "mantención" con amenaza de suspensión si no actúas ya. El miedo busca que no verifiques antes de hacer clic.</li>
                  <li><strong>El enlace trampa.</strong> Al pasar el mouse sobre el botón, la dirección no coincidía con la Intranet oficial.</li>
                </ol>

                <div className="av-tan-note">
                  <strong>Y al entrar:</strong> la página pedía iniciar sesión con tu cuenta de Google
                  (el correo institucional funciona sobre Google Workspace) y te pedía tu clave. Ningún
                  sistema legítimo te lleva a ingresar tu contraseña desde un enlace de correo.
                </div>
              </div>

              <div>
                <div className="av-box" style={{ marginBottom: 20 }}>
                  <h3 style={{ marginBottom: 14 }}>4 señales para reconocerlo</h3>
                  <div className="av-senal-grid">
                    {SENALES.map((s) => (
                      <div className="av-senal" key={s.t}>
                        <div className="av-senal-icon">{s.icon}</div>
                        <h4>{s.t}</h4>
                        <p>{s.d}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="av-box">
                  <h3>Qué hacer ante un correo sospechoso</h3>
                  <div className="av-pasos-box">
                    {PASOS.map((p, i) => (
                      <div className="av-paso" key={p.t}>
                        <div className="av-paso-num">{i + 1}</div>
                        <div>
                          <h4>{p.t}</h4>
                          <p>{p.d}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="av-golden">
              <div className="av-shield"><IconShield /></div>
              <p>
                <strong>Regla de oro:</strong> un clic en un simulacro es una oportunidad de aprender. El
                mismo clic en un ataque real puede costarle muchísimo a la institución y a los pacientes.
              </p>
            </div>

            <p className="av-pagefoot">Instituto Nacional del Cáncer · Equipo TICS — Seguridad de la Información</p>
          </div>

          <div className="av-widget">
            <div className="av-widget-bubble">🙏 Ayúdanos a mejorar respondiendo esta breve encuesta</div>
            <a
              className="av-widget-btn primary"
              href="https://docs.google.com/forms/d/e/1FAIpQLScLTHTrinyaELssdBJrT1G4UvqWDxqoFnA20q4lluQaxgKriA/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
            >
              📝 Responder encuesta
            </a>
            <a
              className="av-widget-btn outline"
              href="https://sites.google.com/incancer.cl/seguridad-tics/inicio"
              target="_blank"
              rel="noopener noreferrer"
            >
              🛡️ Sitio de Seguridad
            </a>
          </div>
        </div>
      )}
    </>
  );
}
