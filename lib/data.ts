// Prototype content for the SHB Careers portal.
// Jobs and articles are sample data – replace with the real CMS / ATS feed.

export const IMG = {
  logo: "/images/logo/shb-logo-main.svg", // nền sáng (header)
  logoRev: "/images/logo/shb-logo-rev.svg", // nền tối (footer): S cam + chữ trắng
  logoWhite: "/images/logo/shb-logo-white.svg",
  camie: "/images/camie-avatar.png",
  mascot: "/images/camie-mascot.png",
  hero: "/images/hero-team.webp",
  teller: "/images/job-teller.jpg",
  rm: "/images/job-relationship.jpg",
  it: "/images/job-it.jpg",
  corp: "/images/job-corporate.jpg",
  hq: "/images/region-hq.jpg",
  hn: "/images/region-hanoi.jpg",
  hcm: "/images/region-hcm.jpg",
  mt: "/images/region-central.jpg",
  award: "/images/news-award.jpg",
  training: "/images/training.jpg",
  culture: "/images/culture.jpg",
  woman: "/images/news-story.jpg",
  banners: [
    { src: "/images/banners/banner-asone.jpg", alt: "SHB As One" },
    { src: "/images/banners/banner-33nam.jpg", alt: "SHB 33 năm" },
    { src: "/images/banners/banner-hanhphuc.jpg", alt: "SHB Hạnh phúc" },
  ],
  avatars: ["/images/avatar-1.jpg", "/images/avatar-2.jpg", "/images/avatar-3.jpg", "/images/job-relationship.jpg"],
} as const;

export type Job = {
  id: string;
  title: string;
  unit: string;
  kv: string;
  loc: string;
  deadline: string;
  img: string;
  type: string;
  level: string;
  dv: string;
  hot: boolean;
};

export const JOBS: Job[] = [
  {
    id: "rm",
    title: "Chuyên viên Quan hệ Khách hàng Cá nhân",
    unit: "Ngân hàng",
    kv: "Thành phố Hà Nội",
    loc: "Hà Nội",
    deadline: "31/12/2026",
    img: IMG.rm,
    type: "Toàn thời gian",
    level: "Chuyên viên/Nhân viên",
    dv: "Chi nhánh",
    hot: true,
  },
  {
    id: "teller",
    title: "Giao dịch viên",
    unit: "Khối Bán lẻ",
    kv: "TP. Hồ Chí Minh",
    loc: "TP. Hồ Chí Minh",
    deadline: "25/12/2026",
    img: IMG.teller,
    type: "Toàn thời gian",
    level: "Chuyên viên/Nhân viên",
    dv: "Chi nhánh",
    hot: true,
  },
  {
    id: "dev",
    title: "Chuyên viên Phát triển phần mềm",
    unit: "IT - Phần mềm",
    kv: "Thành phố Hà Nội",
    loc: "Hà Nội",
    deadline: "10/01/2027",
    img: IMG.it,
    type: "Toàn thời gian",
    level: "Chuyên viên/Nhân viên",
    dv: "Hội sở",
    hot: false,
  },
  {
    id: "corp",
    title: "Chuyên viên QHKH Doanh nghiệp",
    unit: "Ngân hàng",
    kv: "Thành phố Hà Nội",
    loc: "Hà Nội",
    deadline: "05/01/2027",
    img: IMG.corp,
    type: "Toàn thời gian",
    level: "Chuyên viên/Nhân viên",
    dv: "Chi nhánh",
    hot: false,
  },
  {
    id: "advisor",
    title: "Chuyên viên Tư vấn Tài chính Cá nhân",
    unit: "Tài chính/Đầu tư",
    kv: "Thành phố Hà Nội",
    loc: "Hà Nội",
    deadline: "28/12/2026",
    img: IMG.rm,
    type: "Toàn thời gian",
    level: "Chuyên viên/Nhân viên",
    dv: "Chi nhánh",
    hot: false,
  },
  {
    id: "qa",
    title: "Chuyên viên Kiểm thử phần mềm",
    unit: "IT - Phần mềm",
    kv: "Thành phố Hà Nội",
    loc: "Hà Nội",
    deadline: "15/01/2027",
    img: IMG.it,
    type: "Toàn thời gian",
    level: "Chuyên viên/Nhân viên",
    dv: "Hội sở",
    hot: false,
  },
  {
    id: "lead",
    title: "Trưởng nhóm Quan hệ Khách hàng",
    unit: "Khối Bán lẻ",
    kv: "Thành phố Đà Nẵng",
    loc: "Đà Nẵng",
    deadline: "05/01/2027",
    img: IMG.teller,
    type: "Toàn thời gian",
    level: "Cấp quản lý",
    dv: "Chi nhánh",
    hot: true,
  },
  {
    id: "data",
    title: "Chuyên viên Phân tích dữ liệu",
    unit: "IT - Phần mềm",
    kv: "Thành phố Hà Nội",
    loc: "Hà Nội",
    deadline: "20/01/2027",
    img: IMG.corp,
    type: "Toàn thời gian",
    level: "Chuyên viên/Nhân viên",
    dv: "Hội sở",
    hot: false,
  },
];

