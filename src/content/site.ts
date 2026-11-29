// All page copy comes from section 2 of "Stella Consulting: Landing Page Worksheet".
// Strings wrapped in [OPEN: ...] are unresolved items and render as visible placeholders.
// Layout adapted to Meridian consultancy composition while keeping Stella brand + Vietnamese copy.

export const CTA = "Đặt lịch tư vấn miễn phí";
export const FORM_PATH = "/tu-van";

export const header = {
  nav: [
    { label: "Chiến lược", href: "#chien-luoc" },
    { label: "Lộ trình", href: "#lo-trinh" },
    { label: "Đội ngũ", href: "#doi-ngu" },
    { label: "Tư vấn miễn phí", href: FORM_PATH },
  ],
};

export const hero = {
  title: "Chúng tôi gỡ những gì đang làm chậm công việc của bạn.",
  sub: "Tư vấn kinh doanh 1:1 cho coach và giáo viên — khách mới đều đặn, có kế hoạch.",
  cta: CTA,
  pilot: "Stella đang trong giai đoạn thí điểm và tìm những khách hàng đầu tiên.",
  floatStat: { value: "50+", label: "Học viên mới / tháng" },
  floatChartLabel: "Tăng trưởng ổn định",
};

export const strategy = {
  id: "chien-luoc",
  title: "Chiến lược giúp việc kinh doanh tiến về phía trước.",
  text: "Một hệ thống marketing và bán hàng có kế hoạch, hướng tới việc khách phù hợp vẫn tìm đến ngay cả khi bạn không trực tiếp theo sát.",
  quote: "Được nhìn thấy nhiều hơn, được tin tưởng hơn, chốt khách dễ hơn.",
  milestones: [
    { value: "2024", label: "Bắt đầu" },
    { value: "12+", label: "Ngành nghề" },
    { value: "1:1", label: "Đồng hành" },
  ],
};

export const operations = {
  title: "Chúng tôi giúp doanh nghiệp chuyển động nhanh hơn.",
  text: "Từ người làm mọi việc đến người làm chủ hệ thống — quy trình gọn, đội ngũ rõ việc, bạn vẫn nắm quyền điều hành.",
  progressLabel: "Vận hành & Dự án",
  progressValue: 72,
  cards: [
    { title: "Dịch vụ khác biệt", text: "Định vị rõ điểm riêng, gói và mức giá phù hợp." },
    { title: "Nguồn khách chính", text: "Nội dung, quà tặng và phễu trở thành kênh chủ lực." },
  ],
};

export const process = {
  id: "lo-trinh",
  title: "Một lộ trình tăng trưởng rõ ràng",
  text: "Không áp một khuôn mẫu cho tất cả — mỗi bước dựa trên hoàn cảnh và thị trường của bạn.",
  steps: [
    { num: "01", title: "Chẩn đoán", text: "Buổi phân tích 1:1 để xác định trọng tâm tăng trưởng lớn nhất." },
    { num: "02", title: "Triển khai", text: "Hoàn thiện dịch vụ, vận hành và mở rộng marketing có kế hoạch." },
    { num: "03", title: "Đồng hành", text: "Bán hàng, tuyển dụng, đào tạo và theo sát số liệu đến nơi đến chốn." },
  ],
};

export const problems = {
  title: "Vì sao nhiều coach và giáo viên khó mở rộng",
  items: [
    { title: "Thiếu người quan tâm", text: "Chưa có nguồn khách ổn định, nên việc tìm khách vẫn thủ công và may rủi." },
    { title: "Doanh thu lên xuống", text: "Bạn ngừng đẩy thì khách cũng ngừng hỏi." },
    { title: "Dễ bị so sánh", text: "Khách thấy ai cũng giống nhau, nên bạn phải mất công thuyết phục." },
  ],
};

export const clientGets = {
  title: "Bạn nhận được gì khi đồng hành cùng Stella",
  items: [
    { title: "Phân tích chuyên sâu", text: "Xem xét toàn bộ công việc kinh doanh để tìm đòn bẩy tăng trưởng lớn nhất." },
    { title: "Hỗ trợ 1:1 qua chat", text: "Kênh riêng với đội ngũ tư vấn, phản hồi theo đúng trường hợp của bạn." },
    { title: "Kịch bản và mẫu bán hàng", text: "Hướng dẫn, bảng theo dõi, kịch bản nhắn tin và tư vấn." },
    { title: "Mẫu phễu marketing", text: "Phễu và quà tặng, điều chỉnh theo lĩnh vực của bạn." },
    { title: "Cập nhật và theo sát 1:1", text: "Trao đổi định kỳ để bạn triển khai đến nơi đến chốn." },
    { title: "Sự kiện khách hàng", text: "Gặp trực tuyến hằng tuần, giao lưu trực tiếp và ghé thăm văn phòng." },
  ],
};

export const team = {
  id: "doi-ngu",
  title: "Gặp những người đứng sau chiến lược",
  text: "Stella tư vấn 1:1 cho coach và giáo viên tại Việt Nam. Chúng tôi chọn đi sâu cùng từng người thay vì làm đại trà.",
  members: [
    { name: "Lan Anh", role: "Chiến lược tăng trưởng", open: "real name" },
    { name: "Minh Tuấn", role: "Marketing & phễu", open: "real name" },
    { name: "Thu Hà", role: "Vận hành dịch vụ", open: "real name" },
    { name: "Quốc Huy", role: "Bán hàng & đào tạo", open: "real name" },
  ],
};

