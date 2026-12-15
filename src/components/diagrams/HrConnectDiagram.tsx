export function HrConnectDiagram() {
  return (
    <svg
      viewBox="0 0 880 310"
      className="h-auto w-full rounded-xl border border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-950"
      role="img"
      aria-label="HR Connect production system architecture diagram"
    >
      <defs>
        <marker
          id="hr-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" className="fill-sky-500" />
        </marker>
      </defs>

      {/* Client SPA */}
      <rect
        x="20"
        y="95"
        width="165"
        height="110"
        rx="12"
        className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
        strokeWidth="1.5"
      />
      <text x="102" y="128" textAnchor="middle" className="fill-sky-600 font-mono text-[11px] font-bold dark:fill-sky-400">
        CLIENT SPA
      </text>
      <text x="102" y="148" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold dark:fill-slate-100">
        HRConnect-FE
      </text>
      <text x="102" y="168" textAnchor="middle" className="fill-slate-500 text-[10.5px] dark:fill-slate-400">
        React 18 • TypeScript
      </text>
      <text x="102" y="185" textAnchor="middle" className="fill-slate-500 text-[10.5px] dark:fill-slate-400">
        TanStack Query • SignalR
      </text>

      {/* Caddy Reverse Proxy */}
      <rect
        x="220"
        y="95"
        width="135"
        height="110"
        rx="12"
        className="fill-emerald-50 stroke-emerald-300 dark:fill-emerald-950/40 dark:stroke-emerald-700"
        strokeWidth="1.5"
      />
      <text x="287" y="128" textAnchor="middle" className="fill-emerald-700 font-mono text-[11px] font-bold dark:fill-emerald-400">
        EDGE PROXY
      </text>
      <text x="287" y="148" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold dark:fill-slate-100">
        Caddy TLS
      </text>
      <text x="287" y="168" textAnchor="middle" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
        Reverse Proxy &amp; HTTPS
      </text>
      <text x="287" y="185" textAnchor="middle" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
        Docker Compose Stack
      </text>

      {/* Core .NET 8 Backend */}
      <rect
        x="390"
        y="40"
        width="235"
        height="220"
        rx="14"
        className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/35 dark:stroke-sky-600"
        strokeWidth="1.75"
      />
      <text x="507" y="68" textAnchor="middle" className="fill-sky-700 font-mono text-[11px] font-bold dark:fill-sky-300">
        CORE BACKEND (.NET 8)
      </text>
      <text x="507" y="88" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold dark:fill-white">
        HRConnect Minimal API
      </text>

      <rect
        x="408"
        y="102"
        width="199"
        height="40"
        rx="8"
        className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
      />
      <text x="507" y="120" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-200">
        Clean Architecture + CQRS (MediatR)
      </text>
      <text x="507" y="134" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
        45 Endpoints • 88 RBAC Permissions
      </text>

      <rect
        x="408"
        y="152"
        width="199"
        height="40"
        rx="8"
        className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
      />
      <text x="507" y="170" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-200">
        2-Layer Dedup &amp; Advisory Locks
      </text>
      <text x="507" y="184" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
        SHA-256 CV • HMAC Name • SignalR Hub
      </text>

      <rect
        x="408"
        y="202"
        width="199"
        height="40"
        rx="8"
        className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
      />
      <text x="507" y="220" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-200">
        12 Hosted Background Workers
      </text>
      <text x="507" y="234" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
        Outbox • Consent • Warranty • AI Dispatch
      </text>

      {/* Data & Services Column */}
      <rect
        x="670"
        y="24"
        width="190"
        height="58"
        rx="10"
        className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
        strokeWidth="1.5"
      />
      <text x="765" y="47" textAnchor="middle" className="fill-indigo-600 font-mono text-[10.5px] font-bold dark:fill-indigo-400">
        PRIMARY DATABASE
      </text>
      <text x="765" y="66" textAnchor="middle" className="fill-slate-800 text-[11.5px] font-semibold dark:fill-slate-200">
        PostgreSQL 16 (73 Entities)
      </text>

      <rect
        x="670"
        y="94"
        width="190"
        height="58"
        rx="10"
        className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
        strokeWidth="1.5"
      />
      <text x="765" y="117" textAnchor="middle" className="fill-amber-600 font-mono text-[10.5px] font-bold dark:fill-amber-400">
        AI MICROSERVICE
      </text>
      <text x="765" y="136" textAnchor="middle" className="fill-slate-800 text-[11.5px] font-semibold dark:fill-slate-200">
        FastAPI (ai-service-v2)
      </text>

      <rect
        x="670"
        y="164"
        width="190"
        height="58"
        rx="10"
        className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
        strokeWidth="1.5"
      />
      <text x="765" y="187" textAnchor="middle" className="fill-orange-600 font-mono text-[10.5px] font-bold dark:fill-orange-400">
        OBJECT STORAGE
      </text>
      <text x="765" y="206" textAnchor="middle" className="fill-slate-800 text-[11.5px] font-semibold dark:fill-slate-200">
        Cloudflare R2 (Presigned URLs)
      </text>

      <rect
        x="670"
        y="234"
        width="190"
        height="54"
        rx="10"
        className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
        strokeWidth="1.5"
      />
      <text x="765" y="256" textAnchor="middle" className="fill-emerald-600 font-mono text-[10.5px] font-bold dark:fill-emerald-400">
        PAYMENTS &amp; EMAIL
      </text>
      <text x="765" y="274" textAnchor="middle" className="fill-slate-800 text-[11.5px] font-semibold dark:fill-slate-200">
        VNPay IPN + Resend API
      </text>

      {/* Arrows */}
      <line x1="185" y1="150" x2="218" y2="150" className="stroke-sky-500" strokeWidth="1.6" markerEnd="url(#hr-arrow)" />
      <line x1="355" y1="150" x2="388" y2="150" className="stroke-sky-500" strokeWidth="1.6" markerEnd="url(#hr-arrow)" />
      <line x1="625" y1="75" x2="668" y2="53" className="stroke-sky-500" strokeWidth="1.5" markerEnd="url(#hr-arrow)" />
      <line x1="625" y1="123" x2="668" y2="123" className="stroke-sky-500" strokeWidth="1.5" markerEnd="url(#hr-arrow)" />
      <line x1="625" y1="180" x2="668" y2="193" className="stroke-sky-500" strokeWidth="1.5" markerEnd="url(#hr-arrow)" />
      <line x1="625" y1="230" x2="668" y2="258" className="stroke-sky-500" strokeWidth="1.5" markerEnd="url(#hr-arrow)" />
    </svg>
  );
}