export const getJob = (id: string) => JOBS.find((j) => j.id === id);

/* ---------- filter master data ---------- */

export const MD = {
  type: ["Bán thời gian", "Toàn thời gian"],
  nganh: [
    "Khối Văn phòng",
    "Khối Bán lẻ",
    "Bán hàng",
    "Bảo hiểm",
    "Bảo trì/Sửa chữa",
    "Bất động sản",
    "Chứng khoán",
    "Cơ khí",
    "Dệt may/Da giày",
    "Địa chất/Khoáng sản",
    "Dịch vụ khách hàng",
    "Điện lạnh/Nhiệt lạnh",
    "Điện/Điện tử",
    "Giáo dục/Đào tạo",
    "Hàng không/Du lịch",
    "Nhân sự/Hành chánh/Thư ký",
    "IT - Phần mềm",
    "IT-Phần cứng/Mạng",
    "Kế toán/Kiểm toán",
    "Kho vận",
    "Kiến trúc/Thiết kế nội thất",
    "Marketing/Truyền thông",
    "Môi trường/Xử lý chất thải",
    "Mỹ Thuật/Nghệ Thuật/Thiết Kế",
    "Ngân hàng",
    "Nhà hàng/Khách sạn",
    "Nông nghiệp/Lâm nghiệp",
    "Pháp lý",
    "Sản Xuất",
    "Tài chính/Đầu tư",
    "Thu Mua/Vật Tư/Cung Vận",
    "Thực phẩm & Đồ uống",
    "Thương mại điện tử",
    "Vận chuyển/Giao nhận",
    "Viễn Thông",
    "Xây dựng",
    "Xuất nhập khẩu",
    "Y tế/Chăm sóc sức khỏe",
  ],
  kv: [
    "Thành phố Hà Nội",
    "Tỉnh Cao Bằng",
    "Tỉnh Tuyên Quang",
    "Tỉnh Lào Cai",
    "Tỉnh Điện Biên",
    "Tỉnh Lai Châu",
    "Tỉnh Sơn La",
    "Tỉnh Thái Nguyên",
    "Tỉnh Lạng Sơn",
    "Tỉnh Quảng Ninh",
    "Tỉnh Phú Thọ",
    "Tỉnh Bắc Ninh",
    "Thành phố Hải Phòng",
    "Tỉnh Hưng Yên",
    "Tỉnh Ninh Bình",
    "Tỉnh Thanh Hóa",
    "Tỉnh Nghệ An",
    "Tỉnh Hà Tĩnh",
    "Tỉnh Tây Ninh",
    "Tỉnh Quảng Trị",
    "Tỉnh Thừa Thiên Huế",
    "Thành phố Đà Nẵng",
    "Tỉnh Quảng Ngãi",
    "Tỉnh Khánh Hoà",
    "Tỉnh Gia Lai",
    "Tỉnh Đăk Lăk",
    "Tỉnh Lâm Đồng",
    "Tỉnh An Giang",
    "Tỉnh Đồng Nai",
    "TP. Hồ Chí Minh",
    "Tỉnh Vĩnh Long",
    "Tỉnh Đồng Tháp",
    "Thành phố Cần Thơ",
    "Tỉnh Cà Mau",
  ],
  tag: ["Hot job"],
  level: ["Cấp quản lý", "Chuyên viên/Nhân viên"],
  dv: ["Hội sở", "Chi nhánh"],
};

