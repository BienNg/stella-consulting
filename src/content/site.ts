// All page copy comes from section 2 of "Stella Consulting: Landing Page Worksheet".
// Strings wrapped in [OPEN: ...] are unresolved items and render as visible placeholders.
// Sections marked "Hide at launch" in the worksheet (case studies, testimonials,
// key-figure row, client logo strip, header client links) are intentionally absent.

export const CTA = "Đặt lịch tư vấn miễn phí";
export const FORM_PATH = "/tu-van";

export const header = {
  // Worksheet: hide the two client links ("Cảm nhận khách hàng", "Trải nghiệm khách hàng") at launch.
  nav: [{ label: "Tư vấn miễn phí", href: FORM_PATH }],
};

export const hero = {
  eyebrow: "Lộ trình mở rộng dành cho bạn",
  title: "Khách hàng mới đều đặn, có kế hoạch cho coach và giáo viên",
  sub: "Tư vấn kinh doanh 1:1, đồng hành cùng bạn khi triển khai.",
  bullets: [
    { text: "Một nguồn khách và quy trình tạo niềm tin rõ ràng, để người liên hệ đã hiểu về bạn" },
    { text: "Cách làm rút ra từ chính trường ngoại ngữ của chúng tôi", open: "confirm" },
    { text: "Tư vấn theo đúng thị trường, dịch vụ và hoàn cảnh của bạn" },
  ],
  pilot: "Stella đang trong giai đoạn thí điểm và tìm những khách hàng đầu tiên.",
};

export const video = {
  title: "Dành cho coach và giáo viên muốn trở thành lựa chọn nổi bật trong lĩnh vực của mình",
  open: "video of the co-founder",
};

export const problems = {
  title: "Vì sao nhiều coach và giáo viên khó mở rộng",
  items: [
    { title: "Thiếu người quan tâm", text: "chưa có nguồn khách ổn định, nên việc tìm khách vẫn thủ công và may rủi." },
    { title: "Doanh thu lên xuống", text: "bạn ngừng đẩy thì khách cũng ngừng hỏi." },
    { title: "Dễ bị so sánh", text: "khách thấy ai cũng giống nhau, nên bạn phải mất công thuyết phục." },
  ],
  open: "check these against your pilot conversations",
};

export const pain = {
  title: "Doanh thu bấp bênh? Phụ thuộc vào lời giới thiệu?",
  text: "Khi bận dạy, bạn không còn thời gian tìm khách. Khi lớp vơi dần, bạn lại phải bắt đầu lại từ đầu. Vấn đề thường không nằm ở việc bạn chưa đủ cố gắng, mà ở chỗ chưa có hệ thống. Chỉ tuyển thêm người thì chi phí tăng, nhưng khách chưa chắc đều hơn.",
};

export const solution = {
  text: "Một hệ thống marketing và bán hàng có kế hoạch, hướng tới việc khách phù hợp vẫn tìm đến ngay cả khi bạn không trực tiếp theo sát.",
  open: "photo",
};

export const fiveSteps = {
  title: "Con đường tăng trưởng có kế hoạch",
  items: [
    { title: "Trở nên khác biệt trong lĩnh vực của bạn", text: "dịch vụ và hình ảnh thương hiệu rõ ràng, để khách chủ động tìm đến." },
    { title: "Tạo khách hỏi một cách có kế hoạch", text: "chọn đúng kênh và thông điệp cho khách hàng lý tưởng, rồi mới mở rộng bằng quảng cáo và phễu." },
    { title: "Xây dựng niềm tin có hệ thống", text: "quà tặng, chuỗi email, hội thảo trực tuyến và chăm sóc tự động trước khi nói đến việc mua." },
    { title: "Tăng trưởng dựa trên số liệu", text: "theo dõi và cải thiện bán hàng bằng con số, để việc đăng ký thật dễ dàng." },
    { title: "Giúp học viên đạt kết quả tốt", text: "biến dịch vụ thành quy trình lặp lại được, để đội ngũ hỗ trợ mà không cần bạn luôn có mặt." },
  ],
};

export const noTemplate = {
  title: "Không áp một khuôn mẫu cho tất cả",
  text: "Chiến lược phụ thuộc vào hoàn cảnh và thị trường của bạn. Vì vậy, mỗi công việc kinh doanh được phân tích riêng.",
};

export const resultAreas = {
  title: "Nền tảng để doanh thu ổn định và có thể mở rộng",
  items: [
    { title: "Dịch vụ khác biệt", points: ["định vị rõ điểm riêng", "xây dựng gói và mức giá cao cấp", "thiết kế lộ trình cho khách mới và bán thêm"] },
    { title: "Vận hành mở rộng được", points: ["quy trình dịch vụ gọn hơn để giảm hủy ngang", "chuyển sang mô hình giảng dạy, coaching mở rộng được", "chăm sóc để khách đạt kết quả"] },
    { title: "Nguồn khách chính", points: ["nội dung và kịch bản trên mạng xã hội", "quà tặng thu hút khách quan tâm", "phễu và quảng cáo trở thành kênh chủ lực"] },
    { title: "Quy trình bán hàng tốt hơn", points: ["giảm lỡ hẹn, thêm buổi tư vấn", "luyện kỹ năng bán hàng", "gói mua lại và nâng cấp", "xây dựng và đào tạo đội bán hàng"] },
  ],
};

