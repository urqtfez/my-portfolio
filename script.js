// Bilingual Translations (TH / EN)
const TRANSLATIONS = {
  th: {
    page_title: 'ชุติมนต์ อุดมวิทิต | พอร์ตโฟลิโอ',
    nav_about: 'เกี่ยวกับ',
    nav_projects: 'ผลงาน',
    nav_skills: 'ทักษะ',
    nav_contact: 'ติดต่อ',
    nav_resume: 'เรซูเม่ (PDF)',
    hero_badge: 'ผู้สมัครสหกิจศึกษา',
    hero_name: 'ชุติมนต์ อุดมวิทิต',
    hero_desc: 'นักศึกษาสาขาคณิตศาสตร์วิทยาการคอมพิวเตอร์ มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ (มจพ.) สนใจด้านระบบฐานข้อมูล การวิเคราะห์ข้อมูล การพัฒนาซอฟต์แวร์ และการดูแลระบบไอที',
    btn_projects: 'ดูผลงานทั้งหมด',
    btn_resume: 'ดาวน์โหลดเรซูเม่',
    about_title: 'เกี่ยวกับและการศึกษา',
    profile_heading: 'ประวัติโดยย่อ',
    profile_desc: 'มีความรับผิดชอบ ใส่ใจรายละเอียด และพร้อมเรียนรู้สิ่งใหม่ ๆ มุ่งเน้นการเติบโตในสายงาน Data Analytics, ระบบฐานข้อมูล, พัฒนาซอฟต์แวร์ และ IT Support มีประสบการณ์จากโครงงานด้านฐานข้อมูลเชิงสัมพันธ์ ระบบ POS เดสก์ท็อป ต้นแบบเว็บใน Figma และแล็บเครือข่ายลินุกซ์',
    edu_heading: 'การศึกษา',
    edu_school: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ (KMUTNB)',
    edu_period: '2024 – ปัจจุบัน',
    edu_degree: 'วิทยาศาสตรบัณฑิต สาขาคณิตศาสตร์เชิงวิทยาการคอมพิวเตอร์ (MC) | GPA: 3.11',
    edu_course_label: 'รายวิชาที่เกี่ยวข้อง:',
    edu_course_list: 'ระบบการจัดการฐานข้อมูล, การออกแบบและวิเคราะห์อัลกอริทึม, การสื่อสารข้อมูลและเครือข่าย, การเขียนโปรแกรมเชิงวัตถุ, คณิตศาสตร์ไม่ต่อเนื่องและทฤษฎีกราฟ, ปัญญาประดิษฐ์เชิงคำนวณและวิทยาการข้อมูล',
    projects_title: 'ผลงานเด่น (Selected Projects)',
    filter_all: 'ทั้งหมด',
    filter_data: 'ข้อมูล & ฐานข้อมูล',
    filter_uiux: 'UI/UX & ระบบ',
    filter_dev: 'พัฒนาเว็บ & เครือข่าย',
    roles_label: 'หน้าที่ / สิ่งที่รับผิดชอบ',
    p1_meta: 'โครงงานด้านฐานข้อมูลและการจัดการข้อมูล',
    p1_title: 'ระบบบริหารจัดการข้อมูลร้านบุฟเฟ่ต์ปิ้งย่างเกาหลี',
    p1_desc: 'ออกแบบและวางโครงสร้างฐานข้อมูลเชิงสัมพันธ์ (Relational Database) แบบ Normalized เพื่อจัดเก็บและบริหารจัดการข้อมูลหลักของร้าน ครอบคลุมการจองโต๊ะ แพ็กเกจบุฟเฟ่ต์และการคิดเงิน สต็อกวัตถุดิบ และบันทึกยอดขายประจำวัน',
    p1_r1: 'วิเคราะห์โครงสร้างข้อมูลและออกแบบตารางฐานข้อมูล (Schema / Normalization)',
    p1_r2: 'เขียนคำสั่ง SQL เพื่อดึง กรอง และสรุปข้อมูลจากหลายตาราง',
    p1_r3: 'วางโครงสร้างติดตามสต็อกคงเหลือและรายงานสรุปยอดขายประจำวัน',
    p2_meta: 'โครงงานกลุ่ม (Sec2_Group5)',
    p2_title: 'ระบบบริหารจัดการจุดขาย (CatShopDB / POS)',
    p2_desc: 'พัฒนาแอปพลิเคชันระบบจุดขาย (POS) บนเดสก์ท็อปด้วย C# (Windows Forms) เชื่อมต่อฐานข้อมูล SQL Server ผ่าน EF Core และ LINQ เพื่อบริหารคลังสินค้า รายการขาย และลูกค้า พร้อมออกใบเสร็จ PDF อัตโนมัติด้วย iText7',
    p2_r1: 'ร่วมออกแบบและพัฒนาหน้าต่างการทำงานบน C# Windows Forms',
    p2_r2: 'เชื่อมต่อและจัดการข้อมูลสินค้า/รายการขายกับ SQL Server ด้วย EF Core และ LINQ',
    p2_r3: 'พัฒนาระบบดึงข้อมูลมาสร้างใบเสร็จ PDF อัตโนมัติด้วย iText7',
    p3_meta: 'โครงงานรายวิชา (รพ.มหาราชนครราชสีมา)',
    p3_title: 'ต้นแบบพอร์ทัลเว็บระบบสารสนเทศโรงพยาบาล (HIS)',
    p3_desc: 'วิเคราะห์ความต้องการผู้ใช้งานและลำดับการไหลของข้อมูล (Data Workflow) เพื่อออกแบบต้นแบบหน้าจอ UI/UX ใน Figma ครอบคลุมการลงทะเบียนผู้ป่วย สถานีแพทย์/พยาบาล E-ordering การดูภาพ DICOM และการคิดเงิน',
    p3_r1: 'วิเคราะห์ความต้องการระบบและโฟลว์การทำงานของแต่ละแผนก',
    p3_r2: 'ออกแบบหน้าจอ UI/UX และคอมโพเนนต์แบบ Auto-layout ใน Figma',
    p3_r3: 'เชื่อมโยงขั้นตอนการบันทึกและตรวจสอบข้อมูลตั้งแต่ลงทะเบียนจนชำระเงิน',
    p4_meta: 'วิชา Data Communications & Networking',
    p4_title: 'แล็บเว็บเซิร์ฟเวอร์ลินุกซ์และการวิเคราะห์แพ็กเก็ต',
    p4_desc: 'จำลองสภาพแวดล้อมเว็บเซิร์ฟเวอร์โดยติดตั้ง Nginx บน Ubuntu Server ภายใน VMware Workstation Pro และใช้ Wireshark ดักจับวิเคราะห์แพ็กเก็ตเครือข่ายจริงเพื่อตรวจสอบการเชื่อมต่อ',
    p4_r1: 'ติดตั้งเครื่องเสมือน (VM) และตั้งค่า Nginx บน Ubuntu Server',
    p4_r2: 'ดักจับทราฟฟิกเครือข่ายด้วย Wireshark เพื่อตรวจสอบโปรโตคอล',
    p4_r3: 'วิเคราะห์ล็อกแพ็กเก็ตเพื่อทำความเข้าใจรูปแบบการสื่อสารและปัญหาเครือข่าย',
    p5_meta: 'โครงงานเดี่ยว / ผลงานส่วนตัว',
    p5_title: 'เกมจับคู่ความจำบนเว็บ (Memory Matching Game)',
    p5_desc: 'พัฒนาเกมจับคู่ความจำที่เล่นผ่านเว็บเบราว์เซอร์ได้โดยตรง ออกแบบให้รองรับหน้าจอหลากหลายขนาด (Responsive Layout) พร้อมแอนิเมชัน CSS และเผยแพร่บน GitHub Pages',
    p5_r1: 'ออกแบบหน้าตาและโครงสร้างเว็บด้วย HTML และ CSS',
    p5_r2: 'สร้างแอนิเมชันการพลิกการ์ดและการแสดงผลโต้ตอบกับผู้เล่น',
    p5_r3: 'อัปโหลดและเผยแพร่เว็บไซต์ผ่าน GitHub Pages',
    skills_title: 'ทักษะทางเทคนิค (Technical Skills)',
    skill_cat1_title: 'ข้อมูลและ AI',
    skill_cat1_desc: 'Python (Pandas, NumPy, Matplotlib), SQL, Microsoft Excel, การวิเคราะห์ข้อมูล, Data Visualization, คณิตศาสตร์เบื้องต้นสำหรับ AI',
    skill_cat2_title: 'พัฒนาเว็บและแอปพลิเคชัน',
    skill_cat3_title: 'ฐานข้อมูลและเครื่องมือ',
    contact_title: 'ติดต่อ',
    contact_sub: 'เปิดรับโอกาสสหกิจศึกษาในพื้นที่กรุงเทพมหานคร',
    resume_href: 'resume.pdf'
  },
  en: {
    page_title: 'Chutimon Udomvitid | Portfolio',
    nav_about: 'About',
    nav_projects: 'Projects',
    nav_skills: 'Skills',
    nav_contact: 'Contact',
    nav_resume: 'Resume (PDF)',
    hero_badge: 'Cooperative Education Candidate',
    hero_name: 'CHUTIMON UDOMVITID',
    hero_desc: "Mathematics with Computer Science student at King Mongkut's University of Technology North Bangkok (KMUTNB). Interested in database systems, data analysis, software development, and IT support.",
    btn_projects: 'View Projects',
    btn_resume: 'Download Resume',
    about_title: 'About & Education',
    profile_heading: 'Profile',
    profile_desc: 'Responsible and detail-oriented student eager to grow in Data Analytics, database management, software development, and IT support, with hands-on work in relational databases, desktop POS apps, Figma prototypes, and Linux networking labs.',
    edu_heading: 'Education',
    edu_school: "King Mongkut's University of Technology North Bangkok (KMUTNB)",
    edu_period: '2024 – Present',
    edu_degree: 'B.Sc. in Mathematics with Computer Science (MC) | GPA: 3.11',
    edu_course_label: 'Relevant Coursework:',
    edu_course_list: 'Database Management Systems, Design & Analysis of Algorithms, Data Communications & Networking, OOP, Discrete Math & Graph Theory, Computational Intelligence & Data Science',
    projects_title: 'Selected Projects',
    filter_all: 'All',
    filter_data: 'Data & Database',
    filter_uiux: 'UI/UX & Systems',
    filter_dev: 'Dev & Network',
    roles_label: 'Key Responsibilities',
    p1_meta: 'Database & Data Project',
    p1_title: 'Korean BBQ Buffet Data Management System',
    p1_desc: 'Designed and structured a normalized relational database to manage table bookings, buffet package billing, meat and side-dish inventory, and daily sales records for multi-table SQL queries and summary reporting.',
    p1_r1: 'Analyzed data requirements and designed normalized database schemas',
    p1_r2: 'Wrote SQL queries to join, filter, and aggregate multi-table records',
    p1_r3: 'Structured stock-depletion checks and daily revenue summary reports',
    p2_meta: 'Team Project (Sec2_Group5)',
    p2_title: 'CatShopDB / POS Management System',
    p2_desc: 'Built a desktop POS application using C# Windows Forms with SQL Server, EF Core, and LINQ for inventory, sales, and customers, plus automated PDF receipts via iText7.',
    p2_r1: 'Co-designed and built Windows Forms UI workflows in C#',
    p2_r2: 'Integrated inventory and sales operations with SQL Server via EF Core and LINQ',
    p2_r3: 'Implemented automated PDF receipt generation using iText7',
    p3_meta: 'Course Project (Maharat Nakhon Ratchasima Hospital)',
    p3_title: 'HIS Web Portal Prototype',
    p3_desc: 'Analyzed user requirements and data workflows to prototype Figma UI/UX screens covering registration, physician/nurse stations, E-ordering, DICOM review, and billing.',
    p3_r1: 'Mapped system requirements and department-level workflows',
    p3_r2: 'Designed UI/UX screens and Auto-layout components in Figma',
    p3_r3: 'Connected data-entry and verification steps from check-in to billing',
    p4_meta: 'Data Communications & Networking',
    p4_title: 'Linux Web Server & Packet Analysis Lab',
    p4_desc: 'Configured Nginx on Ubuntu Server inside VMware Workstation Pro and captured live traffic with Wireshark to inspect connectivity and protocol behavior.',
    p4_r1: 'Provisioned a VM and configured Nginx on Ubuntu Server',
    p4_r2: 'Captured live network traffic in Wireshark to verify protocols',
    p4_r3: 'Analyzed packet logs to diagnose communication and routing issues',
    p5_meta: 'Individual / Personal Project',
    p5_title: 'Memory Matching Game',
    p5_desc: 'Developed a responsive browser-based memory game with custom CSS animations and deployed it on GitHub Pages.',
    p5_r1: 'Built responsive layouts and styling with HTML and CSS',
    p5_r2: 'Created card-flip animations and interactive game states',
    p5_r3: 'Published and hosted the site via GitHub Pages',
    skills_title: 'Technical Skills',
    skill_cat1_title: 'Data & AI',
    skill_cat1_desc: 'Python (Pandas, NumPy, Matplotlib), SQL, Microsoft Excel, Data Analysis, Data Visualization, Intro to Math for AI',
    skill_cat2_title: 'Web & Application Dev',
    skill_cat3_title: 'Databases & Tools',
    contact_title: 'Contact',
    contact_sub: 'Open to Cooperative Education opportunities in Bangkok.',
    resume_href: 'resume.pdf'
  }
};

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.th;
  document.documentElement.lang = lang;
  localStorage.setItem('portfolio_lang', lang);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      if (el.tagName === 'TITLE') {
        document.title = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.getAttribute('data-i18n-alt');
    if (dict[key] !== undefined) el.alt = dict[key];
  });

  document.querySelectorAll('[data-resume-link]').forEach((link) => {
    if (dict.resume_href) link.setAttribute('href', dict.resume_href);
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
});

const savedLang = localStorage.getItem('portfolio_lang');
applyLanguage(savedLang === 'en' ? 'en' : 'th');

// Category Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.getAttribute('data-filter');

    projectCards.forEach((card) => {
      const categories = card.getAttribute('data-category').split(' ');
      if (filter === 'all' || categories.includes(filter)) {
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });
  });
});

// Project Carousels (Arrows + Dots navigation)
document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const images = carousel.querySelectorAll('.carousel-track img');
  const prevBtn = carousel.querySelector('.prev');
  const nextBtn = carousel.querySelector('.next');
  const dotsContainer = carousel.querySelector('.carousel-dots');
  let current = 0;

  if (images.length === 0) return;

  images.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot' + (index === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${index + 1}`);
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.carousel-dot');

  function goToSlide(index) {
    images[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + images.length) % images.length;
    images[current].classList.add('active');
    dots[current].classList.add('active');
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(current + 1));
});