export type FilterKey = keyof typeof MD;

export const FILTER_GROUPS: [FilterKey, string][] = [
  ["tag", "NỔI BẬT"],
  ["type", "LOẠI CÔNG VIỆC"],
  ["level", "CẤP CÔNG VIỆC"],
  ["dv", "ĐƠN VỊ"],
  ["nganh", "NGÀNH NGHỀ"],
  ["kv", "KHU VỰC"],
];

const jobField: Record<FilterKey, (j: Job) => string> = {
  tag: (j) => (j.hot ? "Hot job" : ""),
  type: (j) => j.type,
  level: (j) => j.level,
  dv: (j) => j.dv,
  nganh: (j) => j.unit,
  kv: (j) => j.kv,
};

export const countFor = (key: FilterKey, label: string) => JOBS.filter((j) => jobField[key](j) === label).length;

/** A job matches when, for every group with a selection, its value is one of the selected labels. */
export function filterJobs(list: Job[], active: string[]) {
  return list.filter((j) =>
    FILTER_GROUPS.every(([key]) => {
      const sel = MD[key].filter((x) => active.includes(x));
      return !sel.length || sel.includes(jobField[key](j));
    }),
  );
}

export const matchesTab = (j: Job, tab: string) => tab === "Tất cả" || (tab === "Hot job" ? j.hot : j.unit === tab);

export const FEATURED_TABS = ["Tất cả", "Hot job", "Ngân hàng", "Khối Bán lẻ", "IT - Phần mềm"];

/** Quick filter chips shown above the list on phones. */
export const QUICK_FILTERS = ["Hot job", "Hội sở", "Chi nhánh", "Cấp quản lý"].concat(MD.nganh.filter((n) => JOBS.some((j) => j.unit === n))).concat(MD.kv.filter((k) => JOBS.some((j) => j.kv === k)));

/* ---------- home page content ---------- */

export const POPULAR = ["Quan hệ khách hàng", "Giao dịch viên", "Công nghệ thông tin", "Quản lý rủi ro", "Management Trainee", "Thực tập sinh"];

export const REGIONS = [
  { name: "Hội sở chính", img: IMG.hq, count: 64 },
  { name: "CN Hà Nội", img: IMG.hn, count: 72 },
  { name: "CN TP. Hồ Chí Minh", img: IMG.hcm, count: 58 },
  { name: "Miền Trung – Tây Nguyên", img: IMG.mt, count: 21 },
];

export const BENEFITS = [
  { t: "Lộ trình thăng tiến rõ ràng", img: IMG.corp, icon: "trend" as const, d: "Khung năng lực minh bạch, đánh giá định kỳ và luân chuyển nội bộ." },
  { t: "Đào tạo bài bản", img: IMG.training, icon: "cap" as const, d: "Chương trình hội nhập, đào tạo chuyên sâu và phát triển lãnh đạo." },
  { t: "Thu nhập cạnh tranh", img: IMG.woman, icon: "wallet" as const, d: "Lương, thưởng gắn với hiệu quả công việc." },
  { t: "Chăm sóc toàn diện", img: IMG.culture, icon: "heartPulse" as const, d: "Bảo hiểm sức khoẻ, hoạt động gắn kết và cân bằng cuộc sống." },
];

