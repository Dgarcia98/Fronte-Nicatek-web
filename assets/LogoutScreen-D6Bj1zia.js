import{u as d,a as c,r as t,j as e}from"./index-BYmB3Kgy.js";const u=()=>{const o=d(),{cerrarSesion:r}=c(),[i,n]=t.useState(0),[l]=t.useState(()=>sessionStorage.getItem("nombreUsuario")||"Usuario");return t.useEffect(()=>{r();const a=setInterval(()=>{n(s=>s>=100?(clearInterval(a),100):s+4)},60),g=setTimeout(()=>{o("/login")},1600);return()=>{clearTimeout(g),clearInterval(a)}},[o,r]),e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400&display=swap');

        .logout-root {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #080e14;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .logout-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(0,198,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,198,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        .logout-orb {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,198,255,0.07) 0%, transparent 70%);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .logout-card {
          position: relative;
          z-index: 1;
          text-align: center;
          padding: 48px 40px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px;
          backdrop-filter: blur(12px);
          width: 360px;
          animation: logout-in 0.5s cubic-bezier(0.16,1,0.3,1) both;
        }

        @keyframes logout-in {
          from { opacity: 0; transform: translateY(16px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        .logout-icon-wrap {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: rgba(0,198,255,0.08);
          border: 1px solid rgba(0,198,255,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 24px;
          animation: logout-pulse 1.6s ease-in-out infinite;
        }

        @keyframes logout-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(0,198,255,0.2); }
          50%       { box-shadow: 0 0 0 10px rgba(0,198,255,0); }
        }

        .logout-eyebrow {
          font-size: 11px;
          font-weight: 500;
          color: #00c6ff;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-bottom: 10px;
        }

        .logout-title {
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 700;
          color: #f0f4f8;
          margin-bottom: 8px;
          letter-spacing: -0.01em;
        }

        .logout-title span {
          background: linear-gradient(135deg, #00c6ff, #0072ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .logout-desc {
          font-size: 13px;
          color: #4a5f72;
          font-weight: 300;
          margin-bottom: 32px;
          line-height: 1.6;
        }

        .logout-progress-track {
          width: 100%;
          height: 3px;
          background: rgba(255,255,255,0.06);
          border-radius: 100px;
          overflow: hidden;
        }

        .logout-progress-fill {
          height: 100%;
          border-radius: 100px;
          background: linear-gradient(90deg, #00c6ff, #0072ff);
          transition: width 0.06s linear;
          box-shadow: 0 0 8px rgba(0,198,255,0.5);
        }

        .logout-footer {
          margin-top: 20px;
          font-size: 11px;
          color: #2d4255;
          letter-spacing: 0.04em;
        }
      `}),e.jsxs("div",{className:"logout-root",children:[e.jsx("div",{className:"logout-grid"}),e.jsx("div",{className:"logout-orb"}),e.jsxs("div",{className:"logout-card",children:[e.jsx("div",{className:"logout-icon-wrap",children:e.jsx("svg",{width:"26",height:"26",fill:"none",stroke:"#00c6ff",viewBox:"0 0 24 24",strokeWidth:1.8,children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"})})}),e.jsx("p",{className:"logout-eyebrow",children:"Sesión finalizada"}),e.jsxs("h2",{className:"logout-title",children:["Hasta pronto, ",e.jsx("span",{children:l})]}),e.jsxs("p",{className:"logout-desc",children:["Tu sesión ha sido cerrada de forma segura.",e.jsx("br",{}),"Redirigiendo al inicio de sesión..."]}),e.jsx("div",{className:"logout-progress-track",children:e.jsx("div",{className:"logout-progress-fill",style:{width:`${i}%`}})}),e.jsx("p",{className:"logout-footer",children:"NicaTek · Sistema de Gestión Empresarial"})]})]})]})};export{u as default};
