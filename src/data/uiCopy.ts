import { Language } from '../types/portfolio';

export const uiCopy: Record<
  Language,
  {
    skipToContent: string;
    nav: {
      projects: string;
      skills: string;
      journey: string;
      contact: string;
      switchToLang: string;
      switchThemeDark: string;
      switchThemeLight: string;
      openMenu: string;
      closeMenu: string;
    };
    hero: {
      primaryCta: string;
      secondaryCta: string;
      githubCta: string;
      downloadCv: string;
      metricsEyebrow: string;
    };
    projects: {
      eyebrow: string;
      title: string;
      subtitle: string;
      roleLabel: string;
      stackLabel: string;
      deepDiveLabel: string;
      showDiagram: string;
      hideDiagram: string;
      viewRepo: string;
      viewLive: string;
    };
    skills: {
      eyebrow: string;
      title: string;
      subtitle: string;
      coreLabel: string;
      alsoUsedLabel: string;
    };
    journey: {
      eyebrow: string;
      title: string;
      subtitle: string;
      educationTitle: string;
      studentIdLabel: string;
      milestonesTitle: string;
      certificationsTitle: string;
      verifyLabel: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      emailLabel: string;
      copyEmail: string;
      copiedEmail: string;
      sendEmail: string;
      phoneZaloLabel: string;
      openZalo: string;
      githubLabel: string;
      linkedinLabel: string;
      locationLabel: string;
      availabilityLabel: string;
    };
    footer: {
      builtWith: string;
      rights: string;
      backToTop: string;
    };
  }