export const STATS = [
  { v: "33+", l: "Năm phát triển" },
  { v: "587", l: "Điểm giao dịch trong & ngoài nước" },
  { v: "10.200+", l: "Cán bộ nhân viên" },
  { v: "5 triệu+", l: "Khách hàng tin dùng" },
];

export const HERO_STATS_MOBILE = [
  { v: "33+", l: "Năm phát triển" },
  { v: "587", l: "Điểm giao dịch" },
  { v: "248", l: "Việc đang tuyển" },
];

export const STEPS = [
  { t: "Nộp hồ sơ", d: "Chỉ cần CV, không cần tạo tài khoản – xong trong 3 phút.", time: "~3 phút" },
  { t: "Sàng lọc & kiểm tra", d: "Đánh giá hồ sơ và bài kiểm tra năng lực trực tuyến.", time: "5–7 ngày" },
  { t: "Phỏng vấn", d: "Trao đổi cùng bộ phận tuyển dụng và quản lý trực tiếp.", time: "7–10 ngày" },
  { t: "Nhận việc", d: "Nhận thư mời, hoàn thiện thủ tục và đào tạo hội nhập.", time: "3–5 ngày" },
];

export const NAV = [
  { label: "Trang chủ", href: "/", match: (p: string) => p === "/" },
  { label: "Việc làm", href: "/viec-lam", match: (p: string) => p.startsWith("/viec-lam") },
  { label: "Về SHB", href: "/ve-shb", match: (p: string) => p.startsWith("/ve-shb") },
  { label: "Ứng tuyển", href: "/thong-tin-ung-vien", match: (p: string) => p.startsWith("/thong-tin-ung-vien") },
];

export const FOOTER_COLS: { t: string; links: { label: string; href: string }[] }[] = [
  {
    t: "Về SHB",
    links: [
      { label: "Giới thiệu chung", href: "/ve-shb" },
      { label: "Tầm nhìn & Sứ mệnh", href: "/ve-shb#tam-nhin" },
      { label: "Giải thưởng", href: "/ve-shb#giai-thuong" },
      { label: "Văn hoá doanh nghiệp", href: "/ve-shb#gia-tri" },
    ],
  },
  {
    t: "Cơ hội nghề nghiệp",
    links: [
      { label: "Việc làm mới nhất", href: "/viec-lam" },
      { label: "Management Trainee", href: "/viec-lam?q=Management+Trainee" },
      { label: "Thực tập sinh", href: "/viec-lam?q=Th%E1%BB%B1c+t%E1%BA%ADp+sinh" },
      { label: "Việc làm theo khu vực", href: "/#regions" },
    ],
  },
  {
    t: "Hỗ trợ ứng viên",
    links: [
      { label: "Hướng dẫn ứng tuyển", href: "/#process" },
      { label: "Gửi hồ sơ vào kho ứng viên", href: "/thong-tin-ung-vien" },
      { label: "Câu hỏi thường gặp", href: "#camie" },
      { label: "Liên hệ", href: "#contact" },
    ],
  },
];

/** TODO(SHB): link Facebook / LinkedIn chính thức – SHB chưa gửi. Để null thì nút hiện toast "chờ SHB gửi link". */
export const SOCIAL = { facebook: null as string | null, linkedin: null as string | null };
/** TODO(SHB): URL trang "Xem tất cả tin tức" trên shb.com.vn – chưa có. */
export const NEWS_ALL_URL: string | null = null;

/* ---------- Về SHB ---------- */

export const ABOUT_STATS = [
  { n: "1993", l: "Năm thành lập" },
  { n: "10.200+", l: "Cán bộ nhân viên" },
  { n: "#1", l: "Ngành ngân hàng do người đi làm bình chọn 2026" },
  { n: "2035", l: "Tầm nhìn dẫn đầu khu vực" },
];

