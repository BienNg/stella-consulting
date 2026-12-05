// Page copy for Vietnamese (default) and English.
// Strings wrapped in [OPEN] via the Open component are unresolved worksheet items.

export const FORM_PATH = "/tu-van";
export const LANG_COOKIE = "stella-lang";

const vi = {
  meta: {
    title: "Stella – Tư vấn kinh doanh 1:1 cho coach và giáo viên",
    description:
      "Khách hàng mới đều đặn, có kế hoạch cho coach và giáo viên. Tư vấn kinh doanh 1:1, đồng hành cùng bạn khi triển khai.",
  },
  cta: "Đặt lịch tư vấn miễn phí",
  ui: {
    teamMore: "+ đội ngũ",
    navLabel: "Chính",
    socialLabel: "Mạng xã hội",
    legalLabel: "Pháp lý",
    logoAria: "Stella – trang chủ",
    langLabel: "Ngôn ngữ",
    contact: "Liên hệ:",
    faqSee: "Xem danh sách ở phần",
  },
  header: {
    nav: [
      { label: "Chiến lược", href: "#chien-luoc" },
      { label: "Lộ trình", href: "#lo-trinh" },
      { label: "Đội ngũ", href: "#doi-ngu" },
      { label: "Tư vấn miễn phí", href: FORM_PATH },
    ],
  },
  hero: {
    title: "Khách hàng mới có kế hoạch cho coach, trainer, tư vấn viên và nhà cung cấp dịch vụ",
    sub: "Xây dựng nguồn khách có kế hoạch và lộ trình tạo niềm tin, để lịch của bạn đầy những yêu cầu đã sẵn sàng",
    supporting: "Tư vấn 1:1, thiết kế riêng theo thị trường, dịch vụ và hoàn cảnh của bạn",
    cta: "Đặt lịch tư vấn miễn phí",
    pilot: "Stella đang trong giai đoạn thí điểm và tìm những khách hàng đầu tiên.",
    floatStat: { value: "50+", label: "Học viên mới / tháng" },
    floatChartLabel: "Tăng trưởng ổn định",
  },
  strategy: {
    id: "chien-luoc",
    title: "Chiến lược giúp việc kinh doanh tiến về phía trước.",
    text: "Một hệ thống marketing và bán hàng có kế hoạch, hướng tới việc khách phù hợp vẫn tìm đến ngay cả khi bạn không trực tiếp theo sát.",
    quote: "Được nhìn thấy nhiều hơn, được tin tưởng hơn, chốt khách dễ hơn.",
    milestones: [
      { value: "2024", label: "Bắt đầu" },
      { value: "12+", label: "Ngành nghề" },
      { value: "1:1", label: "Đồng hành" },
    ],
  },
  operations: {
    title: "Chúng tôi giúp doanh nghiệp chuyển động nhanh hơn.",
    text: "Từ người làm mọi việc đến người làm chủ hệ thống — quy trình gọn, đội ngũ rõ việc, bạn vẫn nắm quyền điều hành.",
    progressLabel: "Vận hành & Dự án",
    progressValue: 72,
    cards: [
      { title: "Dịch vụ khác biệt", text: "Định vị rõ điểm riêng, gói và mức giá phù hợp." },
      { title: "Nguồn khách chính", text: "Nội dung, quà tặng và phễu trở thành kênh chủ lực." },
    ],
  },
  process: {
    id: "lo-trinh",
    title: "Một lộ trình tăng trưởng rõ ràng",
    text: "Không áp một khuôn mẫu cho tất cả — mỗi bước dựa trên hoàn cảnh và thị trường của bạn.",
    steps: [
      { num: "01", title: "Chẩn đoán", text: "Buổi phân tích 1:1 để xác định trọng tâm tăng trưởng lớn nhất." },
      { num: "02", title: "Triển khai", text: "Hoàn thiện dịch vụ, vận hành và mở rộng marketing có kế hoạch." },
      { num: "03", title: "Đồng hành", text: "Bán hàng, tuyển dụng, đào tạo và theo sát số liệu đến nơi đến chốn." },
    ],
  },
  problems: {
    title: "Vì sao nhiều coach và giáo viên khó mở rộng",
    items: [
      { title: "Thiếu người quan tâm", text: "Chưa có nguồn khách ổn định, nên việc tìm khách vẫn thủ công và may rủi." },
      { title: "Doanh thu lên xuống", text: "Bạn ngừng đẩy thì khách cũng ngừng hỏi." },
      { title: "Dễ bị so sánh", text: "Khách thấy ai cũng giống nhau, nên bạn phải mất công thuyết phục." },
    ],
  },
  clientGets: {
    title: "Bạn nhận được gì khi đồng hành cùng Stella",
    items: [
      { title: "Phân tích chuyên sâu", text: "Xem xét toàn bộ công việc kinh doanh để tìm đòn bẩy tăng trưởng lớn nhất." },
      { title: "Hỗ trợ 1:1 qua chat", text: "Kênh riêng với đội ngũ tư vấn, phản hồi theo đúng trường hợp của bạn." },
      { title: "Kịch bản và mẫu bán hàng", text: "Hướng dẫn, bảng theo dõi, kịch bản nhắn tin và tư vấn." },
      { title: "Mẫu phễu marketing", text: "Phễu và quà tặng, điều chỉnh theo lĩnh vực của bạn." },
      { title: "Cập nhật và theo sát 1:1", text: "Trao đổi định kỳ để bạn triển khai đến nơi đến chốn." },
      { title: "Sự kiện khách hàng", text: "Gặp trực tuyến hằng tuần, giao lưu trực tiếp và ghé thăm văn phòng." },
    ],
  },
  team: {
    id: "doi-ngu",
    title: "Gặp những người đứng sau chiến lược",
    text: "Stella tư vấn 1:1 cho coach và giáo viên tại Việt Nam. Chúng tôi chọn đi sâu cùng từng người thay vì làm đại trà.",
    members: [
      { name: "Lan Anh", role: "Chiến lược tăng trưởng", open: "real name" },
      { name: "Minh Tuấn", role: "Marketing & phễu", open: "real name" },
      { name: "Thu Hà", role: "Vận hành dịch vụ", open: "real name" },
      { name: "Quốc Huy", role: "Bán hàng & đào tạo", open: "real name" },
    ],
  },
  testimonials: {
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
  },
  whoFor: {
    title: "Stella không dành cho tất cả mọi người",
    fit: "Coach và giáo viên đã có chuyên môn và thu nhập, ví dụ trong các lĩnh vực: ngoại ngữ, kỹ năng mềm, nghề nghiệp, thể hình, nghệ thuật.",
    notFit: "Chưa phù hợp: người mới bắt đầu, chưa có khách hỏi, hoặc kinh doanh sản phẩm như dropshipping.",
    more: "Xem thêm câu hỏi thường gặp",
    open: "these fields are examples; list the ones you will serve",
  },
  faq: {
    title: "Câu hỏi thường gặp",
    items: [
      { q: "Stella ra đời để giải quyết điều gì?", a: "Nhiều coach và giáo viên có chuyên môn tốt nhưng phải tự làm mọi việc.", open: "the founders' own true story" },
      { q: "Stella làm việc với khách hàng như thế nào?", a: "Chúng tôi nhận số lượng khách giới hạn, bắt đầu bằng việc phân tích kỹ công việc của bạn và hợp tác trên tinh thần ngang hàng.", open: "confirm" },
      { q: "Stella khác gì so với khóa học đại trà?", a: "Chúng tôi tập trung vào hoàn cảnh riêng của coach và giáo viên, ưu tiên đi sâu hơn là tăng trưởng vội." },
      { q: "Doanh thu bao nhiêu thì phù hợp?", a: "Chúng tôi khuyến nghị từ 50 triệu đồng, có khách mới hằng tháng và hiểu cơ bản về marketing, bán hàng.", open: "confirm per month, and all three conditions" },
      { q: "Stella làm việc với những lĩnh vực nào?", a: "", link: "#doi-tuong" },
    ],
  },
  closing: {
    title: "Hãy cùng tìm ra điều đang làm chậm bạn.",
    text: "Thay vì liên tục chạy theo từng khách, hãy xây dựng cách tìm khách có hệ thống và một đội ngũ hỗ trợ bạn.",
    cta: "Đặt lịch tư vấn miễn phí",
  },
  footer: {
    facebookOpen: "Facebook page URL",
    disclaimer: "Trang này không liên kết với Facebook và không được Facebook bảo trợ.",
    businessOnly: "Dịch vụ dành cho người đang hoạt động kinh doanh.",
    project: "Stella – dự án tư vấn đang trong giai đoạn thử nghiệm.",
    ownerOpen: "Người phụ trách",
    contactOpen: "address, phone, email",
    links: ["Chính sách bảo vệ dữ liệu", "Thông tin đơn vị", "Điều khoản"],
    legalOpen: "lawyer to confirm the business-only notice and footer details; all three linked pages still need writing",
    social: ["LinkedIn", "YouTube", "X", "Instagram"],
  },
  form: {
    metaTitle: "Đặt lịch tư vấn miễn phí – Stella",
    title: "Đặt lịch tư vấn miễn phí",
    intro: "Hãy điền thông tin để chúng tôi hiểu cách hỗ trợ bạn tốt nhất.",
    back: "← Quay lại trang chủ",
    lawyerOpen: "lawyer to review the consent boxes; form tool and data storage still open",
    revenue: ["dưới 50 triệu", "50–100 triệu", "100–150 triệu", "150–250 triệu", "250–500 triệu", "500 triệu–1 tỷ", "từ 1 tỷ"],
    staff: ["0", "1", "2", "3", "4", "5–9", "từ 10"],
    times: ["8–12h", "12–16h", "16–19h", "sau 19h"],
    fields: {
      name: "1. Họ và tên",
      service: "2. Dịch vụ bạn cung cấp",
      servicePlaceholder: "ví dụ: dạy ngoại ngữ, coaching nghề nghiệp",
      revenue: "3. Doanh thu thuần hiện tại mỗi tháng",
      staff: "4. Số nhân viên",
      email: "5. Email",
      phone: "6. Số điện thoại/Zalo",
      time: "7. Thời gian tiện liên hệ",
    },
    consentRequired: "(Bắt buộc) Tôi đồng ý để Stella xử lý thông tin trên nhằm liên hệ và tư vấn cho tôi, theo Chính sách bảo vệ dữ liệu cá nhân.",
    consentPrivacyOpen: "link to the privacy policy",
    consentMarketing: "(Không bắt buộc) Tôi đồng ý nhận thông tin tiếp thị từ Stella.",
    submit: "Gửi",
    thanks: "Cảm ơn bạn! Chúng tôi sẽ liên hệ trong vòng",
    thanksOpen: "reply time",
    note: "Bản xem thử nội bộ: biểu mẫu này chưa gửi và chưa lưu bất kỳ dữ liệu nào.",
    errors: {
      required: "Vui lòng điền mục này.",
      choose: "Vui lòng chọn một mục.",
      email: "Email chưa đúng định dạng.",
      phone: "Số điện thoại chưa đúng định dạng.",
      consent: "Bạn cần đồng ý để chúng tôi có thể liên hệ.",
    },
  },
};

