export function VClosetDiagram() {
  return (
    <svg
      viewBox="0 0 880 280"
      className="h-auto w-full rounded-xl border border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-950"
      role="img"
      aria-label="V-Closet backend service and integration architecture diagram"
    >
      <defs>
        <marker
          id="vc-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" className="fill-indigo-500" />
        </marker>
      </defs>

      {/* Clients */}
      <rect
        x="20"
        y="48"
        width="165"
        height="78"
        rx="12"
        className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
        strokeWidth="1.5"
      />
      <text x="102" y="76" textAnchor="middle" className="fill-indigo-600 font-mono text-[10.5px] font-bold dark:fill-indigo-400">
        WEB CLIENT
      </text>
      <text x="102" y="96" textAnchor="middle" className="fill-slate-900 text-[12.5px] font-semibold dark:fill-slate-100">
        V-Closet Admin &amp; Web
      </text>
      <text x="102" y="113" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
        Admin Portal • Landing SEO
      </text>

      <rect
        x="20"
        y="152"
        width="165"
        height="78"
        rx="12"
        className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
        strokeWidth="1.5"
      />
      <text x="102" y="180" textAnchor="middle" className="fill-indigo-600 font-mono text-[10.5px] font-bold dark:fill-indigo-400">
        MOBILE APP
      </text>
      <text x="102" y="200" textAnchor="middle" className="fill-slate-900 text-[12.5px] font-semibold dark:fill-slate-100">
        V-Closet Mobile
      </text>
      <text x="102" y="217" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
        Google OAuth • FCM Push
      </text>

      {/* Nginx */}
      <rect
        x="220"
        y="94"
        width="120"
        height="90"
        rx="12"
        className="fill-slate-100 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
        strokeWidth="1.5"
      />
      <text x="280" y="126" textAnchor="middle" className="fill-slate-600 font-mono text-[10.5px] font-bold dark:fill-slate-400">
        GATEWAY
      </text>
      <text x="280" y="146" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold dark:fill-white">
        Nginx
      </text>
      <text x="280" y="164" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
        Docker Compose
      </text>

      {/* Clean Architecture API */}
      <rect
        x="376"
        y="34"
        width="245"
        height="212"
        rx="14"
        className="fill-indigo-50 stroke-indigo-400 dark:fill-indigo-950/35 dark:stroke-indigo-600"
        strokeWidth="1.75"
      />
      <text x="498" y="60" textAnchor="middle" className="fill-indigo-700 font-mono text-[11px] font-bold dark:fill-indigo-300">
        ASP.NET CORE 8 WEB API
      </text>
      <text x="498" y="79" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold dark:fill-white">
        VCloset Clean Architecture
      </text>

      <rect
        x="394"
        y="92"
        width="209"
        height="40"
        rx="8"
        className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
      />
      <text x="498" y="110" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-200">
        PayOS + Manual Bank Transfer
      </text>
      <text x="498" y="124" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
        Subscriptions • Coupons • Webhooks
      </text>

      <rect
        x="394"
        y="142"
        width="209"
        height="40"
        rx="8"
        className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
      />
      <text x="498" y="160" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-200">
        Unified NotificationService
      </text>
      <text x="498" y="174" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
        SignalR + Firebase FCM + Resend
      </text>

      <rect
        x="394"
        y="192"
        width="209"
        height="40"
        rx="8"
        className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
      />
      <text x="498" y="210" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-200">
        Auth, Moderation &amp; Analytics
      </text>
      <text x="498" y="224" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
        JWT • Google OAuth • Dashboard
      </text>

      {/* External Integrations */}
      <rect
        x="662"
        y="24"
        width="198"
        height="54"
        rx="10"
        className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
        strokeWidth="1.5"
      />
      <text x="761" y="46" textAnchor="middle" className="fill-sky-600 font-mono text-[10.5px] font-bold dark:fill-sky-400">
        DATABASE &amp; STORAGE
      </text>
      <text x="761" y="64" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-200">
        PostgreSQL 16 (Enums) + AWS S3
      </text>

      <rect
        x="662"
        y="88"
        width="198"
        height="54"
        rx="10"
        className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
        strokeWidth="1.5"
      />
      <text x="761" y="110" textAnchor="middle" className="fill-emerald-600 font-mono text-[10.5px] font-bold dark:fill-emerald-400">
        PAYMENT GATEWAY
      </text>
      <text x="761" y="128" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-200">
        PayOS Checkout &amp; Webhook
      </text>

      <rect
        x="662"
        y="152"
        width="198"
        height="54"
        rx="10"
        className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
        strokeWidth="1.5"
      />
      <text x="761" y="174" textAnchor="middle" className="fill-amber-600 font-mono text-[10.5px] font-bold dark:fill-amber-400">
        MESSAGING CHANNELS
      </text>
      <text x="761" y="192" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-200">
        Firebase FCM + Resend Email
      </text>

      <rect
        x="662"
        y="216"
        width="198"
        height="48"
        rx="10"
        className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
        strokeWidth="1.5"
      />
      <text x="761" y="236" textAnchor="middle" className="fill-purple-600 font-mono text-[10.5px] font-bold dark:fill-purple-400">
        GOOGLE APIS
      </text>
      <text x="761" y="253" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-200">
        OAuth + AndroidPublisher v3
      </text>

      {/* Arrows */}
      <line x1="185" y1="90" x2="218" y2="124" className="stroke-indigo-500" strokeWidth="1.5" markerEnd="url(#vc-arrow)" />
      <line x1="185" y1="190" x2="218" y2="154" className="stroke-indigo-500" strokeWidth="1.5" markerEnd="url(#vc-arrow)" />
      <line x1="340" y1="139" x2="374" y2="139" className="stroke-indigo-500" strokeWidth="1.6" markerEnd="url(#vc-arrow)" />
      <line x1="621" y1="70" x2="660" y2="51" className="stroke-indigo-500" strokeWidth="1.5" markerEnd="url(#vc-arrow)" />
      <line x1="621" y1="115" x2="660" y2="115" className="stroke-indigo-500" strokeWidth="1.5" markerEnd="url(#vc-arrow)" />
      <line x1="621" y1="165" x2="660" y2="179" className="stroke-indigo-500" strokeWidth="1.5" markerEnd="url(#vc-arrow)" />
      <line x1="621" y1="215" x2="660" y2="238" className="stroke-indigo-500" strokeWidth="1.5" markerEnd="url(#vc-arrow)" />
    </svg>
  );
}
