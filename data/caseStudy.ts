export const defaultCaseStudy = {
    vi: {
      title: "Dự Án IOffice - Phân Hệ HR",
      feature: "Tính năng Quản lý hồ sơ nhân viên",
      role: "Business Analyst chính (Lead BA)",
      duration: "2025 - 2026",
      team: "6 thành viên",
      tech: ".NET Core, Next.js, PostgreSQL, EF Core, Docker, RESTful API",
      overview: "Dự án tập trung vào số hóa và quản lý tập trung toàn bộ hồ sơ nhân viên của doanh nghiệp. Giải pháp giúp chuẩn hóa cấu trúc dữ liệu, giải quyết triệt để vấn đề trùng lặp thông tin và lưu vết lịch sử làm việc qua nhiều thời kỳ.",
      contextTitle: "1. Bối cảnh & Vấn đề",
      contextDesc: "Trước khi triển khai, thông tin nhân sự phân tán ở nhiều file Excel và phần mềm rời rạc, dẫn đến dữ liệu không đồng nhất, trùng lặp và không lưu giữ được lịch sử làm việc của nhân viên cũ khi họ quay trở lại công ty.",
      solutionTitle: "2. Giải pháp nghiệp vụ",
      solutionDesc: "Thiết kế lõi dữ liệu quản lý thông tin tập trung, tự động hóa quy trình nhập liệu/import file, kiểm tra trùng lặp thông minh qua số CCCD/Hộ chiếu, và phân quyền dữ liệu chặt chẽ cho từng đối tượng (HR, Nhân viên, BOD, IT).",
      resultsTitle: "3. Kết quả đạt được",
      resultsBullets: [
        "100% hồ sơ nhân viên được lưu trữ tập trung và loại bỏ hoàn toàn trùng lặp thông tin.",
        "Rút ngắn 60% thời gian tạo mới hồ sơ nhờ cơ chế tự động điền và kế thừa thông tin cũ.",
        "Lưu vết chi tiết lịch sử thay đổi (Audit Log) phục vụ hậu kiểm và quản trị tri thức.",
        "Quy trình tự phục vụ (Self-service) cho phép nhân viên tự cập nhật thông tin cá nhân dễ dàng."
      ],
      bullets: {
        srs: [
          "Bối cảnh: Dữ liệu phân tán ở nhiều file, trùng lặp thông tin, khó kiểm soát lịch sử.",
          "Stakeholders chính: HR (Đối soát, nhập liệu), Nhân viên (Xem, tự cập nhật), BOD (Dashboard, báo cáo), IT (Vận hành, phân quyền).",
          "Giải pháp: Mô hình hồ sơ dùng chung, sinh mã nhân viên tự động, kế thừa lịch sử khi nhân viên cũ quay lại.",
          "Yêu cầu cốt lõi: Không trùng lặp CCCD/Hộ chiếu, logic kiểm tra và validation dữ liệu chặt chẽ."
        ],
        swimlane: [
          "Quy trình gồm 3 làn chính: Bộ phận Nhân sự (HR), Hệ thống tự động, và Nhân viên.",
          "HR: Tạo/Import danh sách nhân sự mới và nhập thông tin bổ sung.",
          "Hệ thống: Kiểm tra tính hợp lệ và tự động cập nhật trạng thái hồ sơ sang 'Đã kích hoạt' nếu hợp lệ.",
          "Nhân viên: Chủ động truy cập xem hồ sơ cá nhân và tự chỉnh sửa thông tin khi có thay đổi."
        ],
        dfd: [
          "Tác nhân: HR (Nhập/Đối soát), Nhân viên (Tự cập nhật), BOD (Xem báo cáo/Dashboard).",
          "Bộ nhớ chính: Kho lưu trữ 'Hồ sơ nhân sự' tập trung.",
          "5 Quy trình nghiệp vụ cốt lõi: (1) Tạo hồ sơ, (2) Kiểm tra thông tin, (3) Import file hàng loạt, (4) Cập nhật thông tin, (5) Xem/Xuất báo cáo."
        ],
        erd: [
          "Bảng trung tâm: PERSON lưu giữ thông tin định danh gốc (Họ tên, Ngày sinh, CCCD, MST).",
          "Quan hệ 1-N: Person liên kết với các bảng nghiệp vụ Address, Identity Document, Bank Account, Work Experience.",
          "Phân tách nghiệp vụ: Tách PERSON dùng chung với EMPLOYEE_RECORD theo từng pháp nhân và lần làm việc.",
          "Theo dõi lịch sử: Lưu trữ lịch sử điều chuyển, phân quyền và lịch sử hoạt động qua EMPLOYMENT_HISTORY và AUDIT_LOG."
        ]
      }
    },
    en: {
      title: "IOffice Project - HR Module",
      feature: "Employee Profile Management Feature",
      role: "Lead Business Analyst (Lead BA)",
      duration: "2025 - 2026",
      team: "6 Members",
      tech: ".NET Core, Next.js, PostgreSQL, EF Core, Docker, RESTful API",
      overview: "Focused on digitizing and centralizing employee records. Resolves data fragmentation, duplicate profiles, and preserves historical data of re-hired personnel across multiple tenures.",
      contextTitle: "1. Context & Problems",
      contextDesc: "Prior to deployment, employee data was scattered across Excel files, leading to inconsistent records, identity duplicates, and loss of historical profiles for re-hired workers.",
      solutionTitle: "2. Business Solution",
      solutionDesc: "Designed a centralized data core with automated workflows for bulk importing, real-time validation checks via Citizen ID/Passport, and strict data security roles (HR, Employee, BOD, IT).",
      resultsTitle: "3. Key Achievements",
      resultsBullets: [
        "100% centralized records with zero identity duplication.",
        "60% reduction in onboarding time through historical data inheritance.",
        "Complete audit trail of profile changes (Audit Log) for compliance.",
        "Employee self-service workflow enabled for profile updates."
      ],
      bullets: {
        srs: [
          "Context: Fragmented data, duplicate profiles, and loss of employment history.",
          "Key Stakeholders: HR (onboarding & auditing), Employee (view/update), BOD (dashboards & reports), IT (operations & permissions).",
          "Solution: Unified profile core, auto-generated IDs, and tenure history preservation.",
          "Core Needs: Zero Citizen ID/Passport duplication, strict validation logic."
        ],
        swimlane: [
          "Workflow split into 3 lanes: HR, System Automation, and Employee.",
          "HR: Creates/Imports staff and fills supplementary profile fields.",
          "System: Evaluates inputs and auto-updates profile status to 'Activated' if valid.",
          "Employee: Signs in to view and self-update personal details."
        ],
        dfd: [
          "Actors: HR (operations & audit), Employee (profile updates), BOD (reports & dashboards).",
          "Primary Storage: Centralized 'Employee Profile' data store.",
          "5 Core Processes: (1) Create profile, (2) Validate fields, (3) Bulk Import, (4) Profile update, (5) View/Export reports."
        ],
        erd: [
          "Central Entity: PERSON storing primary identity details (Name, DOB, ID, Tax Code).",
          "1-N Mappings: Link Person to Address, Identity Document, Bank Account, Work Experience.",
          "Operational Splitting: Separates common PERSON from distinct corporate EMPLOYEE_RECORDs.",
          "Compliance Logs: Tracks history and security actions via EMPLOYMENT_HISTORY and AUDIT_LOG."
        ]
      }
    }
  };