export const testimonials = {
  title: "Khách hàng nói gì",
  items: [
    {
      quote: "Tôi không còn phải tự chạy theo từng khách. Có hệ thống rõ ràng và đội ngũ hỗ trợ khi cần.",
      name: "Hồng Nhung",
      role: "Coach kỹ năng mềm",
      open: "placeholder until real testimonials",
    },
    {
      quote: "Buổi phân tích giúp tôi thấy đúng điểm nghẽn — không phải thêm quảng cáo mà là làm rõ dịch vụ trước.",
      name: "Đức Anh",
      role: "Giáo viên ngoại ngữ",
      open: "placeholder until real testimonials",
    },
    {
      quote: "Doanh thu vẫn biến động theo mùa, nhưng giờ tôi biết mình đang làm gì ở từng bước.",
      name: "Mai Chi",
      role: "Huấn luyện viên thể hình",
      open: "placeholder until real testimonials",
    },
  ],
};

export const whoFor = {
  title: "Stella không dành cho tất cả mọi người",
  fit: "Coach và giáo viên đã có chuyên môn và thu nhập, ví dụ trong các lĩnh vực: ngoại ngữ, kỹ năng mềm, nghề nghiệp, thể hình, nghệ thuật.",
  notFit: "Chưa phù hợp: người mới bắt đầu, chưa có khách hỏi, hoặc kinh doanh sản phẩm như dropshipping.",
  more: "Xem thêm câu hỏi thường gặp",
  open: "these fields are examples; list the ones you will serve",
};

export const faq = {
  title: "Câu hỏi thường gặp",
  items: [
    { q: "Stella ra đời để giải quyết điều gì?", a: "Nhiều coach và giáo viên có chuyên môn tốt nhưng phải tự làm mọi việc.", open: "the founders' own true story" },
    { q: "Stella làm việc với khách hàng như thế nào?", a: "Chúng tôi nhận số lượng khách giới hạn, bắt đầu bằng việc phân tích kỹ công việc của bạn và hợp tác trên tinh thần ngang hàng.", open: "confirm" },
    { q: "Stella khác gì so với khóa học đại trà?", a: "Chúng tôi tập trung vào hoàn cảnh riêng của coach và giáo viên, ưu tiên đi sâu hơn là tăng trưởng vội." },
    { q: "Doanh thu bao nhiêu thì phù hợp?", a: "Chúng tôi khuyến nghị từ 50 triệu đồng, có khách mới hằng tháng và hiểu cơ bản về marketing, bán hàng.", open: "confirm per month, and all three conditions" },
    { q: "Stella làm việc với những lĩnh vực nào?", a: "Xem danh sách ở phần “Stella không dành cho tất cả mọi người”.", link: "#doi-tuong" },
  ],
};

export const closing = {
  title: "Hãy cùng tìm ra điều đang làm chậm bạn.",
  text: "Thay vì liên tục chạy theo từng khách, hãy xây dựng cách tìm khách có hệ thống và một đội ngũ hỗ trợ bạn.",
  cta: CTA,
};

export const footer = {
  facebookOpen: "Facebook page URL",
  disclaimer: "Trang này không liên kết với Facebook và không được Facebook bảo trợ.",
  businessOnly: "Dịch vụ dành cho người đang hoạt động kinh doanh.",
  project: "Stella – dự án tư vấn đang trong giai đoạn thử nghiệm.",
  ownerOpen: "Người phụ trách",
  contactOpen: "address, phone, email",
  links: ["Chính sách bảo vệ dữ liệu", "Thông tin đơn vị", "Điều khoản"],
  legalOpen: "lawyer to confirm the business-only notice and footer details; all three linked pages still need writing",
  social: ["LinkedIn", "YouTube", "X", "Instagram"],
};

export const cookie = {
  title: "Quản lý sự đồng ý",
  categories: [
    { id: "necessary", label: "Cần thiết (luôn bật)", locked: true },
    { id: "preferences", label: "Tùy chọn" },
    { id: "statistics", label: "Thống kê" },
    { id: "marketing", label: "Tiếp thị" },
  ],
  buttons: { accept: "Chấp nhận", reject: "Từ chối", settings: "Xem cài đặt", save: "Lưu cài đặt" },
  open: "lawyer to check; load tracking only as the lawyer advises",
};

export const form = {
  title: "Đặt lịch tư vấn miễn phí",
  intro: "Hãy điền thông tin để chúng tôi hiểu cách hỗ trợ bạn tốt nhất.",
  revenue: ["dưới 50 triệu", "50–100 triệu", "100–150 triệu", "150–250 triệu", "250–500 triệu", "500 triệu–1 tỷ", "từ 1 tỷ"],
  staff: ["0", "1", "2", "3", "4", "5–9", "từ 10"],
  times: ["8–12h", "12–16h", "16–19h", "sau 19h"],
  consentRequired: "(Bắt buộc) Tôi đồng ý để Stella xử lý thông tin trên nhằm liên hệ và tư vấn cho tôi, theo Chính sách bảo vệ dữ liệu cá nhân.",
  consentMarketing: "(Không bắt buộc) Tôi đồng ý nhận thông tin tiếp thị từ Stella.",
  submit: "Gửi",
  thanks: "Cảm ơn bạn! Chúng tôi sẽ liên hệ trong vòng",
  thanksOpen: "reply time",
};
