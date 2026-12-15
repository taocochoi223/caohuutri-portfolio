import { ProfileData } from '../types/portfolio';

/**
 * Centralized portfolio profile data for Cao Hữu Trí.
 * Edit contact links (linkedinUrl, cvUrl, liveUrl) at the top of this object when ready.
 */
export const profile: ProfileData = {
  brandMark: 'CHT.',
  fullName: 'Cao Hữu Trí',
  displayName: {
    en: 'Cao Huu Tri',
    vi: 'Cao Hữu Trí',
  },
  headlineRole: {
    en: 'Backend Developer (.NET 8 & PostgreSQL)',
    vi: 'Lập trình viên Backend (.NET 8 & PostgreSQL)',
  },
  availabilityBadge: {
    en: 'Open to Backend .NET Developer Roles',
    vi: 'Sẵn sàng cho vị trí Backend .NET Developer',
  },
  heroSummary: {
    en: 'Final-year Software Engineering student at FPT University, former FPT Software OJT Intern, and #1 contributor across two production-architected systems. I specialize in Backend engineering with .NET 8 Clean Architecture, CQRS, concurrency-safe PostgreSQL workflows, payment/cloud integrations, xUnit testing, and zero-downtime Docker CI/CD. I also have working familiarity with React & TypeScript to integrate APIs, debug real-time flows end-to-end, and support admin/portal UI delivery when needed.',
    vi: 'Sinh viên năm cuối ngành Kỹ thuật Phần mềm tại Đại học FPT, từng thực tập OJT tại FPT Software và là thành viên đóng góp nhiều nhất (#1 contributor) ở hai hệ thống thiết kế theo chuẩn production. Tôi chuyên sâu về Backend .NET 8 Clean Architecture, CQRS, xử lý đồng thời trên PostgreSQL, tích hợp thanh toán/cloud, kiểm thử xUnit và triển khai Docker CI/CD không gián đoạn. Bên cạnh đó, tôi có nền tảng làm việc với React & TypeScript ở mức tích hợp API, kiểm thử luồng realtime end-to-end và hỗ trợ dựng/chỉnh sửa giao diện quản trị khi team cần.',
  },
  location: {
    en: 'Ho Chi Minh City, Vietnam',
    vi: 'TP. Hồ Chí Minh, Việt Nam',
  },
  email: 'caohuutri.contact@gmail.com',
  phone: '0356702429',
  phoneDisplay: '0356 702 429',
  zaloUrl: 'https://zalo.me/0356702429',
  githubUrl: 'https://github.com/taocochoi223',
  githubHandle: '@taocochoi223',
  // Set your LinkedIn URL here when available (e.g. 'https://www.linkedin.com/in/caohuutri')
  linkedinUrl: '',
  // Place your CV file at public/cv.pdf and set cvUrl: '/cv.pdf' to show the Download CV button.
  cvUrl: '',
  avatarUrl: '/avatar.jpg',
  education: {
    school: {
      en: 'FPT University',
      vi: 'Đại học FPT',
    },
    degree: {
      en: 'B.S. in Software Engineering',
      vi: 'Kỹ sư Kỹ thuật Phần mềm (Software Engineering)',
    },
    studentId: 'SE184047',
    period: '2022 – 2026',
    highlights: {
      en: [
        'Top #1 code contributor in both EXE201 Startup (V-Closet) and SEP490 Capstone (HR Connect).',
        'Completed a 4-month enterprise OJT internship at FPT Software (.NET Track — HematologyLab).',
        'Core focus on distributed-safe Backend engineering, automated testing, and containerized deployments.',
      ],
      vi: [
        'Thành viên có số lượng commit cao nhất (#1 contributor) ở cả Dự án Khởi nghiệp EXE201 (V-Closet) và Đồ án Tốt nghiệp SEP490 (HR Connect).',
        'Hoàn thành kỳ thực tập doanh nghiệp OJT 4 tháng tại FPT Software (Chương trình .NET — HematologyLab).',
        'Tập trung chuyên sâu vào kiến trúc Backend an toàn đồng thời, kiểm thử tự động và vận hành container.',
      ],
    },
  },
  terminalSnapshot: {
    command: 'whoami --engineering-profile',
    focus: '.NET 8 Minimal/Web API • Clean Architecture • CQRS',
    architecture: 'PostgreSQL 16 • Advisory Locks • SignalR • R2 / S3',
    integrations: 'VNPay • PayOS • Firebase FCM • Resend • OAuth',
    verifiedScale: '620+ commits | 1,821 BE tests | Blue/Green CD',
    status: 'READY_FOR_BACKEND_TEAMS',
  },
  metrics: [
    {
      id: 'commits',
      value: '620+',
      label: {
        en: 'Non-Merge Commits',
        vi: 'Commits Code Thực',
      },
      detail: {
        en: '#1 contributor on main across HR Connect (520+) & V-Closet (95+)',
        vi: '#1 contributor trên nhánh main tại HR Connect (520+) & V-Closet (95+)',
      },
    },
    {
      id: 'tests',
      value: '1,821',
      label: {
        en: 'BE Unit & Integration Tests',
        vi: 'Unit & Integration Tests (BE)',
      },
      detail: {
        en: 'Backend xUnit coverage across domain, CQRS handlers, and repositories in HR Connect',
        vi: 'Kiểm thử Backend xUnit cho domain, CQRS handlers và repositories tại HR Connect',
      },
    },
    {
      id: 'domain',
      value: '73 / 12',
      label: {
        en: 'Entities & Background Workers',
        vi: 'Entities & Background Workers',
      },
      detail: {
        en: '45 Minimal API endpoint groups & 88 dynamic RBAC permissions',
        vi: '45 nhóm Minimal API endpoints & 88 quyền RBAC động',
      },
    },
    {
      id: 'deploy',
      value: 'Zero-Downtime',
      label: {
        en: 'Blue/Green CI/CD',
        vi: 'Triển khai Blue/Green CI/CD',
      },
      detail: {
        en: 'Docker Compose + Caddy upstream switch & auto-rollback',
        vi: 'Docker Compose + Caddy chuyển luồng & tự động rollback',
      },
    },
  ],
  projects: [
    {
      id: 'hr-connect',
      name: 'HR Connect',
      subtitle: {
        en: 'AI-Powered Recruitment & Affiliate Headhunting Platform (B2B2C)',
        vi: 'Nền tảng Tuyển dụng Đa mô hình & Mạng lưới Cộng tác viên Headhunt AI (B2B2C)',
      },
      badge: {
        en: 'Capstone Project — SEP490',
        vi: 'Đồ án Tốt nghiệp — SEP490',
      },
      period: '09/2026 – 12/2026',
      role: {
        en: 'Core Backend Developer, System Architect & DevOps',
        vi: 'Core Backend Developer, Kiến trúc Hệ thống & DevOps',
      },
      teamContext: {
        en: 'Team of 5 • FPT University',
        vi: 'Nhóm 5 thành viên • Đại học FPT',
      },
      contributionStat: {
        en: '520+ non-merge commits (#1 contributor)',
        vi: '520+ commits code thực (#1 contributor)',
      },
      repoUrl: 'https://github.com/hoangqui794/hr-connect',
      repoNote: {
        en: 'Team Capstone Repository',
        vi: 'Repository Đồ án nhóm',
      },
      summary: {
        en: 'End-to-end B2B2C recruitment platform supporting 5 user roles across 3 business models (Contingency Headhunt, CV Sourcing, and Direct Application) with AI CV-JD scoring, VNPay billing, 30-day warranty tracking, and independent placement reconciliation.',
        vi: 'Nền tảng tuyển dụng B2B2C khép kín phục vụ 5 vai trò người dùng qua 3 mô hình dịch vụ (Tuyển dụng trọn gói, Cung cấp CV đạt chuẩn, Ứng tuyển trực tiếp) tích hợp AI chấm điểm CV-JD, thanh toán VNPay, bảo hành 30 ngày và đối soát nhận việc độc lập.',
      },
      scaleBadges: [
        '73 Entities',
        '45 Endpoint Groups',
        '88 RBAC Permissions',
        '12 Background Workers',
        '1,821 BE Tests',
        'Blue/Green CD',
      ],
      techStack: [
        '.NET 8 Minimal API',
        'Clean Architecture',
        'CQRS (MediatR)',
        'FluentValidation',
        'PostgreSQL 16',
        'EF Core 8',
        'SignalR',
        'Cloudflare R2',
        'VNPay',
        'Resend',
        'SkiaSharp & PdfPig',
        'xUnit',
        'Docker',
        'Caddy',
        'GitHub Actions',
      ],
      diagramTitle: {
        en: 'Production Architecture & Blue/Green Topology',
        vi: 'Kiến trúc Production & Hạ tầng Blue/Green',
      },
      diagramCaption: {
        en: 'Verified architecture across HRConnect (.NET 8), HRConnect-FE (React 18), ai-service-v2 (FastAPI), and Caddy edge routing.',
        vi: 'Kiến trúc thực tế kết nối HRConnect (.NET 8), HRConnect-FE (React 18), ai-service-v2 (FastAPI) và Caddy Reverse Proxy.',
      },
      deepDives: [
        {
          id: 'arch-cqrs',
          label: {
            en: 'Architecture & CQRS',
            vi: 'Kiến trúc & CQRS',
          },
          summary: {
            en: 'Established the foundational 4-layer Clean Architecture and Vertical Slice CQRS structure for a high-complexity domain.',
            vi: 'Khởi tạo kiến trúc Clean Architecture 4 tầng kết hợp Vertical Slice CQRS làm nền tảng cho nghiệp vụ tuyển dụng phức tạp.',
          },
          highlights: {
            en: [
              'Bootstrapped HRConnect.Domain, Application, Infrastructure, and Presentation using .NET 8 Minimal APIs, MediatR 14.2, and FluentValidation.',
              'Modeled 73 PostgreSQL domain entities, 45 /api/v1/* endpoint groups, and a dynamic 88-permission RBAC matrix enforced via PermissionAuthorization.',
              'Centralized 43 runtime commercial parameters & AI weights in BusinessSettings backed by PostgreSQL without hardcoding rules in handlers.',
            ],
            vi: [
              'Thiết kế khung Clean Architecture 4 tầng (Domain, Application, Infrastructure, Presentation) với .NET 8 Minimal APIs, MediatR 14.2 và FluentValidation.',
              'Xây dựng 73 domain entities trên PostgreSQL, 45 nhóm endpoint /api/v1/* và ma trận phân quyền động 88 permissions qua PermissionAuthorization.',
              'Chuẩn hóa 43 tham số thương mại & trọng số AI động trong BusinessSettings lưu PostgreSQL, loại bỏ hardcode trong handler.',
            ],
          },
          techFocus: ['.NET 8 Minimal API', 'MediatR CQRS', 'FluentValidation', 'EF Core 8', 'Dynamic RBAC'],
        },
        {
          id: 'dedup-concurrency',
          label: {
            en: '2-Layer Dedup & Concurrency',
            vi: 'Chống trùng 2 lớp & Concurrency',
          },
          summary: {
            en: 'Prevented attribution conflicts, duplicate submissions, and double-click race conditions under concurrent affiliate traffic.',
            vi: 'Ngăn chặn xung đột ghi nhận nguồn Affiliate, nộp trùng hồ sơ và race condition khi nhiều thao tác diễn ra đồng thời.',
          },
          highlights: {
            en: [
              'Layer 1 (Synchronous): Normalized Email/Phone matching serialized with PostgreSQL pg_advisory_xact_lock to block duplicate submissions with 409 Conflict.',
              'Layer 2 (Cross-Profile): Combined binary CV SHA-256 fingerprinting and HMAC-SHA256 normalized name hashes to flag high-risk duplicate cases.',
              'Exposed Admin duplicate review & soft-merge APIs guarded by optimistic ConcurrencyToken and SELECT ... FOR UPDATE locks, and wired real-time SignalR sync events into the React/TypeScript admin comparison flow.',
            ],
            vi: [
              'Lớp 1 (Đồng bộ): Chuẩn hóa Email/SĐT và tuần tự hóa giao dịch bằng PostgreSQL pg_advisory_xact_lock, chặn trùng tức thời với mã 409 Conflict.',
              'Lớp 2 (Liên hồ sơ): Kết hợp dấu vân tay nhị phân PDF (SHA-256) và mã băm họ tên chuẩn hóa HMAC-SHA256 để phát hiện ca nghi trùng.',
              'Thiết kế API đối soát & hợp nhất hồ sơ trùng cho Admin với ConcurrencyToken và SELECT ... FOR UPDATE, đồng thời phối hợp tích hợp sự kiện SignalR realtime vào luồng giao diện so sánh hồ sơ trên React/TypeScript.',
            ],
          },
          techFocus: ['pg_advisory_xact_lock', 'SHA-256 & HMAC', 'FOR UPDATE', 'ConcurrencyToken', 'SignalR'],
        },
        {
          id: 'auth-storage',
          label: {
            en: 'Auth, Privacy & R2 Storage',
            vi: 'Auth, Bảo mật & Lưu trữ R2',
          },
          summary: {
            en: 'Secured multi-role authentication, PII-safe candidate consent flows, and durable Cloudflare R2 document storage.',
            vi: 'Đảm bảo bảo mật xác thực đa vai trò, quy trình Candidate Consent an toàn PII và lưu trữ CV trên Cloudflare R2.',
          },
          highlights: {
            en: [
              'Implemented 3-role registration with Email OTP (Resend), JWT + HttpOnly Refresh Token rotation, logout-all-devices, and proxy-aware Rate Limiting (CF-Connecting-IP).',
              'Built 48-hour Candidate Consent flow storing only SHA-256 token hashes in DB and passing tokens via URL fragments with Referrer-Policy: no-referrer.',
              'Integrated Cloudflare R2 (AWSSDK.S3) with short-lived Presigned URLs and transaction-safe file preservation when database deletes fail.',
            ],
            vi: [
              'Xây dựng 3 luồng đăng ký kèm Email OTP (Resend), JWT + HttpOnly Refresh Token Rotation, đăng xuất toàn thiết bị và Rate Limiting chuẩn proxy (CF-Connecting-IP).',
              'Thiết kế luồng Candidate Consent 48 giờ: chỉ lưu hash SHA-256 token trong DB và truyền token qua URL fragment kèm Referrer-Policy: no-referrer.',
              'Tích hợp Cloudflare R2 (AWSSDK.S3) cấp Presigned URL ngắn hạn và bảo toàn file an toàn khi giao dịch database rollback.',
            ],
          },
          techFocus: ['JWT + Refresh Rotation', 'Cloudflare R2', 'SHA-256 Consent', 'Resend API', 'Rate Limiter'],
        },
        {
          id: 'testing-cicd',
          label: {
            en: 'Testing & Blue/Green CI/CD',
            vi: 'Kiểm thử & Blue/Green CI/CD',
          },
          summary: {
            en: 'Automated quality gates across backend services with zero-downtime production rollouts.',
            vi: 'Tự động hóa kiểm định chất lượng Backend và triển khai production không gián đoạn với cơ chế tự rollback.',
          },
          highlights: {
            en: [
              'Contributed heavily to the 1,821 Backend xUnit unit and integration test suite, including live Cloudflare R2 and PostgreSQL connectivity checks.',
              'Configured GitHub Actions CI workflows running dotnet build, test coverage, and Trivy security scanning (High/Critical gates) before merges to dev and main.',
              'Provisioned the Linux Cloud Server and set up Blue/Green Zero-Downtime Deployment with Docker Compose, Caddy upstream switching, /health/live & /health/ready auto-rollback, and automated Docker disk auto-prune (>= 75%).',
            ],
            vi: [
              'Đóng góp lớn vào bộ 1,821 Backend xUnit unit & integration tests, bao gồm các bài kiểm thử kết nối thực tế tới Cloudflare R2 và PostgreSQL.',
              'Thiết lập GitHub Actions CI chạy dotnet build, kiểm thử, coverage và quét bảo mật Trivy (chặn lỗ hổng High/Critical) trước khi merge vào dev và main.',
              'Tự cấu hình Linux Cloud Server và triển khai Blue/Green Zero-Downtime bằng Docker Compose + Caddy chuyển luồng upstream, kiểm tra /health/live & /health/ready kèm tự rollback và auto-prune dung lượng Docker (>= 75%).',
            ],
          },
          techFocus: ['xUnit (1,821)', 'GitHub Actions', 'Docker Compose', 'Caddy Blue/Green', 'Healthcheck Rollback'],
        },
      ],
    },
    {
      id: 'v-closet',
      name: 'V-Closet',
      subtitle: {
        en: 'Smart Wardrobe Management & AI Fashion Assistant Platform',
        vi: 'Hệ thống Quản lý Tủ đồ Thông minh & Trợ lý Thời trang AI',
      },
      badge: {
        en: 'Startup Project — EXE201',
        vi: 'Dự án Khởi nghiệp — EXE201',
      },
      period: '05/2026 – 08/2026',
      role: {
        en: 'Lead Backend Developer',
        vi: 'Lead Backend Developer',
      },
      teamContext: {
        en: 'Cross-Platform Startup Team (API, Web, Mobile)',
        vi: 'Nhóm Khởi nghiệp Đa nền tảng (API, Web, Mobile)',
      },
      contributionStat: {
        en: '95+ non-merge commits (#1 contributor)',
        vi: '95+ commits code thực (#1 contributor)',
      },
      repoUrl: 'https://github.com/taocochoi223/V-ClosetProject',
      repoNote: {
        en: 'Personal GitHub Repository',
        vi: 'Repository trên GitHub cá nhân',
      },
      summary: {
        en: 'Cross-platform AI fashion & smart wardrobe backend built on ASP.NET Core 8 Clean Architecture (29 controllers, 167 REST endpoints, 35 entities, 3 SignalR hubs), serving both Mobile App (94 endpoints) and Admin Web Portal (73 endpoints) with PayOS billing, RBAC, multi-channel notifications, and Viettel VPS CI/CD.',
        vi: 'Hệ thống Backend thời trang AI & quản lý tủ đồ xây dựng trên ASP.NET Core 8 Clean Architecture (29 controllers, 167 REST endpoints, 35 entities, 3 SignalR hubs), phục vụ đồng thời Mobile App (94 endpoints) và Web Admin (73 endpoints) với thanh toán PayOS, phân quyền RBAC, thông báo đa kênh và CI/CD lên Viettel VPS.',
      },
      scaleBadges: [
        '29 Controllers',
        '167 REST Endpoints',
        '94 Mobile / 73 Admin APIs',
        '35 Entities',
        '3 SignalR Hubs',
        'Viettel VPS CI/CD',
      ],
      techStack: [
        'ASP.NET Core 8 Web API',
        'Clean Architecture',
        'PostgreSQL 16',
        'EF Core 8',
        'PayOS',
        'SignalR',
        'Firebase FCM',
        'Google OAuth',
        'AndroidPublisher API',
        'AWS S3',
        'Resend',
        'Docker Compose',
        'Nginx',
        'GitHub Actions',
      ],
      diagramTitle: {
        en: 'Backend Service & Integration Architecture',
        vi: 'Kiến trúc Backend & Tích hợp Đa kênh',
      },
      diagramCaption: {
        en: 'ASP.NET Core 8 Clean Architecture API serving Web & Mobile clients with PayOS billing, Firebase FCM, SignalR, and S3 storage.',
        vi: 'API ASP.NET Core 8 Clean Architecture phục vụ Web & Mobile với PayOS, Firebase FCM, SignalR và lưu trữ AWS S3.',
      },
      deepDives: [
        {
          id: 'arch-cicd',
          label: {
            en: 'Architecture, DB & CI/CD',
            vi: 'Kiến trúc, DB & CI/CD',
          },
          summary: {
            en: 'Bootstrapped the ASP.NET Core 8 Clean Architecture foundation, PostgreSQL v3.0 schema, and automated Viettel Cloud VPS deployment.',
            vi: 'Khởi tạo nền tảng ASP.NET Core 8 Clean Architecture, ánh xạ CSDL PostgreSQL v3.0 và tự động hóa triển khai lên Viettel Cloud VPS.',
          },
          highlights: {
            en: [
              'Bootstrapped 4-layer Clean Architecture (Domain, Application, Infrastructure, API) and mapped VClosetVersion30Context across 35 PostgreSQL v3.0 entities with Native Enums and optimized INT foreign keys.',
              'Provisioned the Viettel Cloud VPS and containerized the API + Nginx reverse proxy with a Blue/Green Zero-Downtime deploy script (deploy.sh) and GitHub Actions CI/CD.',
              'Built and optimized the public product web landing page (V-ClosetWeb) with Schema.org SoftwareApplication SEO, canonical redirects, and Google Analytics APK download tracking.',
            ],
            vi: [
              'Khởi tạo kiến trúc Clean Architecture 4 tầng (Domain, Application, Infrastructure, API) và cấu hình VClosetVersion30Context cho 35 entities PostgreSQL v3.0 với Native Enums.',
              'Tự thuê & cài đặt Viettel Cloud VPS, đóng gói Docker Compose + Nginx với script deploy Blue/Green Zero-Downtime (deploy.sh) và GitHub Actions CI/CD.',
              'Phát triển trang web giới thiệu sản phẩm (V-ClosetWeb) chuẩn SEO Schema.org SoftwareApplication, canonical redirect và theo dõi lượt tải APK qua Google Analytics.',
            ],
          },
          techFocus: ['Clean Architecture', 'PostgreSQL v3.0', 'Docker & Nginx', 'GitHub Actions', 'Viettel VPS'],
        },
        {
          id: 'mobile-apis',
          label: {
            en: 'Mobile APIs & Notifications',
            vi: 'Mobile APIs & Thông báo',
          },
          summary: {
            en: 'Powered core Mobile App authentication, user social features, and unified multi-channel notifications across 94 Mobile/User endpoints.',
            vi: 'Xây dựng các API cốt lõi cho Mobile App (xác thực, hồ sơ/tương tác người dùng) và hệ thống thông báo đa kênh trên 94 Mobile/User endpoints.',
          },
          highlights: {
            en: [
              'Built core Mobile App APIs: AuthController (11 endpoints: JWT, Google OAuth, OTP verification, Terms of Service tracking) and UsersController (11 endpoints: profiles, avatars, social following).',
              'Engineered unified NotificationService & NotificationsController (12 endpoints) combining SignalR real-time hubs, FirebaseAdmin (FCM) mobile push delivery, and Resend transactional/broadcast HTML emails.',
              'Supported user-targeted and role-targeted notification routing along with real-time wardrobe, outfit, and community workflows.',
            ],
            vi: [
              'Xây dựng các API Mobile cốt lõi: AuthController (11 endpoints: JWT, Google OAuth, xác thực OTP, lưu điều khoản) và UsersController (11 endpoints: hồ sơ, avatar, theo dõi bạn bè).',
              'Thiết kế NotificationService & NotificationsController (12 endpoints) hợp nhất SignalR Hub realtime, FirebaseAdmin FCM (push notification Mobile) và Resend (email giao dịch/broadcast).',
              'Hỗ trợ định tuyến thông báo theo người dùng hoặc nhóm vai trò, đồng bộ với các luồng tủ đồ, phối đồ và cộng đồng.',
            ],
          },
          techFocus: ['AuthController (11)', 'UsersController (11)', 'SignalR', 'FirebaseAdmin FCM', 'Resend Email'],
        },
        {
          id: 'admin-web-apis',
          label: {
            en: 'Admin Web APIs & RBAC',
            vi: 'Admin Web APIs & Phân quyền',
          },
          summary: {
            en: 'Delivered permission-based RBAC, user moderation, revenue analytics, and Google Play review monitoring for the 73-endpoint Admin Web console.',
            vi: 'Phát triển hệ thống phân quyền RBAC, quản trị người dùng, báo cáo doanh thu và đồng bộ đánh giá app cho hệ thống 73 Admin Web endpoints.',
          },
          highlights: {
            en: [
              'Engineered core Admin Web Portal APIs (part of 15 Admin controllers / 73 Admin endpoints), including permission-based authorization via AdminPermissionsController (6 endpoints) and AdminPermissionService.',
              'Built AdminUsersController (9 endpoints) & AdminUserService for user administration, account banning/unbanning, deactivation, and moderation workflows.',
              'Developed AdminDashboardController (7 endpoints) & AdminDashboardService (revenue charts, role metrics, system alerts) plus GooglePlayReviewService pulling live reviews via Google Play AndroidPublisher v3 API.',
              'Integrated these Admin APIs directly into the V-Closet Admin Web Portal (token-refresh auth service, SignalR real-time admin notifications, user/permission & subscription/finance management).',
            ],
            vi: [
              'Phát triển các API trọng yếu cho Web Admin (thuộc 15 Admin controllers / 73 Admin endpoints), bao gồm phân quyền theo permission qua AdminPermissionsController (6 endpoints) & AdminPermissionService.',
              'Xây dựng AdminUsersController (9 endpoints) & AdminUserService xử lý quản trị tài khoản, khóa/mở khóa, vô hiệu hóa và kiểm duyệt.',
              'Phát triển AdminDashboardController (7 endpoints) & AdminDashboardService (biểu đồ doanh thu, thống kê vai trò, cảnh báo hệ thống) và GooglePlayReviewService kéo đánh giá từ Google Play AndroidPublisher v3 API.',
              'Trực tiếp tích hợp các API quản trị này vào V-Closet Admin Web Portal (dịch vụ API tự refresh token, thông báo SignalR realtime, quản lý người dùng/quyền hạn & gói cước/tài chính).',
            ],
          },
          techFocus: ['RBAC Permissions (6)', 'AdminUsers (9)', 'AdminDashboard (7)', 'Google Play API', 'Web Admin'],
        },
        {
          id: 'payments-subs',
          label: {
            en: 'Payments & Subscriptions',
            vi: 'Thanh toán & Gói Premium',
          },
          summary: {
            en: 'Designed dual payment pipelines (automated PayOS + manual bank transfer) supporting subscription monetization and promo campaigns.',
            vi: 'Thiết kế song song 2 luồng thanh toán (PayOS tự động & chuyển khoản duyệt tay) cho mô hình gói Premium và mã giảm giá.',
          },
          highlights: {
            en: [
              'Integrated PayOS Payment Gateway with automated checkout creation and webhook verification for real-time Premium subscription activation.',
              'Built ManualPaymentService & ManualPaymentController (5 endpoints) for bank transfer submissions with admin alerts and approval/rejection workflows.',
              'Implemented SubscriptionsController (5 endpoints), AdminSubscriptionsController / AdminPremiumSubscriptionsController (9 endpoints), and CouponService / AdminCouponsController (5 endpoints) for full plan & promo lifecycle management.',
            ],
            vi: [
              'Tích hợp cổng thanh toán PayOS kèm xử lý Webhook xác thực giao dịch và kích hoạt gói Premium tự động.',
              'Xây dựng ManualPaymentService & ManualPaymentController (5 endpoints) cho phép gửi minh chứng chuyển khoản và Admin duyệt/từ chối kèm thông báo.',
              'Triển khai SubscriptionsController (5 endpoints), AdminSubscriptionsController / AdminPremiumSubscriptionsController (9 endpoints) và CouponService / AdminCouponsController (5 endpoints) quản lý trọn vòng đời gói cước & mã giảm giá.',
            ],
          },
          techFocus: ['PayOS SDK & Webhook', 'Manual Bank Transfer', 'Subscriptions & Plans', 'Coupon Engine'],
        },
      ],
    },
  ],
  skills: [
    {
      id: 'backend',
      title: {
        en: 'Backend & Architecture',
        vi: 'Backend & Kiến trúc Hệ thống',
      },
      description: {
        en: 'Designing maintainable, testable .NET APIs separated cleanly from infrastructure concerns.',
        vi: 'Thiết kế API .NET dễ bảo trì, dễ test, tách biệt rõ ràng giữa nghiệp vụ và hạ tầng.',
      },
      coreItems: ['.NET 8 Minimal API', 'ASP.NET Core Web API', 'Clean Architecture', 'CQRS (MediatR)', 'C#'],
      supportingItems: ['FluentValidation', 'SignalR', 'Hosted Background Workers', 'Dynamic RBAC', 'RESTful Design'],
    },
    {
      id: 'database',
      title: {
        en: 'Database & Concurrency',
        vi: 'Cơ sở dữ liệu & Xử lý Đồng thời',
      },
      description: {
        en: 'Protecting financial and identity state transitions against race conditions.',
        vi: 'Bảo vệ tính toàn vẹn dữ liệu tài chính và định danh trước các lỗi tranh chấp đồng thời.',
      },
      coreItems: ['PostgreSQL 16', 'Entity Framework Core 8', 'Npgsql'],
      supportingItems: [
        'pg_advisory_xact_lock',
        'Row Locks (FOR UPDATE)',
        'Optimistic ConcurrencyToken',
        'PostgreSQL Native Enums',
        'Migrations & Seeding',
      ],
    },
    {
      id: 'integrations',
      title: {
        en: 'API Integrations & Realtime',
        vi: 'Tích hợp API & Realtime',
      },
      description: {
        en: 'Connecting payment gateways, cloud object storage, push channels, and document pipelines reliably.',
        vi: 'Tích hợp cổng thanh toán, lưu trữ đám mây, kênh thông báo thời gian thực và xử lý tài liệu an toàn.',
      },
      coreItems: ['SignalR', 'VNPay & PayOS Webhooks', 'Cloudflare R2 / AWS S3', 'Resend Email'],
      supportingItems: [
        'Firebase Admin (FCM)',
        'Google OAuth',
        'AndroidPublisher v3',
        'JWT & Refresh Rotation',
        'SkiaSharp / PdfPig',
        'AI Microservice Integration (X-Service-Token)',
      ],
    },
    {
      id: 'devops-cloud',
      title: {
        en: 'Cloud Server & DevOps',
        vi: 'Cloud Server & DevOps',
      },
      description: {
        en: 'Self-provisioning Linux Cloud VPS servers and shipping containerized .NET backends with reverse proxies, security scans, and zero-downtime rollouts.',
        vi: 'Tự cài đặt & vận hành Linux Cloud VPS, triển khai backend .NET bằng container với reverse proxy, quét bảo mật và phát hành không gián đoạn.',
      },
      coreItems: ['Linux Cloud VPS', 'Docker & Compose', 'GitHub Actions CI/CD', 'Caddy & Nginx'],
      supportingItems: [
        'Blue/Green Zero-Downtime',
        'Cloudflare (DNS, TLS, R2, Workers)',
        'Healthcheck Auto-Rollback',
        'Docker Disk Auto-Prune',
        'Trivy Security Scan',
        'Proxy-Aware Rate Limiting',
      ],
    },
    {
      id: 'testing',
      title: {
        en: 'Testing & Cross-Functional Delivery',
        vi: 'Kiểm thử & Phối hợp End-to-End',
      },
      description: {
        en: 'Treating automated tests, architecture docs, and practical frontend API integration as part of reliable backend delivery.',
        vi: 'Đề cao kiểm thử tự động, tài liệu kiến trúc và khả năng phối hợp tích hợp API phía Frontend để bàn giao tính năng trọn vẹn.',
      },
      coreItems: ['xUnit Unit & Integration Tests', 'Git-Flow', 'Clean Code'],
      supportingItems: [
        'PR Quality Gates',
        'Architecture & ERD Docs',
        'Audit Trail Logging',
        'AI-Assisted Engineering (Testing & Review)',
        'React / TypeScript (API Integration)',
        'TanStack Query & SignalR Client (Working Knowledge)',
      ],
    },
  ],
  milestones: [
    {
      id: 'sep490',
      period: '09/2026 – 12/2026',
      title: {
        en: 'HR Connect — Capstone Project (SEP490)',
        vi: 'HR Connect — Đồ án Tốt nghiệp (SEP490)',
      },
      organization: {
        en: 'FPT University • 5-Member Engineering Team',
        vi: 'Đại học FPT • Nhóm 5 thành viên',
      },
      description: {
        en: 'Led Backend Clean Architecture & CQRS setup, Auth/RBAC, Cloudflare R2 storage, 2-layer candidate deduplication with PostgreSQL advisory locks, SignalR sync, xUnit testing, and Blue/Green CI/CD (520+ non-merge commits).',
        vi: 'Chủ trì thiết kế Backend Clean Architecture & CQRS, Auth/RBAC, lưu trữ Cloudflare R2, chống trùng hồ sơ 2 lớp với advisory lock PostgreSQL, đồng bộ SignalR, kiểm thử xUnit và triển khai Blue/Green CI/CD (520+ commits code thực).',
      },
      tags: ['.NET 8', 'CQRS', 'PostgreSQL', 'xUnit', 'Blue/Green CD'],
    },
    {
      id: 'exe201',
      period: '05/2026 – 08/2026',
      title: {
        en: 'V-Closet — Startup Project (EXE201)',
        vi: 'V-Closet — Dự án Khởi nghiệp (EXE201)',
      },
      organization: {
        en: 'FPT University • Startup Product Team',
        vi: 'Đại học FPT • Nhóm Khởi nghiệp',
      },
      description: {
        en: 'Acted as Lead Backend Developer (#1 contributor with 95+ non-merge commits) for a 29-controller / 167-endpoint platform serving Mobile App & Admin Web. Built Clean Architecture + PostgreSQL v3.0 setup, Viettel VPS CI/CD, PayOS/manual billing, RBAC & Admin Dashboard, and SignalR/FCM/Resend notifications.',
        vi: 'Đảm nhiệm Lead Backend Developer (#1 contributor với 95+ commits code thực) cho hệ thống 29 controllers / 167 REST endpoints phục vụ Mobile App & Web Admin. Thiết kế Clean Architecture + PostgreSQL v3.0, Viettel VPS CI/CD, thanh toán PayOS/chuyển khoản, RBAC & Admin Dashboard và thông báo SignalR/FCM/Resend.',
      },
      tags: ['ASP.NET Core 8', 'PayOS', 'SignalR', 'Firebase FCM', 'Google OAuth'],
    },
    {
      id: 'fsoft-ojt',
      period: '09/2025 – 12/2025',
      title: {
        en: 'Software Developer Intern (OJT — .NET Track)',
        vi: 'Thực tập sinh Phát triển Phần mềm (OJT — Chương trình .NET)',
      },
      organization: {
        en: 'FPT Software (HCM) • HematologyLab Project Team',
        vi: 'FPT Software (TP.HCM) • Nhóm dự án HematologyLab',
      },
      description: {
        en: 'Completed a 4-month enterprise OJT internship in the .NET track on the HematologyLab microservices platform (48 commits). Integrated Authentication & IAM APIs (JWT token attachment, email confirmation, role synchronization, RBAC Permission Dashboard) and built Admin Patient/Staff CRUD & role-assignment flows in React 18 + TypeScript + Axios.',
        vi: 'Hoàn thành kỳ thực tập doanh nghiệp 4 tháng thuộc chương trình .NET trên nền tảng microservices HematologyLab (48 commits). Trực tiếp tích hợp API Authentication & IAM (gắn JWT token, xác nhận email, đồng bộ vai trò, Permission Dashboard) và xây dựng các luồng quản trị Bệnh nhân/Nhân sự (AdminPatientService, AdminStaffService) bằng React 18 + TypeScript + Axios.',
      },
      tags: ['FPT Software OJT', 'React 18 & TypeScript', 'IAM & RBAC Integration', 'Axios & TanStack Query', 'GitLab CI/Flow'],
    },
    {
      id: 'fpt-edu',
      period: '2022 – 2026',
      title: {
        en: 'B.S. in Software Engineering (SE184047)',
        vi: 'Kỹ sư Kỹ thuật Phần mềm (SE184047)',
      },
      organization: {
        en: 'FPT University',
        vi: 'Đại học FPT',
      },
      description: {
        en: 'Completed core software engineering curriculum covering OOP, Data Structures & Algorithms, Database Systems, Web Architecture, Software Testing, and real-world team capstone delivery.',
        vi: 'Hoàn thành chương trình Kỹ thuật Phần mềm: OOP, Cấu trúc dữ liệu & Giải thuật, Hệ quản trị CSDL, Kiến trúc Web, Kiểm thử phần mềm và triển khai dự án nhóm thực tế.',
      },
      tags: ['Software Engineering', 'Clean Code', 'Databases', 'Team Delivery'],
    },
  ],
  certifications: [
    {
      id: 'sdlc-umn',
      title: 'Software Development Lifecycle Specialization',
      issuer: 'University of Minnesota',
      date: '01/2025',
      focus: {
        en: 'Agile, Lean & Engineering Practices for Quality Software',
        vi: 'Agile, Lean & Thực hành Kỹ thuật Đảm bảo Chất lượng Phần mềm',
      },
      verifyUrl: 'https://www.coursera.org/account/accomplishments/specialization/UTKVBTU0NE6S',
    },
    {
      id: 'pm-uci',
      title: 'Project Management Principles and Practices Specialization',
      issuer: 'University of California, Irvine',
      date: '01/2026',
      focus: {
        en: 'Project Planning, Scheduling & Risk Management',
        vi: 'Lập kế hoạch, Quản lý Tiến độ & Rủi ro Dự án',
      },
      verifyUrl: 'https://www.coursera.org/account/accomplishments/specialization/2G33Q4YLW8F2',
    },
    {
      id: 'ceet-certnexus',
      title: 'Certified Ethical Emerging Technologist',
      issuer: 'CertNexus',
      date: '05/2026',
      focus: {
        en: 'Professional Certificate • Data-Driven & AI Risk Governance',
        vi: 'Professional Certificate • Quản trị Rủi ro Dữ liệu & AI',
      },
      verifyUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/FTRD32YJA6TC',
    },
  ],
};
