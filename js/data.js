/* ==========================================================================
   CV-GROUNDED BILINGUAL DATA (VI / EN) — ZERO INVENTED INFORMATION
   ========================================================================== */

// Set true to lock the UI in Read-Only mode (hides all upload/edit/delete controls for visitors)
window.PORTFOLIO_LOCKED = true;

window.PORTFOLIO_DATA = {
  // Optional static media paths inside assets/ if you want bundled photos/CV for all visitors
  staticMedia: {
    avatar: "assets/avatar.jpg",
    cvFile: null, // e.g. { name: "CV_Nguyen_Mai_Anh.pdf", type: "application/pdf", dataUrl: "assets/CV_Nguyen_Mai_Anh.pdf" }
    experiences: {
      "exp-isc": [
        "assets/photos/exp-isc/01.jpg",
        "assets/photos/exp-isc/02.jpg",
        "assets/photos/exp-isc/03.jpg",
        "assets/photos/exp-isc/04.webp",
        "assets/photos/exp-isc/05.jpg",
        "assets/photos/exp-isc/06.jpg",
        "assets/photos/exp-isc/07.jpg",
        "assets/photos/exp-isc/08.jpg"
      ],
      "exp-tia19": [
        "assets/photos/exp-tia19/01.webp",
        "assets/photos/exp-tia19/02.webp",
        "assets/photos/exp-tia19/03.webp",
        "assets/photos/exp-tia19/04.webp",
        "assets/photos/exp-tia19/05.jpg",
        "assets/photos/exp-tia19/06.jpg",
        "assets/photos/exp-tia19/07.jpg",
        "assets/photos/exp-tia19/08.jpg"
      ],
      "exp-mc": [
        "assets/photos/exp-mc/01.webp",
        "assets/photos/exp-mc/02.webp",
        "assets/photos/exp-mc/03.jpg",
        "assets/photos/exp-mc/04.webp"
      ],
      "exp-chao06": [
        "assets/photos/exp-chao06/01.webp",
        "assets/photos/exp-chao06/02.webp",
        "assets/photos/exp-chao06/03.webp",
        "assets/photos/exp-chao06/04.webp",
        "assets/photos/exp-chao06/05.webp",
        "assets/photos/exp-chao06/06.webp",
        "assets/photos/exp-chao06/07.webp",
        "assets/photos/exp-chao06/08.webp",
        "assets/photos/exp-chao06/09.png",
        "assets/photos/exp-chao06/10.webp",
        "assets/photos/exp-chao06/11.webp",
        "assets/photos/exp-chao06/12.png"
      ],
      "exp-peekabook": [
        "assets/photos/exp-peekabook/01.jpg",
        "assets/photos/exp-peekabook/02.jpg",
        "assets/photos/exp-peekabook/03.jpg",
        "assets/photos/exp-peekabook/04.webp",
        "assets/photos/exp-peekabook/05.webp",
        "assets/photos/exp-peekabook/06.webp"
      ],
      "exp-emci": [
        "assets/photos/exp-emci/01.webp",
        "assets/photos/exp-emci/02.jpg",
        "assets/photos/exp-emci/03.jpg",
        "assets/photos/exp-emci/04.jpg"
      ]
    }
  },
  profile: {
    name: "NGUYỄN MAI ANH",
    phone: "0337811516",
    email: "ngmaianh0101@gmail.com",
    location: "Hai Bà Trưng, Hà Nội",
    ielts: "IELTS 7.5"
  },

  i18n: {
    vi: {
      pageTitle: "Nguyễn Mai Anh | Marketing Intern Portfolio — Super Mario World",
      metaDesc: "Portfolio cá nhân của Nguyễn Mai Anh — Sinh viên năm 2 ngành Digital Marketing, Trường Đại học Ngoại Thương Hà Nội, tìm kiếm vị trí Thực tập sinh Marketing.",
      a11y: {
        skip: "Chuyển tới nội dung chính"
      },
      intro: {
        kicker: "CHUẨN BỊ VÀO GAME",
        title: "Vượt thử thách, mở hồ sơ",
        subtitle: "Portfolio của Nguyễn Mai Anh được thiết kế như một hành trình Super Mario: bấm vào từng ống xanh bên dưới để điều khiển nhân vật nhảy vào khám phá từng phần hồ sơ, hoặc mở khóa toàn bộ để xem nhanh.",
        hudLabel: "Đã mở",
        p1: "Hồ sơ & Game",
        p2: "Giới thiệu",
        p3: "Học vấn",
        p4: "Kỹ năng",
        p5: "Kinh nghiệm",
        p6: "Liên hệ",
        arenaHint: "Bấm vào một màn chơi để nhân vật nhảy vào ống xanh • Hoặc dùng các nút bên dưới",
        startBtn: "Bắt đầu từ World 1-1 (Hero)",
        quickBtn: "Mở khóa tất cả & Đọc nhanh",
        cvBtn: "Xem CV trực tiếp",
        bgmToggle: "Bật nhạc nền 8-bit",
        bgmToggleOn: "Nhạc nền 8-bit: ĐANG BẬT"
      },
      hud: {
        score: "ĐIỂM",
        stage: "MÀN",
        cvBtn: "CV",
        unlockAll: "Mở nhanh",
        unlockAllDone: "Đã mở hết",
        bgmOn: "Nhạc: BẬT",
        bgmOff: "Nhạc: TẮT",
        themeDark: "Hang Tối",
        themeLight: "Ban Ngày"
      },
      worlds: [
        { id: "world-1", code: "1-1", label: "Hero" },
        { id: "world-2", code: "1-2", label: "Giới thiệu" },
        { id: "world-3", code: "1-3", label: "Học vấn" },
        { id: "world-4", code: "1-4", label: "Kỹ năng" },
        { id: "world-5", code: "1-5", label: "Kinh nghiệm" },
        { id: "world-6", code: "1-6", label: "Liên hệ" }
      ],
      hero: {
        badge: "WORLD 1-1 • BẮT ĐẦU",
        school: "Sinh viên năm 2 ngành Digital Marketing • Trường Đại học Ngoại Thương Hà Nội",
        role: "THỰC TẬP SINH MARKETING",
        tagline: "Sinh viên năm 2 ngành Digital Marketing tại Trường Đại học Ngoại Thương Hà Nội, đang tìm kiếm vị trí Thực tập sinh Marketing để trau dồi kinh nghiệm và lan tỏa câu chuyện thương hiệu tới công chúng.",
        uploadPhoto: "📷 Đổi ảnh",
        startBtn: "Bắt đầu chơi & Khám phá",
        downloadCv: "Xem CV",
        contactBtn: "Liên hệ ngay"
      },
      game: {
        readyTitle: "Sẵn sàng vượt thử thách?",
        readyDesc: "Dùng phím mũi tên / A-D để chạy, Space / W để nhảy (hoặc nút trên màn hình). Qua mỗi thử thách độ khó tăng dần để mở phần tiếp theo!",
        playBtn: "Vào màn chơi!",
        controlsHint: "← → / A D: Di chuyển • Space / W: Nhảy",
        clearedTitle: "QUA MÀN!",
        clearedDesc: "Tuyệt vời! Bạn đã mở khóa phần tiếp theo.",
        nextBtn: "Đi tới phần vừa mở →",
        needCoins: "Cần thêm xu để mở Cột Cờ!"
      },
      lock: {
        title: "Màn chơi đang khóa!",
        desc: "Hoàn thành thử thách Mario của màn trước hoặc bấm nút bên dưới để vào chơi thử thách mở khóa.",
        btn: "Chơi thử thách để mở khóa"
      },
      gate: {
        stage0: "Vượt thử thách Màn 1 để mở khóa World 1-2 (Giới thiệu bản thân)!",
        playNext: "Chơi thử thách → Giới thiệu",
        stage1: "Vượt thử thách World 1-2 (có Goomba tuần tra) để mở khóa Học vấn!",
        playNext2: "Chơi thử thách → Học vấn",
        stage2: "Vượt thử thách World 1-3 (có hố nhảy & 2 Goomba) để mở khóa Kỹ năng!",
        playNext3: "Chơi thử thách → Kỹ năng",
        stage3: "Vượt thử thách World 1-4 (sàn di chuyển & chướng ngại vật bay) để mở Kinh nghiệm!",
        playNext4: "Chơi thử thách → Kinh nghiệm",
        stage4: "Chạm Cột Cờ cuối cùng (Màn thử thách cao nhất) để mở Lâu Đài Liên Hệ!",
        playNext5: "Thử thách cuối → Liên hệ 🏁"
      },
      about: {
        title: "Giới thiệu bản thân",
        subtitle: "Câu chuyện nhân vật & Định hướng Thực tập sinh Marketing",
        cardTitle: "Thông điệp từ Mai Anh",
        bio: "“Là một người ham học hỏi, có trách nhiệm và nhận thức được bản thân có năng lực liên quan tới lĩnh vực Truyền thông, Marketing, mình muốn tìm kiếm công việc để trau dồi kinh nghiệm và trải nghiệm của bản thân. Mình rất mong nhận được sự quan tâm của các công ty, doanh nghiệp có nhu cầu tìm nhân sự nhằm quảng bá hình ảnh, câu chuyện của thương hiệu tới công chúng.”",
        h1Title: "Chuyên ngành",
        h1Desc: "Digital Marketing (Năm 2) — ĐH Ngoại Thương Hà Nội",
        h2Title: "Mục tiêu",
        h2Desc: "Thực tập sinh Marketing — Quảng bá hình ảnh & câu chuyện thương hiệu",
        h3Title: "Ngoại ngữ",
        h3Desc: "IELTS 7.5 • MC song ngữ Tiếng Anh - Tiếng Việt",
        statsHeading: "CHỈ SỐ NHÂN VẬT (TỪ CV)",
        s1Label: "Vị trí tìm kiếm",
        s1Val: "Thực tập sinh Marketing",
        s2Label: "Khu vực",
        s3Label: "Chứng chỉ tiếng Anh",
        s4Label: "Kinh nghiệm trong CV",
        s4Val: "6 vai trò Truyền thông & Marketing",
        s5Label: "Kết quả ghi nhận trong CV",
        s5Val: "~70 leads/3 tuần • Video >50.000 view"
      },
      edu: {
        title: "Học vấn & Chứng chỉ",
        subtitle: "Nền tảng đào tạo và năng lực ngoại ngữ"
      },
      skills: {
        title: "Kỹ năng & Power-Ups",
        subtitle: "Chạm vào từng khối ? để bật Power-Up kỹ năng từ CV!",
        channelsTitle: "Kênh & Hoạt động thực chiến (trích từ Kinh nghiệm trong CV)"
      },
      exp: {
        title: "Kinh nghiệm làm việc (Timeline)",
        subtitle: "Mỗi kinh nghiệm đều có các ô trống để bạn thêm nhiều ảnh cùng lúc (tự động lưu & tối ưu dung lượng trên trình duyệt).",
        subtitleLocked: "Hành trình thực chiến Truyền thông, Marketing & Hoạt động ngoại khóa (từ CV).",
        galleryLabel: "Album ảnh kỷ niệm & sản phẩm",
        addPhotosBtn: "+ Thêm nhiều ảnh",
        emptySlotTitle: "Thêm ảnh",
        emptySlotSub: "Bấm để chọn"
      },
      contact: {
        title: "Liên hệ & Kết nối",
        subtitle: "Hoàn thành màn cuối! Kết nối với Mai Anh qua các kênh trong CV hoặc gửi tin nhắn.",
        directHeading: "Thông tin liên hệ (từ CV)",
        phoneLabel: "Số điện thoại",
        locLabel: "Địa chỉ",
        readyMsg: "Ham học hỏi, có trách nhiệm và sẵn sàng đồng hành cùng doanh nghiệp lan tỏa câu chuyện thương hiệu!",
        formHeading: "Gửi tin nhắn qua Warp Pipe",
        nameLabel: "Tên của bạn / Doanh nghiệp",
        namePlaceholder: "VD: Anh Minh - HR Manager",
        emailLabel: "Email liên hệ lại",
        emailPlaceholder: "hr@company.com",
        msgLabel: "Lời nhắn",
        msgPlaceholder: "Trao đổi về cơ hội Thực tập sinh Marketing...",
        sendBtn: "Mở Email & Gửi",
        copyEmail: "Copy Email",
        copied: "Đã sao chép email: ngmaianh0101@gmail.com!",
        mailOpened: "Đang mở ứng dụng email để gửi tới ngmaianh0101@gmail.com..."
      },
      footer: {
        role: "Portfolio Thực tập sinh Marketing",
        hint: "Nội dung 100% bám sát CV • Ảnh & CV tải lên được lưu cục bộ trên trình duyệt.",
        hintLocked: "Nội dung 100% bám sát CV • Super Mario Interactive Portfolio"
      },
      cvModal: {
        title: "CV Chính Thức — Nguyễn Mai Anh",
        attachBtn: "Gắn file CV (PDF/Ảnh)",
        resetBtn: "Dùng CV chuẩn",
        downloadFile: "Tải file gốc",
        print: "In / Lưu PDF"
      }
    },

    en: {
      pageTitle: "Nguyen Mai Anh | Marketing Intern Portfolio — Super Mario World",
      metaDesc: "Personal portfolio of Nguyen Mai Anh — Sophomore in Digital Marketing at Foreign Trade University Hanoi, seeking a Marketing Intern role.",
      a11y: {
        skip: "Skip to main content"
      },
      intro: {
        kicker: "GAME READY HUB",
        title: "Beat the challenge, open my profile",
        subtitle: "Nguyen Mai Anh's portfolio works like a Super Mario adventure: click any green pipe below to send the character running in and explore each section, or unlock everything for quick reading.",
        hudLabel: "Opened",
        p1: "Hero & Game",
        p2: "About Me",
        p3: "Education",
        p4: "Skills",
        p5: "Experience",
        p6: "Contact",
        arenaHint: "Click any world card to send the character into its pipe • Or choose an action below",
        startBtn: "Start from World 1-1 (Hero)",
        quickBtn: "Unlock All & Quick Read",
        cvBtn: "View CV Directly",
        bgmToggle: "Turn On 8-bit BGM",
        bgmToggleOn: "8-bit BGM: PLAYING"
      },
      hud: {
        score: "SCORE",
        stage: "STAGE",
        cvBtn: "CV",
        unlockAll: "Unlock All",
        unlockAllDone: "All Open",
        bgmOn: "BGM: ON",
        bgmOff: "BGM: OFF",
        themeDark: "Underground",
        themeLight: "Overworld"
      },
      worlds: [
        { id: "world-1", code: "1-1", label: "Hero" },
        { id: "world-2", code: "1-2", label: "About" },
        { id: "world-3", code: "1-3", label: "Education" },
        { id: "world-4", code: "1-4", label: "Skills" },
        { id: "world-5", code: "1-5", label: "Experience" },
        { id: "world-6", code: "1-6", label: "Contact" }
      ],
      hero: {
        badge: "WORLD 1-1 • PRESS START",
        school: "Year 2 Digital Marketing Student • Foreign Trade University (FTU) Hanoi",
        role: "MARKETING INTERN",
        tagline: "Digital Marketing sophomore at Foreign Trade University Hanoi seeking a Marketing Intern position to gain hands-on experience and communicate brand stories to the public.",
        uploadPhoto: "📷 Photo",
        startBtn: "Start Game & Explore",
        downloadCv: "View CV",
        contactBtn: "Contact Me"
      },
      game: {
        readyTitle: "Ready for the Challenge?",
        readyDesc: "Move with Arrow keys / A-D and jump with Space / W (or on-screen buttons). Each stage increases in challenge to unlock the next section!",
        playBtn: "Play Stage!",
        controlsHint: "← → / A D: Move • Space / W: Jump",
        clearedTitle: "STAGE CLEAR!",
        clearedDesc: "Awesome! The next portfolio section is now unlocked.",
        nextBtn: "Go to Unlocked Section →",
        needCoins: "Collect more coins to unlock the Flagpole!"
      },
      lock: {
        title: "Stage Locked!",
        desc: "Clear the previous Mario stage challenge or click below to jump into the unlock challenge.",
        btn: "Play Challenge to Unlock"
      },
      gate: {
        stage0: "Clear Stage 1 to unlock World 1-2 (About Me)!",
        playNext: "Play Challenge → About",
        stage1: "Clear World 1-2 (patrolling Goomba) to unlock Education!",
        playNext2: "Play Challenge → Education",
        stage2: "Clear World 1-3 (pit jump & 2 Goombas) to unlock Skills!",
        playNext3: "Play Challenge → Skills",
        stage3: "Clear World 1-4 (moving platform & flying hazard) to unlock Experience!",
        playNext4: "Play Challenge → Experience",
        stage4: "Reach the final Flagpole (highest difficulty) to unlock the Contact Castle!",
        playNext5: "Final Challenge → Contact 🏁"
      },
      about: {
        title: "About Me",
        subtitle: "Character Bio & Marketing Intern Objective",
        cardTitle: "Message from Mai Anh",
        bio: "“As a curious, responsible learner aware of my strengths in Communications and Marketing, I am looking for an opportunity to sharpen my practical skills and experience. I look forward to connecting with companies and organizations seeking dedicated team members to promote their brand image and stories to the public.”",
        h1Title: "Major",
        h1Desc: "Digital Marketing (Year 2) — Foreign Trade University Hanoi",
        h2Title: "Goal",
        h2Desc: "Marketing Intern — Brand image & storytelling",
        h3Title: "Languages",
        h3Desc: "IELTS 7.5 • Bilingual English - Vietnamese MC",
        statsHeading: "PLAYER STATS (FROM CV)",
        s1Label: "Target Role",
        s1Val: "Marketing Intern",
        s2Label: "Location",
        s3Label: "English Certificate",
        s4Label: "CV Roles",
        s4Val: "6 Comms & Marketing Roles",
        s5Label: "CV Highlights",
        s5Val: "~70 leads/3 wks • >50,000 TikTok views"
      },
      edu: {
        title: "Education & Credentials",
        subtitle: "Academic background & language proficiency"
      },
      skills: {
        title: "Skills & Power-Ups",
        subtitle: "Hit each ? block to activate core skills from my CV!",
        channelsTitle: "Channels & Platforms Practiced (from CV Experiences)"
      },
      exp: {
        title: "Experience Timeline",
        subtitle: "Every milestone includes dedicated multi-photo slots so you can upload multiple real photos (auto-saved & compressed locally).",
        subtitleLocked: "Hands-on Communications, Marketing & Leadership journey (from CV).",
        galleryLabel: "Photo Album & Proof of Work",
        addPhotosBtn: "+ Add Multiple Photos",
        emptySlotTitle: "Add Photo",
        emptySlotSub: "Click to upload"
      },
      contact: {
        title: "Contact & Connect",
        subtitle: "Course complete! Reach out via my CV contacts or send a message through the Warp Pipe.",
        directHeading: "Direct Contact (from CV)",
        phoneLabel: "Phone",
        locLabel: "Location",
        readyMsg: "Eager to learn, responsible, and ready to help promote your brand image and stories!",
        formHeading: "Send Message via Warp Pipe",
        nameLabel: "Your Name / Company",
        namePlaceholder: "e.g., Alex - HR Manager",
        emailLabel: "Reply Email",
        emailPlaceholder: "hr@company.com",
        msgLabel: "Message",
        msgPlaceholder: "Regarding the Marketing Intern opportunity...",
        sendBtn: "Open Email & Send",
        copyEmail: "Copy Email",
        copied: "Copied email: ngmaianh0101@gmail.com!",
        mailOpened: "Opening your email client to send to ngmaianh0101@gmail.com..."
      },
      footer: {
        role: "Marketing Intern Portfolio",
        hint: "100% CV-grounded content • Uploaded photos & CV files are saved locally in your browser.",
        hintLocked: "100% CV-grounded content • Super Mario Interactive Portfolio"
      },
      cvModal: {
        title: "Official CV — Nguyen Mai Anh",
        attachBtn: "Attach CV (PDF/Image)",
        resetBtn: "Use Built-in CV",
        downloadFile: "Download File",
        print: "Print / Save PDF"
      }
    }
  },

  skills: [
    {
      id: "leadership",
      icon: "👑",
      vi: { name: "Lãnh đạo", power: "+100 Lead Power", evidence: "Chủ tịch CLB Người dẫn chương trình (2024–2025) & Trưởng ban Truyền thông Sự kiện Chào 06." },
      en: { name: "Leadership", power: "+100 Lead Power", evidence: "President of MC Club (2024–2025) & Head of Communications for Chào 06 Event." }
    },
    {
      id: "communication",
      icon: "🎤",
      vi: { name: "Giao tiếp và truyền đạt", power: "Bilingual Voice", evidence: "MC song ngữ Anh - Việt tại các sự kiện ngoại khóa; tổ chức Workshop kỹ năng thuyết trình." },
      en: { name: "Communication & Delivery", power: "Bilingual Voice", evidence: "Bilingual EN–VN MC at extracurricular events; organized public speaking workshops." }
    },
    {
      id: "problem-solving",
      icon: "🧩",
      vi: { name: "Giải quyết vấn đề", power: "KPI Solver", evidence: "Trực tiếp lên kế hoạch, thực thi chiến dịch đa kênh & tối ưu quảng cáo theo KPIs tại ISC Education." },
      en: { name: "Problem Solving", power: "KPI Solver", evidence: "Planned and executed multi-channel campaigns while tracking progress against KPIs at ISC Education." }
    },
    {
      id: "teamwork",
      icon: "🤝",
      vi: { name: "Làm việc nhóm", power: "Co-Op Mode", evidence: "Phối hợp cùng ban tổ chức sự kiện Chào 06, Dự án Peek-A-Book, CLB EMCI và hợp tác với MC Khánh An." },
      en: { name: "Teamwork", power: "Co-Op Mode", evidence: "Collaborated across organizing teams for Chào 06, Peek-A-Book, EMCI Club, and MC Khánh An." }
    },
    {
      id: "critical-thinking",
      icon: "💡",
      vi: { name: "Tư duy phản biện", power: "Strategy Boost", evidence: "Phân tích nội dung và thông điệp truyền thông trên Facebook, Threads, TikTok, Instagram và Landing Page." },
      en: { name: "Critical Thinking", power: "Strategy Boost", evidence: "Evaluated messaging and campaign performance across Facebook, Threads, TikTok, Instagram & Landing Pages." }
    },
    {
      id: "time-management",
      icon: "⏱️",
      vi: { name: "Quản lý thời gian", power: "5 Posts/Week", evidence: "Duy trì lịch sản xuất 5 bài/tuần trên nhiều nền tảng song song với học tập tại ĐH Ngoại Thương." },
      en: { name: "Time Management", power: "5 Posts/Week", evidence: "Maintained 5 posts/week across multiple platforms alongside Digital Marketing studies at FTU." }
    }
  ],

  channels: [
    "Facebook",
    "TikTok",
    "Instagram",
    "Threads",
    "Facebook Ads",
    "TikTok Ads",
    "Landing Page",
    "Short Video Production",
    "Bilingual MC (EN-VN)",
    "Event Communications"
  ],

  experiences: [
    {
      id: "exp-isc",
      period: "9/2026 – nay",
      periodEn: "9/2026 – Present",
      vi: {
        role: "Marketing Associate",
        org: "Công ty tư vấn du học ISC Education",
        bullets: [
          "Trực tiếp lên kế hoạch và thực thi các chiến dịch truyền thông đa kênh cho các dự án của ISC Education, đảm bảo tiến độ và bám sát KPIs.",
          "Sáng tạo và quản lý nội dung trên hệ thống mạng xã hội (Facebook, Threads, TikTok, Instagram) với tần suất 5 bài mỗi tuần, thu hút hơn 2.000 lượt tiếp cận mỗi bài.",
          "Thiết kế, xây dựng nội dung Landing Page và trực tiếp vận hành chiến dịch quảng cáo (Facebook/TikTok Ads) với ngân sách 6 triệu VNĐ, mang về gần 70 khách hàng tiềm năng (leads) trong 3 tuần."
        ]
      },
      en: {
        role: "Marketing Associate",
        org: "ISC Education Study Abroad Consultancy",
        bullets: [
          "Directly planned and executed multi-channel communication campaigns for ISC Education projects, ensuring timelines and KPI alignment.",
          "Created and managed social media content across Facebook, Threads, TikTok, and Instagram at 5 posts/week, reaching >2,000 users per post.",
          "Designed Landing Page content and operated Facebook/TikTok Ads campaigns with a 6 million VND budget, generating nearly 70 leads in 3 weeks."
        ]
      }
    },
    {
      id: "exp-tia19",
      period: "8/2025 – 5/2026",
      periodEn: "8/2025 – 5/2026",
      vi: {
        role: "Content Creator",
        org: "Thương hiệu thời trang Tia 19",
        bullets: [
          "Quản lý fanpage Facebook, sản xuất nội dung thu hút thêm 2.000 người tiếp cận mỗi tháng.",
          "Lên ý tưởng, quay và dựng các video ngắn, giúp kênh TikTok của thương hiệu có những video đạt hơn 50.000 view."
        ]
      },
      en: {
        role: "Content Creator",
        org: "Tia 19 Fashion Brand",
        bullets: [
          "Managed Facebook fanpage and produced content driving +2,000 monthly reach.",
          "Ideated, filmed, and edited short-form videos, achieving >50,000 views on brand TikTok videos."
        ]
      }
    },
    {
      id: "exp-mc",
      period: "2024 – 2025",
      periodEn: "2024 – 2025",
      vi: {
        role: "Chủ tịch CLB Người dẫn chương trình",
        org: "CLB Người dẫn chương trình",
        bullets: [
          "MC song ngữ Tiếng Anh - Tiếng Việt tại các sự kiện ngoại khóa trong trường THPT và trên địa bàn thành phố Hà Nội.",
          "Tổ chức Workshop giúp các bạn học sinh cải thiện kỹ năng thuyết trình, nói trước đám đông."
        ]
      },
      en: {
        role: "Club President",
        org: "MC (Hosts) Club",
        bullets: [
          "Served as bilingual English–Vietnamese MC at extracurricular events in high schools and across Hanoi.",
          "Organized workshops helping students improve presentation and public speaking skills."
        ]
      }
    },
    {
      id: "exp-chao06",
      period: "4/2024 – 6/2024",
      periodEn: "4/2024 – 6/2024",
      vi: {
        role: "Trưởng ban Truyền thông",
        org: "Sự kiện Chào 06",
        bullets: [
          "Xây dựng fanpage sự kiện với hơn 2.000 lượt theo dõi, thu hút gần 1.000 người tham gia.",
          "Đạo diễn phim ngắn quảng bá sự kiện, đạt hơn 5.000 lượt xem trên Facebook."
        ]
      },
      en: {
        role: "Head of Communications",
        org: "Chào 06 Event",
        bullets: [
          "Built the event fanpage to over 2,000 followers and attracted nearly 1,000 attendees.",
          "Directed the promotional short film, achieving over 5,000 views on Facebook."
        ]
      }
    },
    {
      id: "exp-peekabook",
      period: "2023 – 2024",
      periodEn: "2023 – 2024",
      vi: {
        role: "Phó ban Truyền thông",
        org: "Dự án Peek-A-Book",
        bullets: [
          "Tổ chức sự kiện quyên góp sách, tiếp cận hơn 500 học sinh.",
          "Thực hiện chuỗi bài truyền thông thúc đẩy văn hóa đọc sách trong cộng đồng giới trẻ."
        ]
      },
      en: {
        role: "Vice Head of Communications",
        org: "Peek-A-Book Project",
        bullets: [
          "Organized a book donation event reaching over 500 students.",
          "Executed a communication post series promoting reading culture among youth."
        ]
      }
    },
    {
      id: "exp-emci",
      period: "4/2023 – 6/2023",
      periodEn: "4/2023 – 6/2023",
      vi: {
        role: "Phó ban Truyền thông",
        org: "Trại hè Hạ Chí — CLB EMCI",
        bullets: [
          "Tổ chức trại hè miễn phí về kỹ năng nói trước đám đông, thu hút hơn 200 học sinh.",
          "Hợp tác cùng MC Khánh An để tăng độ nhận diện thương hiệu cho chương trình."
        ]
      },
      en: {
        role: "Vice Head of Communications",
        org: "Hạ Chí Summer Camp — EMCI Club",
        bullets: [
          "Organized a free summer camp on public speaking attracting over 200 students.",
          "Collaborated with MC Khánh An to increase program brand awareness."
        ]
      }
    }
  ],

  education: [
    {
      icon: "🎓",
      vi: {
        title: "Trường Đại học Ngoại Thương (FTU Hà Nội)",
        detail: "Ngành Digital Marketing (Sinh viên Năm 2)"
      },
      en: {
        title: "Foreign Trade University (FTU Hanoi)",
        detail: "Major in Digital Marketing (Year 2)"
      }
    },
    {
      icon: "🏅",
      vi: {
        title: "Chứng chỉ Ngoại ngữ IELTS 7.5",
        detail: "Năng lực sử dụng Tiếng Anh học thuật & giao tiếp song ngữ (MC Anh - Việt)"
      },
      en: {
        title: "IELTS 7.5 Certificate",
        detail: "Strong academic & professional English proficiency (Bilingual EN–VN MC)"
      }
    }
  ],

  stages: [
    {
      vi: { title: "MÀN 1: KHỞI ĐỘNG (DỄ)", goal: "Đập khối ? và nhảy vào ống xanh!" },
      en: { title: "STAGE 1: WARM UP (EASY)", goal: "Hit the ? block and reach the green pipe!" }
    },
    {
      vi: { title: "MÀN 2: TUẦN TRA (VỪA)", goal: "Vượt Goomba tuần tra & chạm ống xanh!" },
      en: { title: "STAGE 2: PATROL (NORMAL)", goal: "Dodge/stomp the Goomba & reach the pipe!" }
    },
    {
      vi: { title: "MÀN 3: HỐ NHẢY (KHÁ)", goal: "Nhảy qua hố sâu & 2 Goomba để vào ống!" },
      en: { title: "STAGE 3: PIT LEAP (TRICKY)", goal: "Jump the pit & 2 Goombas to reach the pipe!" }
    },
    {
      vi: { title: "MÀN 4: SÀN BAY (KHÓ)", goal: "Đi qua sàn di chuyển & tránh quái bay!" },
      en: { title: "STAGE 4: SKY BRIDGE (HARD)", goal: "Cross moving platforms & dodge flying hazard!" }
    },
    {
      vi: { title: "MÀN 5: LÂU ĐÀI CUỐI (THỬ THÁCH)", goal: "Lấy ít nhất 2 xu rồi chạm Cột Cờ!" },
      en: { title: "STAGE 5: FINAL CASTLE (BOSS)", goal: "Collect at least 2 coins, then reach Flagpole!" }
    }
  ]
};