const en: typeof vi = {
  meta: {
    title: "Stella – 1:1 business consulting for coaches and teachers",
    description:
      "A planned, steady flow of new clients for coaches and teachers. 1:1 business consulting, with support while you put it into practice.",
  },
  cta: "Book a free consultation",
  ui: {
    teamMore: "+ team",
    navLabel: "Primary",
    socialLabel: "Social",
    legalLabel: "Legal",
    logoAria: "Stella – home",
    langLabel: "Language",
    contact: "Contact:",
    faqSee: "See the list in",
  },
  header: {
    nav: [
      { label: "Strategy", href: "#chien-luoc" },
      { label: "Path", href: "#lo-trinh" },
      { label: "Team", href: "#doi-ngu" },
      { label: "Free consult", href: FORM_PATH },
    ],
  },
  hero: {
    title: "A planned flow of new clients for coaches, trainers, consultants, and service providers",
    sub: "Build a planned source of clients and a path to trust, so your calendar fills with people who are ready to enquire.",
    supporting: "1:1 consulting, shaped around your market, your service, and your situation.",
    cta: "Book a free consultation",
    pilot: "Stella is in a pilot phase and looking for its first clients.",
    floatStat: { value: "50+", label: "New students / month" },
    floatChartLabel: "Steady growth",
  },
  strategy: {
    id: "chien-luoc",
    title: "Strategy that moves the business forward.",
    text: "A planned marketing and sales system, so the right clients still find you even when you are not chasing every lead yourself.",
    quote: "Seen more. Trusted more. Easier to close.",
    milestones: [
      { value: "2024", label: "Started" },
      { value: "12+", label: "Fields" },
      { value: "1:1", label: "Alongside you" },
    ],
  },
  operations: {
    title: "We help businesses move faster.",
    text: "From doing every job yourself to owning the system — a lean process, a team with clear roles, and you still in charge.",
    progressLabel: "Operations & projects",
    progressValue: 72,
    cards: [
      { title: "A service that stands apart", text: "A clear point of difference, with packages and pricing that fit." },
      { title: "A primary source of clients", text: "Content, a lead magnet, and a funnel become the main channel." },
    ],
  },
  process: {
    id: "lo-trinh",
    title: "A clear path to growth",
    text: "No single template for everyone — each step is based on your situation and your market.",
    steps: [
      { num: "01", title: "Diagnose", text: "A 1:1 analysis session to find the biggest lever for growth." },
      { num: "02", title: "Implement", text: "Finish the service, the operations, and a planned expansion of marketing." },
      { num: "03", title: "Stay with you", text: "Sales, hiring, training, and the numbers, followed through." },
    ],
  },
  problems: {
    title: "Why many coaches and teachers struggle to grow",
    items: [
      { title: "Not enough interest", text: "No steady source of clients, so finding them stays manual and hit-or-miss." },
      { title: "Revenue swings", text: "When you stop pushing, the enquiries stop too." },
      { title: "Easy to compare", text: "Prospects see everyone as the same, so you have to work hard to persuade them." },
    ],
  },
  clientGets: {
    title: "What you get when you work with Stella",
    items: [
      { title: "A deep analysis", text: "A look across the whole business to find the biggest lever for growth." },
      { title: "1:1 chat support", text: "A private channel with the consulting team, answered for your specific case." },
      { title: "Sales scripts and templates", text: "Guides, trackers, message scripts, and consultation scripts." },
      { title: "Marketing funnel templates", text: "Funnels and lead magnets, adjusted to your field." },
      { title: "1:1 check-ins", text: "Regular conversations so you carry the work through." },
      { title: "Client events", text: "A weekly online meeting, in-person gatherings, and office visits." },
    ],
  },
  team: {
    id: "doi-ngu",
    title: "Meet the people behind the strategy",
    text: "Stella offers 1:1 consulting for coaches and teachers in Vietnam. We go deep with each person rather than working at volume.",
    members: [
      { name: "Lan Anh", role: "Growth strategy", open: "real name" },
      { name: "Minh Tuấn", role: "Marketing & funnels", open: "real name" },
      { name: "Thu Hà", role: "Service operations", open: "real name" },
      { name: "Quốc Huy", role: "Sales & training", open: "real name" },
    ],
  },
  testimonials: {
    title: "What clients say",
    items: [
      {
        quote: "I no longer have to chase every client myself. There is a clear system, and a team to lean on when I need it.",
        name: "Hồng Nhung",
        role: "Soft-skills coach",
        open: "placeholder until real testimonials",
      },
      {
        quote: "The analysis session showed me the real bottleneck — not more ads, but making the service clear first.",
        name: "Đức Anh",
        role: "Language teacher",
        open: "placeholder until real testimonials",
      },
      {
        quote: "Revenue still moves with the season, but now I know what I am doing at each step.",
        name: "Mai Chi",
        role: "Fitness coach",
        open: "placeholder until real testimonials",
      },
    ],
  },
  whoFor: {
    title: "Stella is not for everyone",
    fit: "Coaches and teachers who already have expertise and income — for example in languages, soft skills, careers, fitness, and the arts.",
    notFit: "Not a fit yet: people just starting out, with no enquiries, or product businesses such as dropshipping.",
    more: "See frequently asked questions",
    open: "these fields are examples; list the ones you will serve",
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      { q: "What did Stella start in order to solve?", a: "Many coaches and teachers are highly skilled, yet still have to do every job themselves.", open: "the founders' own true story" },
      { q: "How does Stella work with clients?", a: "We take a limited number of clients, start with a close look at your work, and collaborate as peers.", open: "confirm" },
      { q: "How is Stella different from a mass-market course?", a: "We focus on the specific situation of coaches and teachers, and we go deep rather than chasing fast growth." },
      { q: "What revenue is a fit?", a: "We recommend from 50 million VND, with new clients each month and a basic grasp of marketing and sales.", open: "confirm per month, and all three conditions" },
      { q: "Which fields does Stella work with?", a: "", link: "#doi-tuong" },
    ],
  },
  closing: {
    title: "Let’s find what is slowing you down.",
    text: "Instead of chasing each client, build a systematic way to find them — and a team that supports you.",
    cta: "Book a free consultation",
  },
  footer: {
    facebookOpen: "Facebook page URL",
    disclaimer: "This page is not affiliated with or endorsed by Facebook.",
    businessOnly: "Services are for people who are already running a business.",
    project: "Stella – a consulting project in a trial phase.",
    ownerOpen: "Person in charge",
    contactOpen: "address, phone, email",
    links: ["Privacy policy", "Business information", "Terms"],
    legalOpen: "lawyer to confirm the business-only notice and footer details; all three linked pages still need writing",
    social: ["LinkedIn", "YouTube", "X", "Instagram"],
  },
  form: {
    metaTitle: "Book a free consultation – Stella",
    title: "Book a free consultation",
    intro: "Share a few details so we can see how best to help.",
    back: "← Back to home",
    lawyerOpen: "lawyer to review the consent boxes; form tool and data storage still open",
    revenue: ["under 50 million", "50–100 million", "100–150 million", "150–250 million", "250–500 million", "500 million–1 billion", "from 1 billion"],
    staff: ["0", "1", "2", "3", "4", "5–9", "10+"],
    times: ["8–12", "12–16", "16–19", "after 19:00"],
    fields: {
      name: "1. Full name",
      service: "2. The service you offer",
      servicePlaceholder: "for example: language teaching, career coaching",
      revenue: "3. Current net revenue per month",
      staff: "4. Number of staff",
      email: "5. Email",
      phone: "6. Phone / Zalo",
      time: "7. A good time to reach you",
    },
    consentRequired: "(Required) I agree to Stella processing the information above in order to contact me and advise me, under the Personal Data Protection Policy.",
    consentPrivacyOpen: "link to the privacy policy",
    consentMarketing: "(Optional) I agree to receive marketing from Stella.",
    submit: "Send",
    thanks: "Thank you. We will be in touch within",
    thanksOpen: "reply time",
    note: "Internal preview: this form does not send or store any data.",
    errors: {
      required: "Please fill in this field.",
      choose: "Please choose one.",
      email: "That email does not look right.",
      phone: "That phone number does not look right.",
      consent: "We need your agreement before we can contact you.",
    },
  },
};

export const copy = { vi, en };
export type Lang = keyof typeof copy;
export type SiteCopy = (typeof copy)["vi"];
