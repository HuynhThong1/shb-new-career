// Prototype content for the SHB Careers portal.
// Jobs and articles are sample data – replace with the real CMS / ATS feed.

import type { IconName } from "@/components/ui/icons";

export const IMG = {
  logo: "/images/shb-logo.png",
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

export const BENEFITS: { icon: IconName; t: string; d: string }[] = [
  { icon: "trendUp", t: "Lộ trình thăng tiến rõ ràng", d: "Khung năng lực minh bạch, đánh giá định kỳ và luân chuyển nội bộ." },
  { icon: "graduation", t: "Đào tạo bài bản", d: "Chương trình hội nhập, đào tạo chuyên sâu và phát triển lãnh đạo." },
  { icon: "wallet", t: "Thu nhập cạnh tranh", d: "Lương, thưởng gắn với hiệu quả công việc." },
  { icon: "heartPulse", t: "Chăm sóc toàn diện", d: "Bảo hiểm sức khoẻ, hoạt động gắn kết và cân bằng cuộc sống." },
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

export const FOOTER_COLS: { t: string; links: { label: string; href: string }[] }[] = [
  {
    t: "Về SHB",
    links: [
      { label: "Giới thiệu chung", href: "/#why" },
      { label: "Tầm nhìn & Sứ mệnh", href: "/#why" },
      { label: "Giải thưởng", href: "/#news" },
      { label: "Văn hoá doanh nghiệp", href: "/#why" },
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
      { label: "Gửi hồ sơ vào kho ứng viên", href: "/kho-ung-vien" },
      { label: "Câu hỏi thường gặp", href: "#camie" },
      { label: "Liên hệ", href: "#contact" },
    ],
  },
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

export type Article = { slug: string; t: string; k: string; d: string; img: string; body: string };

export const ARTICLES: Article[] = [
  {
    slug: "the-banker-ngan-hang-cua-nam-2025",
    t: "SHB được The Banker vinh danh “Ngân hàng của năm 2025”",
    k: "Giải thưởng",
    d: "03/12/2025",
    img: IMG.award,
    body: "Tại lễ trao giải ở London, tạp chí The Banker đã vinh danh SHB là “Ngân hàng của năm 2025” tại Việt Nam.\n\nGiải thưởng ghi nhận nỗ lực chuyển đổi số, quản trị rủi ro và tăng trưởng bền vững của SHB. Đây cũng là động lực để đội ngũ hơn 10.200 cán bộ nhân viên tiếp tục mang đến trải nghiệm tốt nhất cho khách hàng.\n\n[Nội dung mẫu – cập nhật theo thông cáo chính thức của SHB]",
  },
  {
    slug: "dao-tao-hoi-nhap-300-nhan-su-moi",
    t: "Khởi động chương trình đào tạo hội nhập cho 300 nhân sự mới",
    k: "Đào tạo",
    d: "15/11/2026",
    img: IMG.training,
    body: "Chương trình hội nhập kéo dài 4 tuần giúp nhân sự mới nắm vững sản phẩm, quy trình nghiệp vụ và văn hoá SHB.\n\nMỗi học viên được kèm cặp bởi một người hướng dẫn trực tiếp và có lộ trình phát triển rõ ràng ngay từ tháng đầu tiên.\n\n[Nội dung mẫu]",
  },
  {
    slug: "tet-am-hoc-sinh-vung-cao",
    t: "Người SHB chung tay mang Tết ấm đến học sinh vùng cao",
    k: "Cộng đồng",
    d: "20/01/2026",
    img: IMG.culture,
    body: "Các tình nguyện viên SHB đã trao quà Tết, áo ấm và học bổng cho học sinh tại các điểm trường vùng cao.\n\nHoạt động nằm trong chuỗi chương trình cộng đồng thường niên do cán bộ nhân viên SHB chủ động khởi xướng.\n\n[Nội dung mẫu]",
  },
  {
    slug: "3-nam-tu-giao-dich-vien-len-truong-nhom",
    t: "“3 năm tại SHB, tôi đi từ giao dịch viên lên trưởng nhóm”",
    k: "Văn hoá",
    d: "08/10/2026",
    img: IMG.woman,
    body: "Chị Lê Minh Hằng chia sẻ hành trình 3 năm phát triển tại SHB, từ quầy giao dịch đến vị trí trưởng nhóm quan hệ khách hàng.\n\nTheo chị, điều quan trọng nhất là được giao việc thật, được hướng dẫn tận tình và có lộ trình rõ ràng để thử sức ở vị trí mới.\n\n[Nội dung mẫu – cập nhật theo bài viết chính thức của SHB]",
  },
  {
    slug: "management-trainee-2026",
    t: "Management Trainee 2026: hành trình 12 tháng của thế hệ lãnh đạo trẻ",
    k: "Đào tạo",
    d: "22/09/2026",
    img: IMG.hq,
    body: "Chương trình Management Trainee giúp các bạn trẻ luân chuyển qua nhiều khối nghiệp vụ trong 12 tháng, có người hướng dẫn là lãnh đạo cấp cao.\n\nSau chương trình, học viên được bố trí vào vị trí phù hợp với năng lực và định hướng phát triển của mình.\n\n[Nội dung mẫu – cập nhật theo thông tin chính thức của SHB]",
  },
  {
    slug: "ngay-hoi-gia-dinh-shb-2026",
    t: "Ngày hội gia đình SHB 2026 gắn kết hàng nghìn cán bộ nhân viên",
    k: "Cộng đồng",
    d: "30/08/2026",
    img: IMG.hn,
    body: "Ngày hội gia đình SHB là dịp để cán bộ nhân viên cùng người thân tham gia các hoạt động thể thao, văn nghệ và trò chơi tập thể.\n\nSự kiện được tổ chức đồng thời tại nhiều tỉnh thành, lan toả tinh thần gắn kết của người SHB.\n\n[Nội dung mẫu – cập nhật theo thông tin chính thức của SHB]",
  },
];

export const NEWS_CATEGORIES = ["Tất cả", "Giải thưởng", "Đào tạo", "Cộng đồng", "Văn hoá"];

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