export const VISION_MISSION = [
  {
    n: "01",
    k: "Tầm nhìn",
    y: "Định hướng đến năm 2035",
    wm: "2035",
    icon: "eye" as const,
    // phần trong [[ ]] được tô highlight (marker cam)
    q: "Trở thành Ngân hàng bán lẻ hiện đại, [[Ngân hàng xanh]] và [[Ngân hàng số]] thuộc nhóm dẫn đầu của khu vực vào năm 2035.",
    tags: ["Bán lẻ hiện đại", "Ngân hàng xanh", "Ngân hàng số"],
  },
  {
    n: "02",
    k: "Sứ mệnh",
    y: "Cam kết với khách hàng",
    wm: "“",
    icon: "heart" as const,
    q: "Trở thành điểm đến hàng đầu cung cấp các giải pháp tài chính đáng tin cậy, lấy [[sự thấu hiểu]] và [[lòng nhân ái]] làm trọng tâm trong mọi hành trình của khách hàng.",
    tags: ["Đáng tin cậy", "Thấu hiểu", "Nhân ái"],
  },
];

export const VALUES: { t: string; d: string }[] = [
  {
    t: "TÂM",
    d: "Chữ TÂM là TRÁI TIM, là trung tâm, cốt lõi của sự sống, là phẩm chất hàng đầu. Người SHB suy nghĩ và hành động xuất phát từ triết lý “lấy TÂM làm gốc”, trọn Tâm cống hiến cho cổ đông, đối tác, khách hàng, CBNV và cộng đồng.",
  },
  {
    t: "TIN",
    d: "Chữ TIN là LÒNG TIN, NIỀM TIN và cao nhất là ĐỨC TIN vào một mục tiêu đã xác định. Người SHB tự tin vào bản lĩnh, năng lực bản thân, tin tưởng vào tầm nhìn của HĐQT và Ban lãnh đạo, vững tin vào sứ mệnh của tổ chức.",
  },
  {
    t: "TÍN",
    d: "Chữ TÍN là UY TÍN, yếu tố cốt lõi trong quan hệ giữa người với người. Người SHB hành động với chữ TÍN đặt lên hàng đầu, từ đó xác lập, gìn giữ và củng cố uy tín của SHB trên thị trường tài chính.",
  },
  {
    t: "TRI",
    d: "Chữ TRI là TRI THỨC, bao gồm hiểu biết, kỹ năng, kinh nghiệm nhờ tích luỹ, học hỏi. Người SHB nỗ lực trau dồi tri thức, nâng cao trình độ, hướng tới đẳng cấp quốc tế để thành công trong thời đại số.",
  },
  // TODO(SHB): nội dung chữ TRÍ chưa có – Figma đang lặp lại nội dung chữ TRI.
  { t: "TRÍ", d: "Chữ TRÍ là TRÍ TUỆ [nội dung chờ SHB cập nhật]." },
  {
    t: "TẦM",
    d: "Chữ TẦM là TẦM VÓC, thể hiện ở khả năng tạo ra chuẩn mực mới và đạt thành tựu vượt bậc. Người SHB kiên định với mục tiêu chung, nhìn xa trông rộng để định hướng tương lai cho SHB và cho sự phát triển của đất nước.",
  },
];

/** TODO(SHB): logo giải thưởng độ phân giải cao (file hiện tại ~200 px). */
export const AWARD_LOGOS = [
  { n: "ICA", y: "Innovative Choice Awards 2024", img: "/images/awards/ica-2024.png" },
  { n: "Best Places to Work", y: "Vietnam 100 · 2026", img: "/images/awards/best-places-to-work-2026.png" },
  { n: "HR Asia", y: "Best Companies to Work for in Asia", img: "/images/awards/hr-asia.png" },
  { n: "Happiness at Work", y: "Anphabe", img: "/images/awards/happiness-at-work.png" },
  { n: "Enterprise of Choice", y: "Winner 2025 · CareerViet", img: "/images/awards/enterprise-of-choice-2025.png" },
];