export const systemOwner = {
  title: "Từ người làm mọi việc đến người làm chủ hệ thống",
  text: "Nếu mọi thứ gắn với bạn, công việc sẽ sớm chạm trần. Mục tiêu là có hệ thống tạo khách đều, đội ngũ thực hiện và bạn vẫn nắm quyền điều hành.",
  open: "photo",
};

export const clientGets = {
  title: "Bạn nhận được gì khi đồng hành cùng Stella",
  // Worksheet service map: every service is still [OPEN] for "ready now?".
  open: "mark each service ready / in preparation / not offered",
  items: [
    { title: "Phân tích chuyên sâu", text: "xem xét toàn bộ công việc kinh doanh để tìm đòn bẩy tăng trưởng lớn nhất." },
    { title: "Hỗ trợ 1:1 qua chat", text: "kênh riêng với đội ngũ tư vấn, phản hồi theo đúng trường hợp của bạn." },
    { title: "Sự kiện khách hàng", text: "gặp trực tuyến hằng tuần, giao lưu trực tiếp và ghé thăm văn phòng." },
    { title: "Kịch bản và mẫu bán hàng", text: "hướng dẫn, bảng theo dõi, kịch bản nhắn tin và tư vấn." },
    { title: "Mẫu phễu marketing", text: "phễu và quà tặng, điều chỉnh theo lĩnh vực của bạn." },
    { title: "Cập nhật và theo sát 1:1", text: "trao đổi định kỳ để bạn triển khai đến nơi đến chốn." },
  ],
};

export const comparison = {
  title: "Chúng tôi hiểu bạn cần gì",
  open: "lawyer to check this table against Vietnam's comparative-advertising rules",
  columns: ["Khóa học đại trà", "Dịch vụ làm theo mẫu", "Cách làm của Stella"],
  rows: [
    ["Buổi học đông người", "Phễu giống nhau", "Tư vấn 1:1"],
    ["Một công thức cho mọi ngành", "Ít linh hoạt", "Theo thị trường và thế mạnh của bạn"],
    ["Chủ yếu tự xem video", "Chỉ tập trung quảng cáo", "Phân tích cả bán hàng, marketing và vận hành"],
    ["Không phân tích riêng", "Ít chú trọng thương hiệu", "Đồng hành như đối tác"],
  ],
};

export const whoFor = {
  title: "Stella không dành cho tất cả mọi người",
  fit: "Coach và giáo viên đã có chuyên môn và thu nhập, ví dụ trong các lĩnh vực: ngoại ngữ, kỹ năng mềm, nghề nghiệp, thể hình, nghệ thuật.",
  notFit: "Chưa phù hợp: người mới bắt đầu, chưa có khách hỏi, hoặc kinh doanh sản phẩm như dropshipping.",
  more: "Xem thêm",
  open: "these fields are examples; list the ones you will serve",
};

export const value = {
  title: "Được nhìn thấy nhiều hơn, được tin tưởng hơn, chốt khách dễ hơn",
  sub: "Chúng tôi chia sẻ từ chính trường ngoại ngữ của mình",
  subOpen: "confirm “our school” fits the ownership; name it or not",
  stats: [
    { value: 200, prefix: "Khoảng ", suffix: "", label: "học viên đang theo học" },
    { value: 50, prefix: "Khoảng ", suffix: "", label: "học viên mới mỗi tháng" },
    { value: 1, prefix: "", suffix: " tỷ đồng", label: "doanh thu mỗi tháng (doanh thu, không phải lợi nhuận)" },
  ],
  extra: "Nhà sáng lập không trực tiếp đứng lớp",
  note: "Số liệu tại thời điểm",
  noteOpen: "month and year",
  disclaimer: "Đây không phải kết quả của khách hàng tư vấn, cũng không phải cam kết về kết quả của bạn.",
  open: "photo",
};

export const clientPath = {
  title: "Lộ trình của bạn cùng Stella",
  items: [
    { title: "Phân tích chuyên sâu", text: "buổi làm việc 1:1 để xác định trọng tâm. Các bước sau dựa trên kết quả này." },
    { title: "Hoàn thiện dịch vụ và vận hành", text: "thiết kế gói, giá, bán thêm và giảm tải công việc hằng ngày." },
    { title: "Mở rộng và tự động hóa marketing", text: "thông điệp riêng, nguồn khách tự nhiên và nguồn khách mở rộng được bằng quảng cáo." },
    { title: "Bán hàng, tuyển dụng và đào tạo", text: "cải thiện sàng lọc và tư vấn, xây dựng đội bán hàng, theo dõi số liệu." },
  ],
};

export const about = {
  title: "Về chúng tôi",
  text: "Stella tư vấn 1:1 cho coach và giáo viên tại Việt Nam. Chúng tôi chọn đi sâu cùng từng người thay vì làm đại trà.",
  open: "real names, roles and team photos",
};

export const timeline = {
  title: "Hành trình của chúng tôi",
  items: ["year the school started", "real milestones with years", "start of Stella's pilot"],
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
  title: "Đã đến lúc thay đổi",
  text: "Thay vì liên tục chạy theo từng khách, hãy xây dựng cách tìm khách có hệ thống và một đội ngũ hỗ trợ bạn.",
  open: "photo",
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