> = {
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      projects: 'Case Studies',
      skills: 'Tech Stack',
      journey: 'Experience & Education',
      contact: 'Contact',
      switchToLang: 'Switch language to Vietnamese',
      switchThemeDark: 'Switch to dark theme',
      switchThemeLight: 'Switch to light theme',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      primaryCta: 'Explore Case Studies',
      secondaryCta: 'Contact Me',
      githubCta: 'GitHub',
      downloadCv: 'Download CV',
      metricsEyebrow: 'Verified Engineering Track Record',
    },
    projects: {
      eyebrow: 'FEATURED ENGINEERING CASE STUDIES',
      title: 'Production-Architected Systems',
      subtitle:
        'Deep dives into real systems where I led backend architecture, concurrency safety, third-party integrations, and Cloud VPS deployment.',
      roleLabel: 'Role & Contribution',
      stackLabel: 'Verified Tech Stack',
      deepDiveLabel: 'Engineering Deep-Dives',
      showDiagram: 'Show Architecture Diagram',
      hideDiagram: 'Hide Architecture Diagram',
      viewRepo: 'View Repository',
      viewLive: 'Live Demo',
    },
    skills: {
      eyebrow: 'TECHNICAL CAPABILITIES',
      title: 'Engineering Stack & Practices',
      subtitle:
        'Grouped by responsibility across API design, database concurrency, third-party integrations, Cloud VPS deployment, and automated testing.',
      coreLabel: 'Core',
      alsoUsedLabel: 'Production Patterns & Tools',
    },
    journey: {
      eyebrow: 'BACKGROUND',
      title: 'Experience, Education & Certifications',
      subtitle:
        'Software Engineering foundation at FPT University, enterprise OJT internship at FPT Software, and production-architected team projects (2025–2026).',
      educationTitle: 'Education',
      studentIdLabel: 'Student ID',
      milestonesTitle: 'Experience & Delivery Timeline',
      certificationsTitle: 'Selected Certifications',
      verifyLabel: 'Verify',
    },
    contact: {
      eyebrow: 'GET IN TOUCH',
      title: 'Let’s Build Reliable Software Together',
      subtitle:
        'Currently looking for Backend (.NET / C#) Developer opportunities where clean architecture, data integrity, and ownership matter.',
      emailLabel: 'Direct Email',
      copyEmail: 'Copy Email',
      copiedEmail: 'Copied!',
      sendEmail: 'Send Email',
      phoneZaloLabel: 'Phone / Zalo',
      openZalo: 'Chat on Zalo',
      githubLabel: 'GitHub Profile',
      linkedinLabel: 'LinkedIn',
      locationLabel: 'Location',
      availabilityLabel: 'Availability',
    },
    footer: {
      builtWith: 'Built with React 18, TypeScript, Tailwind CSS & Vitest.',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
    },
  },
  vi: {
    skipToContent: 'Đi tới nội dung chính',
    nav: {
      projects: 'Dự án Tiêu biểu',
      skills: 'Công nghệ',
      journey: 'Kinh nghiệm & Học vấn',
      contact: 'Liên hệ',
      switchToLang: 'Chuyển sang tiếng Anh',
      switchThemeDark: 'Chuyển sang giao diện tối',
      switchThemeLight: 'Chuyển sang giao diện sáng',
      openMenu: 'Mở menu điều hướng',
      closeMenu: 'Đóng menu điều hướng',
    },
    hero: {
      primaryCta: 'Xem Case Studies',
      secondaryCta: 'Liên hệ ngay',
      githubCta: 'GitHub',
      downloadCv: 'Tải CV (PDF)',
      metricsEyebrow: 'Số liệu Đóng góp Thực tế',
    },
    projects: {
      eyebrow: 'DỰ ÁN KỸ THUẬT TIÊU BIỂU',
      title: 'Các Hệ thống Thiết kế Chuẩn Production',
      subtitle:
        'Phân tích chi tiết các hệ thống thực tế nơi tôi trực tiếp phụ trách kiến trúc Backend, an toàn đồng thời, tích hợp dịch vụ ngoài và triển khai Cloud VPS.',
      roleLabel: 'Vai trò & Đóng góp',
      stackLabel: 'Công nghệ sử dụng',
      deepDiveLabel: 'Phân tích Kỹ thuật Chuyên sâu',
      showDiagram: 'Hiện Sơ đồ Kiến trúc',
      hideDiagram: 'Ẩn Sơ đồ Kiến trúc',
      viewRepo: 'Xem Repository',
      viewLive: 'Bản Demo',
    },
    skills: {
      eyebrow: 'NĂNG LỰC KỸ THUẬT',
      title: 'Công nghệ & Quy trình Phát triển',
      subtitle:
        'Phân loại theo từng lớp trách nhiệm: thiết kế API, xử lý đồng thời CSDL, tích hợp dịch vụ ngoài, triển khai Cloud VPS và kiểm thử tự động.',
      coreLabel: 'Trọng tâm',
      alsoUsedLabel: 'Mẫu thiết kế & Công cụ thực chiến',
    },
    journey: {
      eyebrow: 'NỀN TẢNG',
      title: 'Kinh nghiệm, Học vấn & Chứng chỉ',
      subtitle:
        'Nền tảng Kỹ thuật Phần mềm tại Đại học FPT, thực tập doanh nghiệp tại FPT Software và các dự án nhóm chuẩn production (2025–2026).',
      educationTitle: 'Học vấn',
      studentIdLabel: 'Mã sinh viên',
      milestonesTitle: 'Kinh nghiệm & Cột mốc Dự án',
      certificationsTitle: 'Chứng chỉ Chọn lọc',
      verifyLabel: 'Xác thực',
    },
    contact: {
      eyebrow: 'KẾT NỐI',
      title: 'Sẵn sàng Đồng hành cùng Đội ngũ Phát triển',
      subtitle:
        'Đang tìm kiếm cơ hội ở vị trí Backend (.NET / C#) Developer tại các đội ngũ đề cao Clean Architecture, toàn vẹn dữ liệu và kiểm thử.',
      emailLabel: 'Email trực tiếp',
      copyEmail: 'Sao chép Email',
      copiedEmail: 'Đã sao chép!',
      sendEmail: 'Gửi Email',
      phoneZaloLabel: 'Điện thoại / Zalo',
      openZalo: 'Nhắn Zalo',
      githubLabel: 'Trang GitHub',
      linkedinLabel: 'LinkedIn',
      locationLabel: 'Khu vực',
      availabilityLabel: 'Trạng thái',
    },
    footer: {
      builtWith: 'Xây dựng với React 18, TypeScript, Tailwind CSS & Vitest.',
      rights: 'Bảo lưu mọi quyền.',
      backToTop: 'Lên đầu trang',
    },
  },
};