export const JOB_SECTIONS = [
  {
    t: "Mô tả công việc",
    body: "• Tư vấn, giới thiệu sản phẩm dịch vụ ngân hàng tới khách hàng.\n• Phát triển và chăm sóc danh mục khách hàng hiện hữu.\n• Phối hợp xử lý hồ sơ, giao dịch của khách hàng.",
  },
  { t: "Yêu cầu ứng viên", body: "• Tốt nghiệp Đại học chuyên ngành Tài chính, Ngân hàng, Kinh tế.\n• Kỹ năng giao tiếp, đàm phán tốt.\n• Năng động, chịu được áp lực công việc." },
  { t: "Quyền lợi", body: "• Thu nhập cạnh tranh, lương tháng 13 và thưởng theo hiệu quả.\n• Đào tạo hội nhập và chuyên sâu.\n• Lộ trình thăng tiến rõ ràng, bảo hiểm sức khoẻ." },
];

/* ---------- news ---------- */

export type Article = { slug: string; t: string; k: string; d: string; img: string; desc: string; url: string; body: string };

// 6 tin SHB gửi (12/2026). Trang đọc trong portal chỉ có tóm tắt – TODO(SHB): toàn văn bài viết.
const SUMMARY_NOTE = "[Đây là phần tóm tắt. Toàn văn bài viết được đăng trên website SHB – bấm “Đọc bài gốc trên SHB.com.vn” để xem đầy đủ.]";
const news = (a: Omit<Article, "body">): Article => ({ ...a, body: `${a.desc}\n\n${SUMMARY_NOTE}` });

