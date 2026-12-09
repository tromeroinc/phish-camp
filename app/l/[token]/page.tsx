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
// Acto seguido se muestra la pantalla de concientización.
// ─────────────────────────────────────────────────────────────────────────
// Diseño deliberadamente TOSCO y en Times New Roman: es una señal de alerta
// para el funcionario, no una réplica convincente de Google.

'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';

const EVENT_PATH = '/api/track/submit';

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
        html, body { margin: 0; height: 100%; }
        body {
          font-family: var(--serif);
          background: #ffffff;
          color: #202020;
        }
        .wrap { width: 100%; max-width: 380px; text-align: center; margin: 0 auto; padding: 40px 16px; }

        .logo { font-size: 34px; font-weight: bold; letter-spacing: 1px; margin: 6px 0 18px; }
        .logo .b1 { color: #3b6fd6; } .logo .r { color: #d53a2f; }
        .logo .y { color: #e8b50a; } .logo .b2 { color: #3b6fd6; } .logo .g { color: #3a8f46; }

        h1 { font-size: 22px; font-weight: normal; margin: 0 0 6px; }
        .sub { font-size: 15px; color: #555; margin: 0 0 22px; }

        .card {
          border: 2px solid #999;
          background: #f2f2f2;
          padding: 22px 20px 18px;
          box-shadow: 3px 3px 0 #cccccc;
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
          width: 100%;
          font-family: var(--serif);
          font-size: 16px;
          padding: 7px 8px;
          color: #111;
          background: #ffffff;
          border: 2px solid #8a8a8a;
          border-radius: 0;
          box-shadow: inset 2px 2px 2px rgba(0,0,0,0.22);
          outline: none;
        }
        .field input::placeholder { color: #888; font-style: italic; }

        .btn {
          font-family: var(--serif);
          font-size: 16px;
          color: #ffffff;
          background: #4a6fd0;
          border: 3px outset #6f8fe0;
          border-radius: 0;
          padding: 7px 18px;
          margin: 6px 0 14px;
          cursor: pointer;
        }
        .btn:active { border-style: inset; }

        .row { display: flex; align-items: center; justify-content: space-between; font-size: 13px; color: #444; }
        .row label { display: flex; align-items: center; gap: 6px; }
        .wrap a { color: #2a4bbd; text-decoration: none; }
        .wrap a:hover { text-decoration: underline; }

        .foot { margin-top: 20px; font-size: 13px; color: #555; }
        .svc { margin-top: 10px; font-size: 11px; letter-spacing: 2px; color: #9a9a9a; }

        #aviso .box {
          border: 2px solid #c0392b; background: #fff6f5;
          padding: 20px 20px 16px; text-align: left;
        }
        #aviso h2 { font-size: 20px; color: #c0392b; margin: 0 0 10px; }
        #aviso ul { margin: 8px 0 14px; padding-left: 20px; }
        #aviso li { margin: 0 0 6px; }
        #aviso .ok { font-size: 13px; color: #2e7d32; margin-top: 12px; }
      `}</style>

      <div className="wrap">
        {!enviado ? (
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
        ) : (
          <div id="aviso">
            <div className="box">
              <h2>⚠ Esto fue un simulacro de phishing</h2>
              <p>Este correo y esta página fueron parte de una <strong>campaña interna de
              concientización</strong> del Instituto Nacional del Cáncer. No era un acceso real
              a Google.</p>
              <p><strong>Señales que debiste notar:</strong></p>
              <ul>
                <li>La dirección del sitio <strong>no era</strong> <em>accounts.google.com</em>.</li>
                <li>Tipografía y campos toscos (Times New Roman): Google no se ve así.</li>
                <li>Un correo generaba <strong>urgencia artificial</strong>: una fecha límite corta y la amenaza de suspender tu cuenta.</li>
                <li>Te pedía <strong>validar tu cuenta ingresando tu usuario y contraseña de Google</strong>, algo que TICS nunca solicita por correo.</li>
                <li>El enlace apuntaba a un dominio que <strong>no es</strong> el portal oficial de la institución.</li>
              </ul>
              <p><strong>Qué hacer la próxima vez:</strong> no ingreses tus credenciales,
              verifica el remitente y reporta el correo a la Mesa de Ayuda / TICS.</p>
              <p className="ok">✔ Tranquilo: <strong>no se guardó ni se envió ninguna credencial</strong>.
              Solo quedó registrado, de forma anónima, que se llegó a este paso.</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