export const ARTICLES: Article[] = [
  news({
    slug: "khoi-cong-tru-so-chinh",
    t: "SHB khởi công trụ sở chính tại lõi Thủ đô năm 2026",
    k: "Tin SHB",
    d: "12/2026",
    img: "/images/news/01-khoi-cong-tru-so.jpg",
    desc: "Ngày 13/12/2026, SHB tổ chức Lễ khởi công xây dựng Trụ sở chính tại số 31-33-35 Lý Thường Kiệt (Cửa Nam, Hà Nội), kiến tạo điểm nhấn kiến trúc giao thoa bản sắc Việt và tinh thần thời đại",
    url: "https://www.shb.com.vn/shb-khoi-cong-tru-so-chinh-tai-loi-thu-do-kien-tao-diem-nhan-kien-truc-giao-thoa-ban-sac-viet-va-tinh-than-thoi-dai/",
  }),
  news({
    slug: "noi-lam-viec-tot-nhat-2026",
    t: "SHB dẫn đầu ngành ngân hàng tại bảng xếp hạng Nơi làm việc tốt nhất Việt Nam 2026",
    k: "Giải thưởng",
    d: "11/2026",
    img: "/images/news/02-best-places-to-work-2026.jpg",
    desc: "SHB lần đầu tiên vươn lên vị trí số 1 ngành Ngân hàng trong Khối Doanh nghiệp vừa, đồng thời thuộc TOP 30 trong danh sách 100 Nơi Làm Việc Tốt Nhất Việt Nam 2026 cùng nhóm.",
    url: "https://www.shb.com.vn/shb-dan-dau-nganh-ngan-hang-tai-bang-xep-hang-noi-lam-viec-tot-nhat-viet-nam-2026/",
  }),
  // TODO(SHB): xác nhận thumbnail Forbes đúng bài
  news({
    slug: "forbes-top-10-thuong-hieu-2026",
    t: "SHB được Forbes Việt Nam vinh danh trong Top 10 thương hiệu dẫn đầu năm 2026",
    k: "Giải thưởng",
    d: "11/2026",
    img: "/images/news/03-forbes-top10-thuong-hieu.jpg",
    desc: "SHB góp mặt trong Top 10 với giá trị thương hiệu 836 triệu USD đánh dấu hành trình 33 năm xây dựng và phát triển đồng thời phản ánh vị thế ngày càng rõ nét của Ngân hàng.",
    url: "https://www.shb.com.vn/shb-duoc-forbes-viet-nam-vinh-danh-trong-top-10-thuong-hieu-dan-dau-nam-2026/",
  }),
  news({
    slug: "global-finance-tai-tro-ben-vung",
    t: "SHB liên tiếp được Global Finance vinh danh Ngân hàng có hoạt động tài trợ bền vững tốt nhất Việt Nam",
    k: "Giải thưởng",
    d: "08/2026",
    img: "/images/news/04-global-finance-ben-vung.jpg",
    desc: "Đây là năm thứ tư liên tiếp SHB nhận được giải thưởng uy tín này, khẳng định những nỗ lực của Ngân hàng trong việc phát triển các giải pháp tài chính bền vững, đồng hành cùng mục tiêu tăng trưởng xanh quốc gia.",
    url: "https://www.shb.com.vn/shb-nam-thu-tu-lien-tiep-duoc-global-finance-vinh-danh-ngan-hang-co-hoat-dong-tai-tro-ben-vung-tot-nhat-viet-nam/",
  }),
  news({
    slug: "vietnam-ai-innovation-challenge-2026",
    t: "SHB đồng hành cùng Vietnam AI Innovation Challenge 2026",
    k: "Cộng đồng",
    d: "07/2026",
    img: "/images/news/05-ai-innovation-challenge.jpg",
    desc: "Vietnam AI Innovation Challenge 2026 là một trong những chương trình tiếp theo trên hành trình kiến tạo các giá trị bền vững cho cộng đồng và đất nước của SHB.",
    url: "https://www.shb.com.vn/shb-dong-hanh-cung-vietnam-ai-innovation-challenge-2026-chung-tay-kien-tao-nguon-nhan-luc-ai-cho-tuong-lai-dat-nuoc/",
  }),
  news({
    slug: "top-10-ngan-hang-uy-tin-2026",
    t: "SHB được vinh danh trong Top 10 Ngân hàng thương mại Việt Nam uy tín năm 2026 và Top 200 doanh nghiệp lớn nhất Đông Nam Á",
    k: "Giải thưởng",
    d: "07/2026",
    img: "/images/news/06-top10-uy-tin-fortune-sea.jpg",
    desc: "Liên tiếp được vinh danh tại các bảng xếp hạng uy tín cùng giải thưởng danh giá trong nước và quốc tế, SHB tiếp tục khẳng định vị thế, uy tín và năng lực cạnh tranh của một định chế tài chính hàng đầu Việt Nam.",
    url: "https://www.shb.com.vn/shb-duoc-vinh-danh-trong-top-10-ngan-hang-thuong-mai-viet-nam-uy-tin-nam-2026-va-top-200-doanh-nghiep-lon-nhat-dong-nam-a-cua-fortune/",
  }),
];

export const NEWS_CATEGORIES = ["Tất cả", "Tin SHB", "Giải thưởng", "Cộng đồng"];

export const articleExcerpt = (a: Article) => a.body.split("\n\n")[0];
export const articleParas = (a: Article) => a.body.split("\n\n").slice(1);
export const readTime = (a: Article) => `${Math.max(2, Math.round(a.body.length / 600) + 1)} phút đọc`;

/* ---------- validation ---------- */

export const RE = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^0\d{9}$/,
  dob: /^(0?[1-9]|[12][0-9]|3[01])\/(0?[1-9]|1[0-2])\/(19|20)\d\d$/,
};
export const cleanPhone = (p: string) => p.replace(/[\s.]/g, "");
