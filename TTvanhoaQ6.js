// ========================================================
// 1. CHUYỂN ĐỔI GIỮA TRANG BÌA VÀ KHÔNG GIAN NỘI DUNG
// ========================================================
function toggleMobileNav(forceState) {
    const nav = document.getElementById('main-nav');
    const toggle = document.getElementById('mobile-menu-toggle');
    if (!nav || !toggle) return;

    const shouldOpen = typeof forceState === 'boolean'
        ? forceState
        : !nav.classList.contains('mobile-open');

    nav.classList.toggle('mobile-open', shouldOpen);
    toggle.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    toggle.textContent = shouldOpen ? '✕' : '☰';
}

function closeMobileNav() {
    toggleMobileNav(false);
}

function enterMuseum() {
    const landing = document.getElementById('hero-landing');
    const app = document.getElementById('inner-app');
    if (!landing || !app) return;

    const showApp = () => {
        landing.style.display = 'none';
        app.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'instant' });
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(app, 
                { opacity: 0, y: 25 }, 
                { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }
            );
        } else {
            app.style.opacity = '1';
        }
    };

    if (typeof gsap !== 'undefined') {
        gsap.to(landing, {
            opacity: 0,
            y: -30,
            duration: 0.55,
            ease: 'power2.inOut',
            onComplete: showApp
        });
    } else {
        landing.style.opacity = '0';
        showApp();
    }
}

function backToBanner() {
    stopAllAudio();
    closeMobileNav();
    const landing = document.getElementById('hero-landing');
    const app = document.getElementById('inner-app');
    if (!landing || !app) return;

    const showLanding = () => {
        app.style.display = 'none';
        landing.style.display = 'flex';
        window.scrollTo({ top: 0, behavior: 'instant' });
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(landing, 
                { opacity: 0, y: -20 }, 
                { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }
            );
        } else {
            landing.style.opacity = '1';
        }
    };

    if (typeof gsap !== 'undefined') {
        gsap.to(app, {
            opacity: 0,
            y: 25,
            duration: 0.45,
            ease: 'power2.inOut',
            onComplete: showLanding
        });
    } else {
        app.style.opacity = '0';
        showLanding();
    }
}

function switchTab(tabId, btnElement) {
    stopAllAudio();
    closeMobileNav();

    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');

    document.querySelectorAll('.panel').forEach(panel => {
        if (panel.id === tabId) {
            panel.classList.add('active');
            if (typeof gsap !== 'undefined') {
                gsap.fromTo(panel, 
                    { opacity: 0, y: 20, scale: 0.99 }, 
                    { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power2.out' }
                );
            } else {
                panel.style.opacity = '1';
            }
        } else {
            panel.classList.remove('active');
        }
    });

    if (window.innerWidth <= 900) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function stopAllAudio() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
    if (typeof podcastAudio !== 'undefined') {
        podcastAudio.pause();
    }
    if (typeof isPodcastPlaying !== 'undefined' && isPodcastPlaying) {
        isPodcastPlaying = false;
        clearInterval(podcastTimer);
        const playBtn = document.getElementById('pod-play-btn');
        const disc = document.getElementById('podcast-disc');
        if (playBtn) playBtn.innerText = "▶ Nghe Podcast";
        if (disc) disc.classList.remove('playing');
        if (typeof renderPodcastList === 'function') {
            renderPodcastList();
        }
    }
    if (typeof kidsSlideshowTimer !== 'undefined' && kidsSlideshowTimer) {
        clearInterval(kidsSlideshowTimer);
        kidsSlideshowTimer = null;
        const autoBtn = document.getElementById('kids-autoplay-btn');
        if (autoBtn) {
            autoBtn.classList.remove('active');
            autoBtn.innerText = "▶ Trình chiếu tự động";
        }
    }
    if (typeof southSlideshowTimer !== 'undefined' && southSlideshowTimer) {
        clearInterval(southSlideshowTimer);
        southSlideshowTimer = null;
        const southBtn = document.getElementById('south-autoplay-btn');
        if (southBtn) {
            southBtn.classList.remove('active');
            southBtn.innerText = "▶ Trình chiếu";
        }
    }
}

// ========================================================
// 2. DỮ LIỆU & ĐIỀU KHIỂN HÀNH TRÌNH 30 NĂM (1911 - 1941)
// ========================================================
const journeyData = [
   {
        year: "1911",
        title: "Rời Bến Cảng Nhà Rồng Ra Đi Tìm Đường Cứu Nước",
        paragraphs: [
            "Ngày 05/6/1911 - Từ Bến cảng Nhà Rồng, người thanh niên yêu nước Nguyễn Tất Thành, với tên gọi Văn Ba, đã chính thức bắt đầu hành trình tìm đường cứu nước trên con tàu Amiral Latouche Tréville.",
            "Trước đó, ngày 3-6-1911, Người được nhận vào làm phụ bếp trên tàu với mức lương 45 franc mỗi tháng. Khi con tàu từ từ rời bến Nhà Rồng, Người mang theo khát vọng cháy bỏng tìm ra con đường giải phóng dân tộc, mở đầu hành trình 30 năm bôn ba ở nước ngoài để tìm đường cứu nước.",
            "Hành trình của con tàu lần lượt qua các điểm: ngày 8-6, đến Singapore; ngày 14-6, ghé Colombo (Sri Lanka); ngày 30-6, đến Port Said (Ai Cập) và ngày 6-7-1911, cập cảng Marseille (miền Nam nước Pháp)."
        ],
        img: "./img/1911.jpg",
        caption: "Ngày 5-6-1911, từ Bến cảng Nhà Rồng, người thanh niên yêu nước Nguyễn Tất Thành đã lên con tàu Amiral Latouche Tréville, bắt đầu cuộc hành trình tìm con đường giải phóng dân tộc, giải phóng đất nước.",
        source: "Nguồn: Báo Quân Đội Nhân Dân"
    },
    {
        year: "1912–1918",
        title: "Khảo Sát Thực Tiễn Qua Châu Á, Châu Phi, Châu Mỹ Và Châu Âu",
        paragraphs: [
            "Sau khi rời Bến cảng Nhà Rồng năm 1911, Nguyễn Tất Thành tiếp tục hành trình qua nhiều cảng ở châu Á, châu Phi và châu Âu.",
            "Đầu năm 1912, Người được nhận làm lao công trên tàu chở hàng của Hãng Năm Sao, đi qua châu Phi và châu Mỹ. Trên hành trình này, Người tận mắt chứng kiến cuộc sống cơ cực của người lao động tại các thuộc địa, từ đó cảm thông sâu sắc với số phận của những người dân mất nước.",
            "Cuối năm 1912, Người đến Hoa Kỳ. Tại New York, Người quan sát sự tương phản giữa những khu phố hoa lệ, các tòa nhà cao tầng với những khu nhà ổ chuột ở Harlem, qua đó nhận ra những bất công trong xã hội đằng sau các tuyên ngôn về quyền con người, tự do và dân chủ.",
            "Giữa năm 1913, Nguyễn Tất Thành trở lại Le Havre (Pháp), sau đó sang Anh. Tại đây, Người trải qua nhiều công việc lao động nặng nhọc để kiếm sống như cào tuyết cho một trường học, đốt than dưới hầm lò, làm việc tại khách sạn Drayton Court và phụ bếp tại khách sạn Carlton. Song song với lao động, Người tích cực học tập, tham dự các buổi diễn thuyết và theo dõi tình hình chính trị, xã hội.",
            "Cuối năm 1917, Người từ London trở lại Pháp, tiếp tục lao động, học tập và hoạt động. Tại đây, Người thường xuyên gặp gỡ những người Việt Nam yêu nước có tư tưởng, khuynh hướng tiến bộ như Phan Châu Trinh, Phan Văn Trường; đồng thời tìm hiểu tình hình chính trị, kinh tế, xã hội nước Pháp, từng bước tham gia vào phong trào đấu tranh của công nhân và người lao động Pháp."
        ],
        img: "./img/1912-1918.jpg",
        caption: "Chàng thanh niên Nguyễn Tất Thành làm phụ bếp ở khách sạn Carlton tại nước Anh, năm 1913.",
        source: "Nguồn: Báo Quân Đội Nhân Dân"
    },
    {
        year: "1919",
        title: "Nguyễn Ái Quốc Và Bản Yêu Sách Của Nhân Dân An Nam",
        paragraphs: [
            "Đầu năm 1919, Nguyễn Tất Thành tham gia Đảng Xã hội Pháp, tổ chức chính trị có lập trường ủng hộ những nguyên tắc cao quý của Đại cách mạng Pháp: \"Tự do, Bình đẳng, Bác ái\".",
            "Tháng 6 năm 1919, thay mặt những người Việt Nam yêu nước tại Pháp, Người gửi Bản Yêu sách của nhân dân An Nam đến Hội nghị Vécxây, ký tên Nguyễn Ái Quốc. Bản yêu sách gồm tám điểm, đề cập những quyền tự do, dân chủ cơ bản cho nhân dân Việt Nam.",
            "Sự kiện đánh dấu lần đầu tiên tên gọi Nguyễn Ái Quốc xuất hiện trên vũ đài chính trị quốc tế, đồng thời đưa tiếng nói đấu tranh đòi quyền lợi chính đáng của nhân dân Việt Nam đến với dư luận thế giới. Tuy nhiên, bản yêu sách không nhận được sự đáp ứng từ các nước tham dự hội nghị. Từ thực tế đó, Nguyễn Ái Quốc càng nhận thức sâu sắc rằng: “Muốn được giải phóng, các dân tộc chỉ có thể trông cậy vào mình, trông cậy vào lực lượng của bản thân mình”."
        ],
        img: "./img/1919.jpg",
        caption: "Bản yêu sách Tám điểm của nhân dân Việt Nam do Nguyễn Ái Quốc và nhóm người Việt Nam yêu nước gửi Nghị viện Pháp và các đoàn đại biểu dự Hội nghị Vécxây (6-1919)",
        source: "Nguồn: Báo Quân Đội Nhân Dân"
    },
    {
        year: "1920",
        title: "Đọc Luận Cương Lênin & Sáng Lập Đảng Cộng Sản Pháp",
        paragraphs: [
            "Ngày 16 và 17/7/1920, báo L'Humanité (Nhân đạo), cơ quan của Đảng Xã hội Pháp, lần đầu tiên đăng tải tác phẩm Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa của V.I. Lênin.",
            "Khi đọc bản Luận cương, Nguyễn Ái Quốc vô cùng xúc động, bởi Người đã tìm thấy lời giải đáp cho con đường giải phóng dân tộc mà mình trăn trở bấy lâu. Tư tưởng của Lênin đã mở ra cho Người một chân trời mới, soi sáng con đường đấu tranh giành độc lập, tự do cho dân tộc Việt Nam.",
            "Sau khi tiếp cận Luận cương của V.I. Lênin và tích cực tham gia các hoạt động cùng công nhân, trí thức Pháp, những người thuộc địa và đồng bào Việt Nam tại Pháp, Nguyễn Ái Quốc ngày càng nhận thức sâu sắc về con đường giải phóng dân tộc.",
            "Tháng 12/1920, Người tham dự Đại hội lần thứ XVIII Đảng Xã hội Pháp tại thành phố Tours.",
            "Tại Đại hội, Người cùng các nhà hoạt động cách mạng như Marcel Cachin, Paul Vaillant-Couturier kiên quyết bảo vệ chủ nghĩa Mác, đấu tranh chống những quan điểm cơ hội. Đặc biệt, Người bỏ phiếu tán thành Quốc tế III, tham gia sáng lập Đảng Cộng sản Pháp.",
            "Sự kiện này đánh dấu bước chuyển quan trọng trong tư tưởng và lập trường chính trị của Nguyễn Ái Quốc, từ chủ nghĩa yêu nước đến chủ nghĩa cộng sản, đồng thời khẳng định con đường cách mạng vô sản là con đường giải phóng dân tộc Việt Nam."
        ],
        img: "./img/1920.jpg",
        caption: "Một số báo L'Humanité xuất bản cách đây 100 năm.",
        source: "Nguồn: Báo Lao động",
        images: [
            {
                img: "./img/1920.jpg",
                caption: "Một số báo L'Humanité xuất bản cách đây 100 năm.",
                source: "Nguồn: Báo Lao động"
            },
            {
                img: "./img/1920-1.jpg",
                caption: "Thẻ đảng viên Đảng Cộng sản Pháp của đồng chí Nguyễn Ái Quốc.",
                source: "Nguồn: Báo Quân Đội Nhân Dân"
            },
            {
                img: "./img/1920-2.jpg",
                caption: "Từ ngày 25 đến ngày 30-12-1920, chàng thanh niên yêu nước Nguyễn Ái Quốc (tên của Chủ tịch Hồ Chí Minh trong thời gian hoạt động cách mạng ở Pháp) tham dự Đại hội lần thứ 18 Đảng Xã hội Pháp ở thành phố Tours với tư cách đại biểu Đông Dương.",
                source: "Nguồn: Báo Quân Đội Nhân Dân"
            }
        ]
    },
    {
        year: "1921–1924",
        title: "Thành Lập Hội Liên Hiệp Thuộc Địa, Báo Le Paria & Hoạt Động Tại Liên Xô, Trung Quốc",
        paragraphs: [
            "Năm 1921, tại Paris, Nguyễn Ái Quốc cùng các nhà cách mạng đến từ các thuộc địa của Pháp thành lập Hội Liên hiệp thuộc địa nhằm đoàn kết lực lượng đấu tranh chống chủ nghĩa thực dân.",
            "Ngày 01/4/1922, báo Le Paria (Người cùng khổ) — cơ quan ngôn luận của Hội — phát hành số đầu tiên. Nguyễn Ái Quốc giữ vai trò Chủ nhiệm kiêm Chủ bút, trực tiếp viết bài, biên tập và phát hành nhằm tố cáo thực dân và thức tỉnh các dân tộc thuộc địa.",
            "Ngày 13/6/1923, Người rời Paris qua Đức, tới Petrograd (Liên Xô) ngày 30/6/1923 rồi lên Moskva học tập, viết báo, tham gia hoạt động của Quốc tế Cộng sản và bảo vệ quan điểm của V.I. Lênin về vấn đề dân tộc, thuộc địa.",
            "Tháng 10/1923, Người dự Đại hội Quốc tế Nông dân lần thứ nhất tại Moskva, được bầu vào Hội đồng Quốc tế Nông dân và Đoàn Chủ tịch Hội đồng với tư cách đại biểu duy nhất của nông dân thuộc địa, đấu tranh cho quyền lợi người lao động bị áp bức.",
            "Cuối năm 1923, Người theo học lớp ngắn hạn tại Đại học Phương Đông; sau đó được nhận vào làm cán bộ của Ban Phương Đông Quốc tế Cộng sản (theo giấy xác nhận của Petrov ký ngày 14/4/1924).",
            "Từ ngày 17/6 đến 08/7/1924, Người tham dự Đại hội lần thứ V Quốc tế Cộng sản tại Moskva, phát biểu bảo vệ tư tưởng của V.I. Lênin và đấu tranh cho quyền giải phóng của các dân tộc thuộc địa.",
            "Ngày 11/11/1924, theo phân công của Quốc tế Cộng sản, Người tới Quảng Châu (Trung Quốc) — trung tâm cách mạng châu Á — chuẩn bị tiền đề về chính trị, tư tưởng và tổ chức cho việc thành lập một chính đảng vô sản kiểu mới ở Việt Nam."
        ],
        img: "./img/1921-1924.jpg",
        caption: "Nguyễn Ái Quốc và một số đại biểu Bungaria tham dự Đại hội V Quốc tế cộng sản, tháng 6-1924.",
        source: "Nguồn: Báo Quân Đội nhân dân",
        images: [
            {
                img: "./img/1921-1924.jpg",
                caption: "Nguyễn Ái Quốc và một số đại biểu Bungaria tham dự Đại hội V Quốc tế cộng sản, tháng 6-1924.",
                source: "Nguồn: Báo Quân Đội nhân dân"
            },
            {
                img: "./img/1921-1924-1.jpg",
                caption: "Đồng chí Nguyễn Ái Quốc tại Đại hội Quốc tế Cộng sản lần thứ 5 ở Moskva và lần tiếp xúc với nhân dân Moskva (Nga) trên đồi Chim Sẻ, trong thời gian tham dự Đại hội lần thứ V Quốc tế cộng sản (17-6 đến 8-7-1924).",
                source: "Nguồn: Báo Quân Đội nhân dân"
            }
        ]
    },
    {
        year: "1925",
        title: "Thành Lập Hội Việt Nam Cách Mạng Thanh Niên & Báo Thanh Niên",
        paragraphs: [
            "Năm 1925, tại Quảng Châu (Trung Quốc), Nguyễn Ái Quốc mở các lớp huấn luyện chính trị nhằm đào tạo cán bộ cách mạng cho phong trào trong nước.",
            "Người thành lập Hội Việt Nam Cách mạng Thanh niên, tổ chức tiền thân có vai trò quan trọng trong việc chuẩn bị về tư tưởng, chính trị và tổ chức cho sự ra đời của Đảng Cộng sản Việt Nam.",
            "Tháng 6/1925, Người sáng lập báo Thanh Niên, trực tiếp chỉ đạo và tham gia viết bài, tuyên truyền chủ nghĩa Mác – Lênin, chủ nghĩa cộng sản, về Đảng Cộng sản và Cách mạng tháng Mười Nga, góp phần truyền bá tư tưởng cách mạng vào Việt Nam."
        ],
        img: "./img/1925.jpg",
        caption: "Nguyễn Ái Quốc giảng bài tại lớp huấn luyện cán bộ cách mạng tại Quảng Châu (Trung Quốc) - Ảnh chụp lại tranh.",
        source: "Nguồn: Báo Quân Đội nhân dân"
    },
    {
        year: "1926–1929",
        title: "Xuất Bản Đường Kách Mệnh, Hoạt Động Quốc Tế & Sự Ra Đời Ba Tổ Chức Cộng Sản",
        paragraphs: [
            "Năm 1927, tác phẩm Đường Kách mệnh của Nguyễn Ái Quốc được xuất bản tại Quảng Châu (Trung Quốc), tập hợp những bài giảng của Người tại các lớp huấn luyện chính trị trong giai đoạn 1925–1927. Tác phẩm trình bày những vấn đề cơ bản về lý luận và phương pháp cách mạng, góp phần truyền bá chủ nghĩa Mác – Lênin, định hướng con đường đấu tranh giải phóng dân tộc và bồi dưỡng tư tưởng cách mạng cho thanh niên Việt Nam. Qua đó, Người góp phần chuẩn bị nền tảng tư tưởng, chính trị và đội ngũ cán bộ cho phong trào cách mạng trong nước.",
            "Mùa hè năm 1927, Nguyễn Ái Quốc rời Trung Quốc trở lại Liên Xô. Sau đó, theo nhiệm vụ của Quốc tế Cộng sản, Người tiếp tục hoạt động tại một số nước châu Âu như Đức, Pháp, Bỉ; cuối năm 1927 trở lại Đức, rồi qua Thụy Sĩ và Italia.",
            "Tháng 7/1928, Người đến Xiêm (Thái Lan), hoạt động trong cộng đồng Việt kiều yêu nước, xây dựng cơ sở cách mạng và tuyên truyền chủ nghĩa Mác – Lênin.",
            "Cuối năm 1929, Người trở lại Trung Quốc",
            "Thông qua quá trình chuẩn bị về tư tưởng, chính trị và tổ chức, Nguyễn Ái Quốc cùng các nhà cách mạng Việt Nam đã góp phần đưa chủ nghĩa Mác – Lênin thâm nhập vào phong trào công nhân và phong trào yêu nước. Phong trào cách mạng Việt Nam ngày càng phát triển, đặt ra yêu cầu thành lập một chính đảng của giai cấp công nhân.",
            "Trong năm 1929, ba tổ chức cộng sản lần lượt ra đời: Đông Dương Cộng sản Đảng (tháng 6), An Nam Cộng sản Đảng (tháng 7) và Đông Dương Cộng sản Liên đoàn (tháng 9). Sự kiện này đánh dấu bước phát triển mới của phong trào cách mạng Việt Nam, đồng thời đặt ra yêu cầu cấp thiết phải thống nhất các tổ chức cộng sản."
        ],
        img: "./img/1926-1929.jpg",
        caption: "Cuốn sách “Đường Kách mệnh” hiện được lưu giữ tại Bảo tàng Lịch sử quốc gia",
        source: "Nguồn: TTXVN"
    },
    {
        year: "1930",
        title: "Hội Nghị Hợp Nhất & Thành Lập Đảng Cộng Sản Việt Nam",
        paragraphs: [
            "Sự ra đời riêng rẽ của ba tổ chức cộng sản năm 1929 đặt ra yêu cầu cấp thiết phải thống nhất thành một chính đảng duy nhất, tránh tình trạng phân tán lực lượng và chia rẽ trong phong trào cách mạng.",
            "Với tư cách là phái viên của Quốc tế Cộng sản có đầy đủ quyền quyết định mọi vấn đề liên quan đến phong trào cách mạng ở Đông Dương, Nguyễn Ái Quốc đã triệu tập hội nghị đại biểu của Đông Dương Cộng sản Đảng và An Nam Cộng sản Đảng để bàn việc thống nhất thành một đảng. Từ ngày 6/1 đến đầu tháng 2/1930, Hội nghị họp tại Hồng Kông (Trung Quốc) dưới sự chủ trì của Nguyễn Ái Quốc. Hội nghị nhất trí hợp nhất Đông Dương Cộng sản Đảng và An Nam Cộng sản Đảng để lập ra một đảng duy nhất lấy tên Đảng Cộng sản Việt Nam.",
            "Hội nghị thông qua các văn kiện: Chánh cương vắn tắt, Sách lược vắn tắt, Chương trình tóm tắt, Điều lệ vắn tắt của Đảng.",
            "Sự kiện đánh dấu bước ngoặt trọng đại trong lịch sử cách mạng nước ta, chấm dứt tình trạng khủng hoảng về đường lối và tổ chức lãnh đạo, mở ra thời kỳ mới: cách mạng Việt Nam có một chính Đảng thống nhất lãnh đạo."
        ],
        img: "./img/1930.jpg",
        caption: "Lãnh tụ Nguyễn Ái Quốc với các đảng viên chủ chốt bàn về định hướng hoạt động của Đảng Cộng sản Việt Nam, năm 1930. Tranh tư liệu",
        source: "Nguồn: Báo Quân Đội nhân dân"
    },
    {
        year: "1931–1933",
        title: "Vượt Qua Thử Thách Khốc Liệt Tại Hồng Kông & Trở Lại Liên Xô",
        paragraphs: [
            "Sau khi chủ trì Hội nghị thành lập Đảng Cộng sản Việt Nam đầu năm 1930, Nguyễn Ái Quốc (bí danh Tống Văn Sơ) tiếp tục hoạt động cách mạng bí mật tại Hồng Kông (Trung Quốc), nơi Người xây dựng cơ sở liên lạc với các đồng chí cách mạng.",
            "Ngày 06/6/1931, cảnh sát Anh bí mật bắt giữ Người tại Hồng Kông và giam tại nhà tù Victoria theo yêu cầu của chính quyền thực dân Pháp. Trước nguy cơ bị trao trả về Đông Dương và đối mặt với án tử hình, Người đã kiên cường đấu tranh, đồng thời nhận được sự giúp đỡ của luật sư Francis Henry Loseby và những người tiến bộ.",
            "Trong quá trình xét xử, trải qua ba cuộc thẩm vấn và chín phiên tòa, Nguyễn Ái Quốc kiên quyết bác bỏ những lời khai xuyên tạc, khéo léo bảo vệ mình trước các cáo buộc. Thông qua cuộc đấu tranh pháp lý và sự hỗ trợ của luật sư Loseby, Người đã ngăn chặn được âm mưu dẫn độ về Đông Dương.",
            "Ngày 28/12/1932, Người được trả tự do nhưng hành trình rời Hồng Kông tiếp tục gặp trở ngại. Ngày 19/01/1933, Người bị cảnh sát Hồng Kông bắt giữ lại. Nhờ sự can thiệp của luật sư Loseby, Người được thả và buộc phải rời Hồng Kông trong vòng ba ngày.",
            "Ngày 25/01/1933 (30 Tết), với sự giúp đỡ của gia đình luật sư Loseby, Người bí mật rời Hồng Kông, đi tàu đến Hạ Môn (Trung Quốc), sau đó tiếp tục đến Thượng Hải và trở lại Liên Xô.",
            "Dù phải trải qua gần 20 tháng tù đày và những thử thách hiểm nguy, Nguyễn Ái Quốc vẫn kiên định ý chí cách mạng, giữ vững mục tiêu giải phóng dân tộc và con đường cách mạng đã lựa chọn."
        ],
        img: "./img/1931.jpg",
        caption: "Tống Văn Sơ (Nguyễn Ái Quốc), năm 1931",
        source: "Nguồn: baotanglichsu.vn"
    },
    {
        year: "1934–1940",
        title: "Học Tập, Nghiên Cứu Tại Liên Xô & Chuẩn Bị Trở Về Tổ Quốc",
        paragraphs: [
            "Năm 1934, Nguyễn Ái Quốc trở lại Moskva (Liên Xô).",
            "Trong những năm 1934–1938, Người tiếp tục học tập, nghiên cứu và hoạt động cách mạng trong bối cảnh tình hình thế giới và phong trào cách mạng quốc tế có nhiều biến động. Dù gặp nhiều khó khăn, Nguyễn Ái Quốc vẫn kiên định với mục tiêu và con đường cách mạng đã lựa chọn.",
            "Trong suốt thời gian hoạt động ở nước ngoài, Người luôn mong muốn sớm trở về Tổ quốc để trực tiếp lãnh đạo cách mạng, đưa phong trào giải phóng dân tộc tiến lên.",
            "Tháng 10/1938, Người rời Liên Xô sang Trung Quốc, hoạt động với bí danh Hồ Quang, từng công tác tại Văn phòng Bát lộ quân ở Quế Lâm. Trong thời gian này, Người tiếp tục hoạt động cách mạng, tìm cách liên lạc với tổ chức Đảng và các đồng chí trong nước, từng bước chuẩn bị cho việc trở về trực tiếp lãnh đạo cách mạng Việt Nam.",
            "Đầu năm 1940, Nguyễn Ái Quốc đến Côn Minh (Vân Nam), tiếp tục liên hệ với các đồng chí và Ban Chỉ huy ở ngoài của Đảng.",
            "Trước những chuyển biến nhanh chóng của tình hình thế giới và trong nước, Người cùng các đồng chí tích cực chuẩn bị lực lượng, tìm đường trở về Tổ quốc."
        ],
        img: "./img/1934-1940.jpg",
        caption: "Văn phòng Bát lộ quân Quế Lâm, nơi Thiếu tá Hồ Quang công tác. (Ảnh TGCC)",
        source: "Nguồn: Báo Thế Giới Và Việt Nam"
    },
    {
        year: "1941",
        title: "Trở Về Tổ Quốc Tại Pác Bó — Cao Bằng",
        paragraphs: [
            "Ngày 28/01/1941, sau gần 30 năm bôn ba tìm đường cứu nước, Nguyễn Ái Quốc trở về Tổ quốc qua cột mốc biên giới 108, tại khu vực Pác Bó, Trường Hà, Hà Quảng, tỉnh Cao Bằng.",
            "Sự kiện đánh dấu bước ngoặt quan trọng trong hành trình hoạt động cách mạng của Người, mở ra giai đoạn mới: trực tiếp lãnh đạo cách mạng trong nước, chuẩn bị những điều kiện quan trọng cho cuộc đấu tranh giành độc lập dân tộc.",
            "Từ hoài bão cứu nước của người thanh niên Nguyễn Tất Thành khi rời Bến Nhà Rồng năm 1911, qua hành trình tìm tòi và lựa chọn con đường cách mạng vô sản, Người đã trở về Tổ quốc để trực tiếp cùng nhân dân lãnh đạo cuộc đấu tranh giải phóng dân tộc.",
            "Hành trình tìm đường cứu nước kéo dài gần 30 năm khép lại, mở ra chặng đường mới trong sự nghiệp cách mạng Việt Nam."
        ],
        img: "./img/1941.jpg",
        caption: "Ngày 28-1-1941 (tức mồng 2 Tết Tân Tỵ), Người trở về Tổ quốc sau 30 năm bôn ba tìm đường cứu nước, cứu dân để trực tiếp lãnh đạo cách mạng Việt Nam. Tranh: TRỊNH PHÒNG",
        source: "Nguồn: Báo Quân Đội nhân dân"
    }
];

let currentMilestone = 0;

function renderJourneyTrack() {
    const track = document.getElementById('journey-track');
    if (!track) return;
    track.innerHTML = '';
    journeyData.forEach((item, index) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'year-step' + (index === currentMilestone ? ' active' : '');
        btn.innerText = item.year;
        btn.onclick = () => selectMilestone(index);
        track.appendChild(btn);
    });

    const wrapper = track.parentElement;
    const activeBtn = track.querySelector('.year-step.active');
    if (wrapper && activeBtn && wrapper.scrollWidth > wrapper.clientWidth) {
        const targetLeft = activeBtn.offsetLeft - (wrapper.clientWidth / 2) + (activeBtn.offsetWidth / 2);
        wrapper.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
}

function applyImageOrientationStyle(imgEl, src) {
    if (!imgEl) return;
    imgEl.style.width = '100%';
    imgEl.style.height = 'auto';
    imgEl.style.maxHeight = 'none';
    imgEl.style.margin = '';
    imgEl.style.objectFit = 'cover';
    imgEl.style.objectPosition = 'center top';

    imgEl.onload = function () {
        if (this.naturalHeight > this.naturalWidth) {
            this.style.width = 'auto';
            this.style.maxWidth = '100%';
            this.style.maxHeight = '440px';
            this.style.margin = '0 auto';
            this.style.display = 'block';
            this.style.objectFit = 'contain';
            this.style.objectPosition = 'center top';
        } else {
            this.style.width = '100%';
            this.style.height = 'auto';
            this.style.maxHeight = 'none';
            this.style.margin = '';
            this.style.objectFit = 'cover';
            this.style.objectPosition = 'center top';
        }
    };

    imgEl.src = src || '';
}

function selectMilestone(index) {
    currentMilestone = index;
    renderJourneyTrack();

    const data = journeyData[index];
    const stage = document.getElementById('journey-stage');
    if (!stage) return;

    if (typeof gsap !== 'undefined') {
        gsap.fromTo(stage, 
            { opacity: 0, y: 15 }, 
            { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
        );
    }

    document.getElementById('stage-year').innerText = data.year;
    document.getElementById('stage-title').innerText = data.title;
    document.getElementById('stage-text').innerHTML = data.paragraphs.map(p => `<p>${p}</p>`).join('');
    document.getElementById('stage-counter').innerText = `Giai đoạn ${index + 1} / ${journeyData.length}`;

    const singleImg = document.getElementById('stage-img');
    const singleCaption = document.getElementById('stage-caption');
    const singleSource = document.getElementById('stage-source');
    const parentBox = singleImg ? singleImg.parentElement : null;

    let multiContainer = document.getElementById('stage-multi-images');
    if (!multiContainer && parentBox) {
        multiContainer = document.createElement('div');
        multiContainer.id = 'stage-multi-images';
        multiContainer.style.display = 'flex';
        multiContainer.style.flexDirection = 'column';
        multiContainer.style.gap = '2rem';
        parentBox.appendChild(multiContainer);
    }

    if (data.images && data.images.length > 0 && multiContainer) {
        if (singleImg) singleImg.style.display = 'none';
        if (singleCaption) singleCaption.style.display = 'none';
        if (singleSource) singleSource.style.display = 'none';

        multiContainer.style.display = 'flex';
        multiContainer.innerHTML = data.images.map((item, idx) => `
            <div class="milestone-separate-photo" data-photo-index="${idx}" style="display:block; width:100%; padding:0.75rem; border-radius:8px; background:rgba(255,255,255,0.06);">
                <img src="${item.img}" alt="${item.caption || ''}" style="display:block; width:100%; height:auto; border-radius:6px;">
                <p style="margin:0.6rem 0 0.25rem 0;">${item.caption || ''}</p>
                <small style="display:block; opacity:0.85;">${item.source || ''}</small>
            </div>
        `).join('');
        multiContainer.querySelectorAll('.milestone-separate-photo img').forEach((imgEl, idx) => {
            applyImageOrientationStyle(imgEl, data.images[idx].img || '');
        });
    } else {
        if (multiContainer) {
            multiContainer.style.display = 'none';
            multiContainer.innerHTML = '';
        }
        if (singleImg) {
            singleImg.style.display = '';
            applyImageOrientationStyle(singleImg, data.img || '');
        }
        if (singleCaption) {
            singleCaption.style.display = '';
            singleCaption.innerText = data.caption || '';
        }
        if (singleSource) {
            singleSource.style.display = '';
            singleSource.innerText = data.source || '';
        }
    }
}

function changeMilestone(step) {
    let next = currentMilestone + step;
    if (next < 0) next = journeyData.length - 1;
    if (next >= journeyData.length) next = 0;
    selectMilestone(next);
}

// ========================================================
// 3. KHO (CHỦ ĐỀ 01 & CHỦ ĐỀ 02 TRIỂN LÃM)
// ========================================================
const topic01GallerySlides = [
    {
        src: "./img/cang sai gon.jpg",
        caption: "Toàn cảnh Thương cảng Sài Gòn và tòa nhà Bến Nhà Rồng bên dòng sông Sài Gòn đầu thế kỷ XX."
    },
    {
        src: "./img/tauadmiral.jpg",
        caption: "Con tàu Amiral Latouche-Tréville của hãng Chargeurs Réunis đã đưa người thanh niên Nguyễn Tất Thành rời Bến Nhà Rồng ngày 05/06/1911."
    },
    {
        src: "./img/1912-1918.jpg",
        caption: "Bản gốc Sổ lương thủy thủ đoàn ghi tên Văn Ba làm việc trên tàu Amiral Latouche-Tréville."
    }
];

let currentGallerySlide = 0;

function renderGallerySlide() {
    const slide = topic01GallerySlides[currentGallerySlide];
    const imgEl = document.getElementById('gallery-main-img');
    if (!imgEl) return;
    imgEl.src = slide.src;
    document.getElementById('gallery-main-caption').innerText = slide.caption;
    document.getElementById('gallery-slide-counter').innerText = `${currentGallerySlide + 1} / ${topic01GallerySlides.length}`;
}

function moveGallerySlide(step) {
    currentGallerySlide += step;
    if (currentGallerySlide < 0) currentGallerySlide = topic01GallerySlides.length - 1;
    if (currentGallerySlide >= topic01GallerySlides.length) currentGallerySlide = 0;
    renderGallerySlide();
}

function openTopic01Showcase() {
    stopAllAudio();
    document.getElementById('archive-overview').style.display = 'none';
    document.getElementById('topic-02-showcase').style.display = 'none';
    const showcase = document.getElementById('topic-01-showcase');
    showcase.style.display = 'block';
    renderGallerySlide();
    if (typeof gsap !== 'undefined') {
        gsap.fromTo(showcase, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
    }
}

function openTopic02Showcase() {
    document.getElementById('archive-overview').style.display = 'none';
    document.getElementById('topic-01-showcase').style.display = 'none';
    const showcase = document.getElementById('topic-02-showcase');
    showcase.style.display = 'block';
    selectKidsSlide(0, false);
    selectSouthSlide(0, false);
    if (typeof gsap !== 'undefined') {
        gsap.fromTo(showcase, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
    }
}

function closeTopicShowcases() {
    stopAllAudio();
    document.getElementById('topic-01-showcase').style.display = 'none';
    document.getElementById('topic-02-showcase').style.display = 'none';
    const overview = document.getElementById('archive-overview');
    overview.style.display = 'block';
    if (typeof gsap !== 'undefined') {
        gsap.fromTo(overview, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' });
    }
}

function switchTopic02Subtab(subtab, btn) {
    stopAllAudio();
    document.querySelectorAll('.t02-subtabs-bar .filter-pill-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const traditionPanel = document.getElementById('t02-sub-tradition');
    const missionPanel = document.getElementById('t02-sub-mission');

    if (subtab === 'tradition') {
        if (missionPanel) missionPanel.style.display = 'none';
        if (traditionPanel) {
            traditionPanel.style.display = 'block';
            selectKidsSlide(currentKidsIndex, false);
            if (typeof gsap !== 'undefined') {
                gsap.fromTo(traditionPanel, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
            }
        }
    } else if (subtab === 'mission') {
        if (traditionPanel) traditionPanel.style.display = 'none';
        if (missionPanel) {
            missionPanel.style.display = 'block';
            selectSouthSlide(currentSouthIndex, false);
            if (typeof gsap !== 'undefined') {
                gsap.fromTo(missionPanel, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
            }
        }
    }
}

function filterTopic01(type, btn) {
    document.querySelectorAll('#topic-01-showcase .filter-pill-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.getElementById('t01-section-image').style.display = (type === 'all' || type === 'image') ? 'block' : 'none';
    document.getElementById('t01-section-article').style.display = (type === 'all' || type === 'article') ? 'block' : 'none';
    document.getElementById('t01-section-film').style.display = (type === 'all' || type === 'film') ? 'block' : 'none';

    const labels = {
        all: "10 • Tất cả loại hình",
        image: "3 • Hình ảnh lịch sử",
        article: "5 • Bài viết Hồ Chí Minh",
        film: "2 • Phim tư liệu"
    };
    document.getElementById('topic01-count-text').innerText = labels[type];
}

// ========================================================
// DỮ LIỆU & ĐIỀU KHIỂN TRIỂN LÃM 27 ẢNH: BÁC HỒ VỚI THIẾU NHI
// ========================================================
const uncleHoKidsGallery = [
    { img: "./BacHo_ThieuNhi/1.png", title: "Bác Hồ với thiếu nhi — 01", caption: "Trích thơ đăng trên Báo Cứu quốc, số 239, ngày 14/5/1946." },
    { img: "./BacHo_ThieuNhi/2.png", title: "Bác Hồ với thiếu nhi — 02", caption: "Tình cảm bao la của Bác Hồ dành cho các cháu thiếu niên, nhi đồng." },
    { img: "./BacHo_ThieuNhi/3.png", title: "Bác Hồ với thiếu nhi — 03", caption: "Những vần thơ căn dặn của Bác gửi thế hệ măng non." },
    { img: "./BacHo_ThieuNhi/4.png", title: "Bác Hồ với thiếu nhi — 04", caption: "Bác Hồ vui Tết Trung thu cùng các cháu thiếu nhi." },
    { img: "./BacHo_ThieuNhi/5.png", title: "Bác Hồ với thiếu nhi — 05", caption: "Bác Hồ thăm các cháu nhi đồng tại Phủ Chủ tịch." },
    { img: "./BacHo_ThieuNhi/6.png", title: "Bác Hồ với thiếu nhi — 06", caption: "Lời Bác dạy thiếu niên, nhi đồng luôn khắc ghi." },
    { img: "./BacHo_ThieuNhi/7.png", title: "Bác Hồ với thiếu nhi — 07", caption: "Khoảnh khắc ấm áp giữa Bác Hồ và các cháu nhỏ." },
    { img: "./BacHo_ThieuNhi/8.png", title: "Bác Hồ với thiếu nhi — 08", caption: "Bác Hồ chia kẹo và trò chuyện thân mật cùng thiếu nhi." },
    { img: "./BacHo_ThieuNhi/9.png", title: "Bác Hồ với thiếu nhi — 09", caption: "Bác Hồ dắt tay em nhỏ trên bậc thềm Phủ Chủ tịch." },
    { img: "./BacHo_ThieuNhi/10.png", title: "Bác Hồ với thiếu nhi — 10", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 10." },
    { img: "./BacHo_ThieuNhi/11.png", title: "Bác Hồ với thiếu nhi — 11", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 11." },
    { img: "./BacHo_ThieuNhi/12.png", title: "Bác Hồ với thiếu nhi — 12", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 12." },
    { img: "./BacHo_ThieuNhi/13.png", title: "Bác Hồ với thiếu nhi — 13", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 13." },
    { img: "./BacHo_ThieuNhi/14.png", title: "Bác Hồ với thiếu nhi — 14", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 14." },
    { img: "./BacHo_ThieuNhi/15.png", title: "Bác Hồ với thiếu nhi — 15", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 15." },
    { img: "./BacHo_ThieuNhi/16.png", title: "Bác Hồ với thiếu nhi — 16", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 16." },
    { img: "./BacHo_ThieuNhi/17.png", title: "Bác Hồ với thiếu nhi — 17", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 17." },
    { img: "./BacHo_ThieuNhi/18.png", title: "Bác Hồ với thiếu nhi — 18", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 18." },
    { img: "./BacHo_ThieuNhi/19.png", title: "Bác Hồ với thiếu nhi — 19", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 19." },
    { img: "./BacHo_ThieuNhi/20.png", title: "Bác Hồ với thiếu nhi — 20", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 20." },
    { img: "./BacHo_ThieuNhi/21.png", title: "Bác Hồ với thiếu nhi — 21", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 21." },
    { img: "./BacHo_ThieuNhi/22.png", title: "Bác Hồ với thiếu nhi — 22", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 22." },
    { img: "./BacHo_ThieuNhi/23.png", title: "Bác Hồ với thiếu nhi — 23", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 23." },
    { img: "./BacHo_ThieuNhi/24.png", title: "Bác Hồ với thiếu nhi — 24", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 24." },
    { img: "./BacHo_ThieuNhi/25.png", title: "Bác Hồ với thiếu nhi — 25", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 25." },
    { img: "./BacHo_ThieuNhi/26.png", title: "Bác Hồ với thiếu nhi — 26", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 26." },
    { img: "./BacHo_ThieuNhi/27.png", title: "Bác Hồ với thiếu nhi — 27", caption: "Ảnh và thơ Bác Hồ với thiếu nhi — Số 27." }
];

const KIDS_PER_PAGE = 9; // 9 ảnh / trang => 27 ảnh chia đều đúng 3 trang
let currentKidsIndex = 0;
let currentKidsPage = 1;
let kidsSlideshowTimer = null;

function selectKidsSlide(index, scrollToStage = false) {
    currentKidsIndex = index;
    currentKidsPage = Math.floor(index / KIDS_PER_PAGE) + 1;

    const item = uncleHoKidsGallery[index];
    const mainImg = document.getElementById('kids-main-img');
    const mainTitle = document.getElementById('kids-main-title');
    const mainCap = document.getElementById('kids-main-caption');
    const counter = document.getElementById('kids-counter-badge');

    if (mainImg) {
        mainImg.src = item.img;
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(mainImg, { opacity: 0.35, scale: 0.98 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' });
        }
    }
    if (mainTitle) mainTitle.innerText = item.title;
    if (mainCap) mainCap.innerText = item.caption;
    if (counter) counter.innerText = `${String(index + 1).padStart(2, '0')} / ${uncleHoKidsGallery.length}`;

    renderKidsGrid();

    if (scrollToStage) {
        const stage = document.querySelector('#t02-sub-tradition .kids-stage-card');
        if (stage) stage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function moveKidsSlide(step) {
    let next = currentKidsIndex + step;
    if (next < 0) next = uncleHoKidsGallery.length - 1;
    if (next >= uncleHoKidsGallery.length) next = 0;
    selectKidsSlide(next, false);
}

function renderKidsGrid() {
    const grid = document.getElementById('kids-thumbs-grid');
    const pageInfo = document.getElementById('kids-page-indicator');
    const pagEl = document.getElementById('kids-pagination');
    if (!grid) return;

    const totalPages = Math.ceil(uncleHoKidsGallery.length / KIDS_PER_PAGE);
    const start = (currentKidsPage - 1) * KIDS_PER_PAGE;
    const items = uncleHoKidsGallery.slice(start, start + KIDS_PER_PAGE);

    if (pageInfo) pageInfo.innerText = `Trang ${currentKidsPage} / ${totalPages}`;

    grid.innerHTML = items.map((item, idx) => {
        const realIdx = start + idx;
        const activeClass = realIdx === currentKidsIndex ? 'active' : '';
        return `
            <div class="kids-thumb-card ${activeClass}" onclick="selectKidsSlide(${realIdx}, true)">
                <div class="kids-thumb-img-box">
                    <span class="kids-thumb-num">Ảnh ${String(realIdx + 1).padStart(2, '0')}</span>
                    <img src="${item.img}" alt="${item.title}" loading="lazy">
                </div>
                <div class="kids-thumb-title">${item.title}</div>
            </div>
        `;
    }).join('');

    if (pagEl) {
        let html = `<button type="button" class="page-btn" onclick="changeKidsPage(${currentKidsPage - 1})" ${currentKidsPage === 1 ? 'disabled' : ''}>← Trước</button>`;
        for (let p = 1; p <= totalPages; p++) {
            html += `<button type="button" class="page-btn ${p === currentKidsPage ? 'active' : ''}" onclick="changeKidsPage(${p})">${p}</button>`;
        }
        html += `<button type="button" class="page-btn" onclick="changeKidsPage(${currentKidsPage + 1})" ${currentKidsPage === totalPages ? 'disabled' : ''}>Sau →</button>`;
        pagEl.innerHTML = html;
    }
}

function changeKidsPage(page) {
    const totalPages = Math.ceil(uncleHoKidsGallery.length / KIDS_PER_PAGE);
    if (page < 1 || page > totalPages) return;
    currentKidsPage = page;
    renderKidsGrid();
}

function toggleKidsSlideshow() {
    const btn = document.getElementById('kids-autoplay-btn');
    if (kidsSlideshowTimer) {
        clearInterval(kidsSlideshowTimer);
        kidsSlideshowTimer = null;
        if (btn) {
            btn.classList.remove('active');
            btn.innerText = "▶ Trình chiếu tự động";
        }
    } else {
        if (btn) {
            btn.classList.add('active');
            btn.innerText = "⏸ Dừng trình chiếu";
        }
        kidsSlideshowTimer = setInterval(() => moveKidsSlide(1), 4000);
    }
}

function openKidsLightbox() {
    const item = uncleHoKidsGallery[currentKidsIndex];
    if (typeof openCustomLightbox === 'function') {
        openCustomLightbox(item.img, `${item.title} — ${item.caption}`);
    }
}

// ========================================================
// DỮ LIỆU & ĐIỀU KHIỂN TRIỂN LÃM 33 ẢNH: BÁC HỒ VỚI MIỀN NAM
// ========================================================
const uncleHoSouthGallery = Array.from({ length: 33 }, (_, i) => {
    const num = i + 1;
    const padded = String(num).padStart(2, '0');
    return {
        img: `./BacHo_MienNam/${num}.png`,
        title: `Bác Hồ với Miền Nam — Tư liệu ${padded}`,
        caption: `Tình cảm thiêng liêng của Chủ tịch Hồ Chí Minh dành cho đồng bào, chiến sĩ miền Nam ruột thịt — Tư liệu trưng bày số ${padded}.`
    };
});

const SOUTH_PER_PAGE = 9; // 9 ảnh / trang => 33 ảnh chia thành 4 trang
let currentSouthIndex = 0;
let currentSouthPage = 1;
let southSlideshowTimer = null;

function selectSouthSlide(index) {
    currentSouthIndex = index;
    currentSouthPage = Math.floor(index / SOUTH_PER_PAGE) + 1;

    const item = uncleHoSouthGallery[index];
    const mainImg = document.getElementById('south-main-img');
    const mainTitle = document.getElementById('south-main-title');
    const mainCap = document.getElementById('south-main-caption');
    const counter = document.getElementById('south-counter-badge');

    if (mainImg) {
        mainImg.src = item.img;
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(mainImg, { opacity: 0.35, scale: 0.98 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' });
        }
    }
    if (mainTitle) mainTitle.innerText = item.title;
    if (mainCap) mainCap.innerText = item.caption;
    if (counter) counter.innerText = `TƯ LIỆU ${String(index + 1).padStart(2, '0')} / ${uncleHoSouthGallery.length}`;

    renderSouthGrid();
}

function moveSouthSlide(step) {
    let next = currentSouthIndex + step;
    if (next < 0) next = uncleHoSouthGallery.length - 1;
    if (next >= uncleHoSouthGallery.length) next = 0;
    selectSouthSlide(next);
}

function renderSouthGrid() {
    const grid = document.getElementById('south-thumbs-grid');
    const pageInfo = document.getElementById('south-page-indicator');
    const pagEl = document.getElementById('south-pagination');
    if (!grid) return;

    const totalPages = Math.ceil(uncleHoSouthGallery.length / SOUTH_PER_PAGE);
    const start = (currentSouthPage - 1) * SOUTH_PER_PAGE;
    const items = uncleHoSouthGallery.slice(start, start + SOUTH_PER_PAGE);

    if (pageInfo) pageInfo.innerText = `Trang ${currentSouthPage} / ${totalPages}`;

    grid.innerHTML = items.map((item, idx) => {
        const realIdx = start + idx;
        const activeClass = realIdx === currentSouthIndex ? 'active' : '';
        return `
            <div class="south-mini-thumb ${activeClass}" onclick="selectSouthSlide(${realIdx})" title="${item.title}">
                <img src="${item.img}" alt="${item.title}" loading="lazy">
                <span class="south-mini-badge">${String(realIdx + 1).padStart(2, '0')}</span>
            </div>
        `;
    }).join('');

    if (pagEl) {
        let html = `<button type="button" class="page-btn" onclick="changeSouthPage(${currentSouthPage - 1})" ${currentSouthPage === 1 ? 'disabled' : ''}>‹</button>`;
        for (let p = 1; p <= totalPages; p++) {
            html += `<button type="button" class="page-btn ${p === currentSouthPage ? 'active' : ''}" onclick="changeSouthPage(${p})">${p}</button>`;
        }
        html += `<button type="button" class="page-btn" onclick="changeSouthPage(${currentSouthPage + 1})" ${currentSouthPage === totalPages ? 'disabled' : ''}>›</button>`;
        pagEl.innerHTML = html;
    }
}

function changeSouthPage(page) {
    const totalPages = Math.ceil(uncleHoSouthGallery.length / SOUTH_PER_PAGE);
    if (page < 1 || page > totalPages) return;
    currentSouthPage = page;
    renderSouthGrid();
}

function toggleSouthSlideshow() {
    const btn = document.getElementById('south-autoplay-btn');
    if (southSlideshowTimer) {
        clearInterval(southSlideshowTimer);
        southSlideshowTimer = null;
        if (btn) {
            btn.classList.remove('active');
            btn.innerText = "▶ Trình chiếu";
        }
    } else {
        if (btn) {
            btn.classList.add('active');
            btn.innerText = "⏸ Tạm dừng";
        }
        southSlideshowTimer = setInterval(() => moveSouthSlide(1), 4000);
    }
}

function openSouthLightbox() {
    const item = uncleHoSouthGallery[currentSouthIndex];
    if (typeof openCustomLightbox === 'function') {
        openCustomLightbox(item.img, `${item.title} — ${item.caption}`);
    }
}

// ========================================================
// 4. TỦ SÁCH ĐIỆN TỬ HỒ CHÍ MINH (3 CHUYÊN MỤC CHUẨN XÁC)
// ========================================================
const ebooksLibrary = [
    {
        id: 0,
        category: "tac-pham-cua-hcm",
        categoryLabel: "Tác phẩm của Hồ Chí Minh",
        coverImg: "./img/ban_an_che_do_tdp.jpg",
        fallbackImg: "https://placehold.co/320x450/b45309/fffbeb?text=Ban+An+Che+Do+Thuc+Dan+Phap",
        title: "Bản Án Chế Độ Thực Dân Pháp",
        author: "Nguyễn Ái Quốc",
        year: "1925",
        bookUrl: "https://chicuccntyhcm.gov.vn/file.axd?file=2024%2F9%2FBan_an_che_do_thuc_dan_Phap.pdf",
        desc: "Tác phẩm lý luận – chính luận đanh thép tố cáo tội ác bóc lột, ngu dân và đàn áp của chủ nghĩa thực dân tại Đông Dương và các nước thuộc địa."
    },
    {
        id: 1,
        category: "tac-pham-cua-hcm",
        categoryLabel: "Tác phẩm của Hồ Chí Minh",
        coverImg: "./img/duong-kach-menh.png",
        fallbackImg: "https://placehold.co/320x450/991b1b/fef08a?text=Duong+Kach+Menh",
        title: "Đường Kách Mệnh",
        author: "Nguyễn Ái Quốc",
        year: "1927",
        bookUrl: "https://dangbosatra.vn/wp-content/uploads/2023/10/TacPhamDuongKachMenh-1.pdf",
        desc: "Bảo vật Quốc gia tập hợp các bài giảng của lãnh tụ Nguyễn Ái Quốc tại lớp huấn luyện cán bộ ở Quảng Châu (1925–1927), vạch rõ con đường giải phóng dân tộc."
    },
    {
        id: 2,
        category: "tac-pham-cua-hcm",
        categoryLabel: "Tác phẩm của Hồ Chí Minh",
        coverImg: "./img/Nhat-Ky-Trong-Tu.jpg",
        fallbackImg: "https://placehold.co/320x450/881313/fde68a?text=Nhat+Ky+Trong+Tu",
        title: "Nhật Ký Trong Tù (Ngục Trung Nhật Ký)",
        author: "Hồ Chí Minh",
        year: "1942–1943",
        bookUrl: "https://sonoivu.hochiminhcity.gov.vn/documents/20197/109501/Nhat+Ky+Trong+Tu.pdf//",
        desc: "Tập thơ chữ Hán gồm 133 bài sáng tác trong thời gian bị giam giữ tại Quảng Tây, tỏa sáng tinh thần lạc quan cách mạng và ý chí thép của người chiến sĩ cộng sản."
    },
    {
        id: 3,
        category: "tac-pham-cua-hcm",
        categoryLabel: "Tác phẩm của Hồ Chí Minh",
        coverImg: "./img/suadoi_loilamviec.jpg",
        fallbackImg: "https://placehold.co/320x450/7f1d1d/fef08a?text=Sua+Doi+Loi+Lam+Viec",
        title: "Sửa Đổi Lối Làm Việc",
        author: "X.Y.Z (Hồ Chí Minh)",
        year: "1947",
        bookUrl: "https://tulieuhochiminh.vnulib.edu.vn/bitstream/VNUHCM/12955/1/Sua%20doi%20le%20loi%20lam%20viec.pdf",
        desc: "Cẩm nang xây dựng Đảng, rèn luyện đạo đức cách mạng, chống bệnh quan liêu, mệnh lệnh và nêu cao tinh thần gần dân, trọng dân của cán bộ, đảng viên."
    },
    {
        id: 4,
        category: "tac-pham-cua-hcm",
        categoryLabel: "Tác phẩm của Hồ Chí Minh",
        coverImg: "./img/dichucHCM.jpg",
        fallbackImg: "https://placehold.co/320x450/b45309/fffbeb?text=Di+Chuc+Bac+Ho",
        title: "Di Chúc Của Chủ Tịch Hồ Chí Minh",
        author: "Hồ Chí Minh",
        year: "1965–1969",
        bookUrl: "https://hochiminh.vn/upload/3000001/20251024/c2d1fd18fc10cd3ca1af35beaf6b0090DCCCTHCM.pdf",
        desc: "Bảo vật Quốc gia kết tinh toàn bộ tinh hoa tư tưởng, đạo đức, phong cách và những lời căn dặn thiết tha của Bác dành cho toàn Đảng, toàn dân và thế hệ trẻ."
    },
    {
        id: 5,
        category: "tac-pham-ve-hcm",
        categoryLabel: "Tác phẩm về Hồ Chí Minh",
        coverImg: "./img/bup-sen-xanh.jpg",
        fallbackImg: "https://placehold.co/320x450/1e3a2f/fef3c7?text=Bup+Sen+Xanh",
        title: "Búp Sen Xanh",
        author: "Nhà văn Sơn Tùng",
        year: "1982",
        bookUrl: "https://thpthiephoa1.edu.vn/wp-content/uploads/Bup-Sen-xanh.pdf",
        desc: "Tiểu thuyết lịch sử kinh điển tái hiện xúc động thời thơ ấu, thời niên thiếu và tuổi hai mươi của Nguyễn Sinh Cung – Nguyễn Tất Thành cho đến giây phút rời Bến Nhà Rồng."
    },
    {
        id: 6,
        category: "tac-pham-ve-hcm",
        categoryLabel: "Tác phẩm về Hồ Chí Minh",
        coverImg: "./img/mauchuyenHCM.jpg",
        fallbackImg: "https://placehold.co/320x450/991b1b/fef08a?text=Nhung+Mau+Chuyen+Ve+Doi+Hoat+Dong",
        title: "Những Mẩu Chuyện Về Đời Hoạt Động Của Hồ Chủ Tịch",
        author: "Trần Dân Tiên",
        year: "1948",
        bookUrl: "https://ttgdnngdtxq7.edu.vn/upload/ckfinder/files/Nhung-mau-chuyen-ve-doi-hoat-dong-cua-Ho-Chu-Tich.pdf",
        desc: "Tác phẩm chân thực ghi lại chặng đường gian khổ nhưng vĩ đại của Nguyễn Ái Quốc – Hồ Chí Minh từ khi rời Bến Nhà Rồng năm 1911 đến những ngày đầu lập nước."
    },
    {
        id: 7,
        category: "tac-pham-ve-hcm",
        categoryLabel: "Tác phẩm về Hồ Chí Minh",
        coverImg: "./img/bienniensuHCM.jpg",
        fallbackImg: "https://placehold.co/320x450/92400e/fffbeb?text=Ho+Chi+Minh+Bien+Nien+Tieu+Su",
        title: "Hồ Chí Minh — Biên Niên Tiểu Sử (Tập 1: 1890–1929)",
        author: "Viện Hồ Chí Minh và các lãnh tụ của Đảng",
        year: "2016",
        bookUrl: "https://stbook.vn/sach-viet-ve-chu-tich-ho-chi-minh?code=ho-chi-minh-bien-nien-tieu-su-tap-1&id=1135",
        desc: "Công trình khoa học lịch sử hệ thống hóa đầy đủ, chính xác từng sự kiện, mốc thời gian và hoạt động của Chủ tịch Hồ Chí Minh từ thuở thiếu thời đến năm 1929."
    },
    {
        id: 8,
        category: "tac-pham-ve-hcm",
        categoryLabel: "Tác phẩm về Hồ Chí Minh",
        coverImg: "./img/BacHovoiMienNam.jpg",
        fallbackImg: "https://placehold.co/320x450/7f1d1d/fde68a?text=Bac+Ho+Voi+Mien+Nam",
        title: "Bác Hồ Với Miền Nam — Miền Nam Với Bác Hồ",
        author: "NXB Chính trị quốc gia Sự thật",
        year: "2020",
        bookUrl: "https://thuviensachhochiminh.tphcm.gov.vn/pdf?p_p_id=0000_WAR_lemediaportlet&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&p_p_col_id=column-2&p_p_col_count=1&_0000_WAR_lemediaportlet_bookId=202&_0000_WAR_lemediaportlet_urlFile=https%3A%2F%2Fthuviensachhochiminh.tphcm.gov.vn%2Fdocuments%2F20181%2F28765%2FBacHovoimiennamMienNamvoiBacHo.pdf%2Fead53fc8-c2e4-43a9-a264-c300b4e0f78e",
        desc: "Tập hợp những câu chuyện, thiêng liêng thể hiện tình cảm sâu nặng của Chủ tịch Hồ Chí Minh dành cho đồng bào miền Nam và thành phố mang tên Người."
    },
    {
        id: 9,
        category: "bai-bao-ve-hcm",
        categoryLabel: "Những bài báo về Hồ Chí Minh",
        coverImg: "./img/hanhtrinhcuatau.jpg",
        fallbackImg: "https://placehold.co/320x450/7f1d1d/fde68a?text=Tap+Chi+Xua+%26+Nay",
        title: "Từ Bến Nhà Rồng — Hành Trình Của Tàu Amiral Latouche-Tréville Năm 1911",
        author: "Nguyễn Đại Hùng Lộc (Tạp chí Xưa & Nay)",
        year: "2026",
        bookUrl: "https://tulieuhochiminh.vnulib.edu.vn/flowpaper/simple_document.php?subfolder=14/52/17/&doc=145217252857188378532683061162621896308&bitsid=a7e39533-6524-4aa8-bfc9-a5ddc3eea53b&uid=",
        desc: "Bài nghiên cứu lịch sử làm rõ hải trình, bối cảnh Thương cảng Sài Gòn và bước ngoặt ngày 05/06/1911 khi người thanh niên Văn Ba rời tổ quốc tìm đường cứu nước."
    },
    {
        id: 10,
        category: "bai-bao-ve-hcm",
        categoryLabel: "Những bài báo về Hồ Chí Minh",
        coverImg: "./img/qua-trinh-chuyen-hương.jpg",
        fallbackImg: "https://placehold.co/320x450/92400e/fef3c7?text=Tap+Chi+Lich+Su+Dang",
        title: "Từ Bến Cảng Nhà Rồng Đến Đại Hội Tours: Quá Trình Chuyển Hướng Tư Tưởng",
        author: "ThS. Võ Hoàng Anh (Tạp chí Lịch sử Đảng)",
        year: "2026",
        bookUrl: "https://tulieuhochiminh.vnulib.edu.vn/flowpaper/simple_document.php?subfolder=10/09/29/&doc=100929645695510227102778971063394592113&bitsid=482db705-3bbb-4b0a-be6a-05e924cd3070&uid=",
        desc: "Phân tích hành trình nhận thức của Nguyễn Ái Quốc từ chủ nghĩa yêu nước truyền thống đến chủ nghĩa Mác – Lênin và tham gia sáng lập Đảng Cộng sản Pháp năm 1920."
    },
    {
        id: 11,
        category: "bai-bao-ve-hcm",
        categoryLabel: "Những bài báo về Hồ Chí Minh",
        coverImg: "./img/khatvongdoclap.jpg",
        fallbackImg: "https://placehold.co/320x450/1e3a2f/fef3c7?text=Nghien+Cuu+Tu+Tuong+HCM",
        title: "Khát Vọng Độc Lập, Tự Do Của Nguyễn Tất Thành – Nguyễn Ái Quốc",
        author: "PGS.TS. Bùi Đình Phong (Tạp chí Lịch sử Đảng)",
        year: "2021",
        bookUrl: "https://thuvienbinhduong.org.vn/Resources/Docs/PDF/2021/5-6/H%E1%BB%93%20Ch%C3%AD%20Minh%20v%E1%BB%9Bi%20kh%C3%A1t%20v%E1%BB%8Dng.pdf",
        desc: "Chuyên đề báo chí khẳng định giá trị trường tồn của tư tưởng Hồ Chí Minh về độc lập dân tộc gắn liền với chủ nghĩa xã hội trong sự nghiệp đổi mới hiện nay."
    }
];

let currentBookCategory = 'all';

function updateBookFilterCounts() {
    const allBtn = document.querySelector('#ebook-filter-pills .filter-pill-btn[onclick*="\'all\'"]');
    if (allBtn) {
        allBtn.innerText = `Tất cả (${ebooksLibrary.length})`;
    }
}

function renderEbooks() {
    const grid = document.getElementById('ebook-shelf-grid');
    if (!grid) return;

    const searchInput = document.getElementById('ebook-search-input');
    const keyword = searchInput ? searchInput.value.trim().toLowerCase() : '';

    const filtered = ebooksLibrary.filter(book => {
        const matchCat = (currentBookCategory === 'all') || (book.category === currentBookCategory);
        const matchSearch = !keyword ||
            book.title.toLowerCase().includes(keyword) ||
            book.author.toLowerCase().includes(keyword) ||
            book.desc.toLowerCase().includes(keyword);
        return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 2.5rem; color: var(--text-muted);">Không tìm thấy đầu sách phù hợp với từ khóa của bạn.</div>`;
        return;
    }

    grid.innerHTML = filtered.map(book => `
        <article class="ebook-card">
            <div>
                <div class="ebook-card-cover-stage">
                    <div class="book-real-cover">
                        <div class="book-spine"></div>
                        <img src="${book.coverImg}" alt="${book.title}" onerror="this.src='${book.fallbackImg}'">
                    </div>
                </div>
                <div class="ebook-card-cat">${book.categoryLabel} • ${book.year}</div>
                <h3 class="ebook-card-title">${book.title}</h3>
                <p style="font-size:0.82rem; font-weight:700; color:#78350f; margin-bottom:0.45rem;">✍️ ${book.author}</p>
                <p class="ebook-card-desc">${book.desc}</p>
            </div>
            <div class="ebook-card-footer">
                <span style="font-size:0.78rem; font-weight:700; color:#92400e;">📖 Sách điện tử</span>
                <a href="${book.bookUrl}" target="_blank" rel="noopener noreferrer" class="btn-red" style="text-decoration:none;">
                    Mở sách ↗
                </a>
            </div>
        </article>
    `).join('');
}

function filterEbooks(category, btn) {
    currentBookCategory = category;
    document.querySelectorAll('#ebook-filter-pills .filter-pill-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderEbooks();
}

function searchEbooks() {
    renderEbooks();
}

// ========================================================
// 5. TAB PODCAST (29 SỐ PHÁT THANH ĐẦY ĐỦ + PHÂN TRANG 6 SỐ/TRANG)
// ========================================================
const podcastEpisodes = [
    {
        badge: "SỐ 01",
        title: "Tháng 5 nhớ Bác",
        summary: "Cuốn sách \"Đạo đức Bác Hồ - Tấm gương soi cho muôn đời\" của Tiến sĩ Trần Viết Hoàn (nguyên Giám đốc Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch) là một ấn phẩm quý, phác họa chân thực và sâu sắc về lối sống, nhân cách thanh cao của Chủ tịch Hồ Chí Minh. Sách dày khoảng 370 trang, bao gồm hơn 36 bài viết ngắn gọn, mộc mạc. Khắc họa tư tưởng, đạo đức và phong cách của Người thông qua những chi tiết đời thường nhưng vĩ đại như: tình yêu thương bao la, sự giản dị, tác phong làm việc khoa học, và tinh thần cần, kiệm, liêm, chính.",
        audioUrl: "./audio/Tập 1_ Tháng 5 nhớ Bác - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 02",
        title: "Trích đoạn “ tư tưởng Hồ Chí Minh về đoàn kết ”",
        summary: "Sáng thứ Hai lại bắt đầu với rất nhiều công việc đang chờ phía trước. Có người vừa kết thúc một cuộc họp. Có người đang ngồi trước màn hình với lịch làm việc kín cả ngày. Cũng có người đang cố bắt nhịp lại sau một cuối tuần ngắn ngủi. Và giữa guồng quay quen thuộc ấy, đôi khi điều khiến con người mệt nhất không hẳn là áp lực công việc… mà là cảm giác mọi thứ đang dần thiếu đi sự kết nối, sẻ chia và đồng lòng với nhau. Có lẽ vì thế mà đến hôm nay, tư tưởng về đại đoàn kết của Hồ Chí Minh vẫn còn nguyên giá trị.",
        audioUrl: "./audio/Tập 2_ Trích đoạn _Tư tưởng Hồ Chí Minh về đoàn kết_ - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 03",
        title: "Ai yêu nhi đồng bằng Bác Hồ Chí Minh",
        summary: "Khi nhắc đến thiếu nhi, mỗi người dân Việt Nam lại nhớ về một tình cảm vô cùng đặc biệt của Bác Hồ kính yêu. Trong muôn vàn tình thương yêu mà Bác dành cho đồng bào, chiến sĩ và Nhân dân cả nước, luôn có một tình yêu sâu nặng dành cho các cháu thiếu niên, nhi đồng.",
        audioUrl: "./audio/Tập 3_ Ai yêu nhi đồng Bằng Bác Hồ Chí Minh.mp3",
    },
    {
        badge: "SỐ 04",
        title: "Bác Hồ với người cao tuổi",
        summary: "Sinh thời, Bác Hồ luôn dành sự kính trọng đặc biệt đối với các bậc cao niên. Người không chỉ xem các cụ là chỗ dựa tinh thần của gia đình, mà còn là một nguồn lực quan trọng, góp phần vun đắp sức mạnh đoàn kết và phát triển của đất nước. Cách đây hơn nửa thế kỷ, Bác đã viết một bài báo với nhan đề rất ý nghĩa: \"Tuổi tác càng cao, lòng yêu nước càng lớn\". Một nhan đề ngắn gọn, nhưng chứa đựng sự trân trọng sâu sắc của Người đối với những đóng góp thầm lặng và bền bỉ của lớp người đi trước.",
        audioUrl: "./audio/Tập 4_ Bác Hồ với người cao tuổi - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 05",
        title: "Những lời căn dặn của Bác Hồ với người làm báo",
        summary: "Nhân dịp hướng tới kỷ niệm 101 năm Ngày Báo chí Cách mạng Việt Nam 21 tháng 6, chương trình xin gửi lời tri ân đến những người đang ngày ngày làm việc phía sau những trang báo, những bản tin, những khung hình và những dòng thông tin đến với cộng đồng. Kính chúc các nhà báo, phóng viên, biên tập viên và những người làm công tác truyền thông luôn giữ tâm sáng, lòng trong, bút sắc; vững vàng bản lĩnh nghề nghiệp, giàu nhiệt huyết cống hiến và tiếp tục lan tỏa những giá trị tốt đẹp đến với xã hội.",
        audioUrl: "./audio/Tập 5_ Những lời căn dặn của Bác Hồ với người làm báo - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 06",
        title: "Tình cảm Bác Hồ dành cho gia đình",
        summary: "Sinh thời, Chủ tịch Hồ Chí Minh dẫu dành trọn cuộc đời cho Tổ quốc, Bác chưa bao giờ rời xa những giá trị của tình thân. Trong từng lá thư gửi người thân, trong nỗi nhớ quê hương, trong sự quan tâm dành cho mỗi gia đình Việt Nam, luôn hiện lên một trái tim giàu yêu thương và đầy nghĩa tình.",
        audioUrl: "./audio/Tập 6_ Tình cảm Bác Hồ dành cho gia đình - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 07",
        title: "“Miền Nam luôn trong trái tim tôi” – 50 năm TP Sài Gòn – Gia Định vinh dự mang tên Chủ tịch Hồ Chí Minh",
        summary: "Hướng về dấu mốc đặc biệt - 50 năm Thành phố Sài Gòn - Gia Định chính thức vinh dự mang tên Chủ tịch Hồ Chí Minh, từ ngày 2/7/1976 đến ngày 2/7/2026. Nhưng có một điều rất đặc biệt mà lịch sử đã ghi lại. Ngay từ năm 1946, khi cuộc kháng chiến còn muôn vàn gian khó, nhiều nhân sĩ, trí thức và đồng bào Nam Bộ đã tha thiết đề nghị lấy tên Chủ tịch Hồ Chí Minh đặt cho thành phố Sài Gòn như một biểu tượng của niềm tin, của lòng kính yêu và khát vọng về một nước Việt Nam độc lập, thống nhất.",
        audioUrl: "./audio/Tập 7_ _Miền Nam luôn trong trái tim tôi_ - 50 năm TP Sài Gòn - Gia Định vinh dự mang tên Chủ tịch Hồ Chí Minh - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 08",
        title: "Quan điểm của Hồ Chí Minh về đánh giá cán bộ và vận dụng của Đảng ta trong thời kỳ đổi mới",
        summary: "Những ngày này, ở nhiều địa phương, nhiều cơ quan, đơn vị tại TPHCM, việc sắp xếp tổ chức, điều chỉnh địa giới hành chính, đổi mới mô hình hoạt động hay đẩy mạnh chuyển đổi số đều đang hướng đến một mục tiêu chung: xây dựng một nền hành chính tinh gọn hơn, hiệu quả hơn và phục vụ Nhân dân tốt hơn. Đó cũng là tinh thần đổi mới được nhấn mạnh trong Nghị quyết 57-NQ/TW về phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia.",
        audioUrl: "./audio/Tập 8_ Quan điểm của Hồ Chí Minh về đánh giá cán bộ và vận dụng của Đảng ta trong thời kỳ đổi mới - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 09",
        title: "Tư tưởng Hồ Chí Minh về công việc chăm sóc sức khỏe nhân dân",
        summary: "Chăm sóc sức khỏe Nhân dân không chỉ là trách nhiệm của ngành y. Đó là trách nhiệm của cả hệ thống chính trị và của mỗi chúng ta, bắt đầu từ việc biết trân trọng sức khỏe của chính mình, của gia đình và của cộng đồng. Bởi như Bác từng căn dặn, có sức khỏe thì mới có thể học tập, lao động, cống hiến và dựng xây đất nước.",
        audioUrl: "./audio/Tập 9_ Tư tưởng Hồ Chí Minh về công tác chăm sóc sức khỏe nhân dân - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 10",
        title: "THƯ BÁC HỒ GỬI GIA ĐÌNH BÁC SĨ VŨ ĐÌNH TỤNG VÀ CÂU CHUYỆN CẢM ĐỘNG",
        summary: "Tháng Bảy về, mang theo những ký ức không thể lãng quên. Nhưng hơn cả sự tưởng nhớ, đó còn là dịp để mỗi chúng ta lặng lại, để thêm trân trọng mỗi ngày được sống – học tập và làm việc giữa bầu trời tự do – hạnh phúc, phía sau hòa bình hôm nay là biết bao cuộc đời đã gửi lại tuổi xuân nơi chiến trường.",
        audioUrl: "./audio/Tập 10_ THƯ BÁC HỒ GỬI GIA ĐÌNH BÁC SĨ VŨ ĐÌNH TỤNG VÀ CÂU CHUYỆN CẢM ĐỘNG - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 11",
        title: "Thư của Chủ tịch Hồ Chí Minh trong Ngày Thương binh toàn quốc đầu tiên năm 1947",
        summary: "Những giá trị của hòa bình, hạnh phúc, hiện diện trong từng nhịp sống bình thường mà quý giá. Tất cả đều được đánh đổi bằng sự hy sinh của biết bao người chưa từng kịp sống trọn tuổi thanh xuân, của bao người anh hùng đã ngã xuống, hòa máu mình vào màu đất mẹ.",
        audioUrl: "./audio/Tập 11_ Thư của Chủ tịch Hồ Chí Minh trong Ngày Thương binh toàn quốc đầu tiên năm 1947 - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 12",
        title: "Học và làm theo lời Bác dạy về công tác tuyên truyền",
        summary: "Sinh thời, Chủ tịch Hồ Chí Minh luôn dành sự quan tâm đặc biệt đến công tác tuyên truyền. Theo Người, đây không chỉ là nhiệm vụ của riêng một ngành hay một lực lượng, mà là công việc quan trọng trong sự nghiệp cách mạng, góp phần thống nhất nhận thức, củng cố niềm tin và khơi dậy sức mạnh của toàn dân tộc.",
        audioUrl: "./audio/Tập 12_ HỌC VÀ LÀM THEO LỜI BÁC DẠY VỀ CÔNG TÁC TUYÊN TRUYỀN - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 13",
        title: "Những Bài học thiết thực cho tuổi trẻ học tập, đi theo con đường của chủ tịch Hồ Chí Minh",
        summary: "Ngày 12/8 – Ngày Quốc tế Thanh niên được Đại Hội đồng Liên hợp Quốc chọn vào ngày 12 tháng 8 hàng năm, bắt đầu từ năm 1999, với ý nghĩa về sự nhìn nhận vai trò, tiếng nói và những đóng góp của người trẻ, tôn vinh sức trẻ, sự sáng tạo và năng lực đổi mới của thế hệ tiếp nối đối với cộng đồng và tương lai.",
        audioUrl: "./audio/Tập 13_ “Những bài học thiết thực cho tuổi trẻ học tập, đi theo con đường của Chủ tịch Hồ Chí Minh” - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 14",
        title: "Bác Hồ với Công an nhân dân",
        summary: "Ngày 19/8/1945, Cách mạng Tháng Tám thành công, mở ra kỷ nguyên độc lập của dân tộc. Cũng từ những ngày đầu của chính quyền cách mạng, lực lượng Công an nhân dân đã mang trên mình một nhiệm vụ đặc biệt: bảo vệ chính quyền, giữ gìn an ninh, trật tự và bảo vệ cuộc sống của Nhân dân.",
        audioUrl: "./audio/Tập 14_ Bác Hồ với Công an nhân dân  - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 15",
        title: "Người học trò xuất sắc của Chủ Tịch Hồ Chí Minh",
        summary: "ĐỘC LẬP DÂN TỘC – GIÁ TRỊ TRƯỜNG TỒN 🇻🇳 (Kỷ niệm 81 năm Ngày Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam 2/9/1945 - 2/9/2026) \"Có những phút làm nên lịch sử\", câu thơ của Tố Hữu về một sự kiện khác nhưng cũng rất đúng với thời khắc 2.9.1945, khi Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn độc lập tại Quảng trường Ba Đình, khai sinh nước Việt Nam Dân chủ Cộng hòa, mở ra một kỷ nguyên của độc lập dân tộc gắn liền với quyền làm chủ của nhân dân Việt Nam.",
        audioUrl: "./audio/Tập 15_ Người học trò xuất sắc của Chủ tịch Hồ Chí Minh - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 16",
        title: "ĐỘC LẬP DÂN TỘC – GIÁ TRỊ TRƯỜNG TỒN",
        summary: "(Kỷ niệm 81 năm Ngày Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam 2/9/1945 - 2/9/2026) \"Có những phút làm nên lịch sử\", câu thơ của Tố Hữu về một sự kiện khác nhưng cũng rất đúng với thời khắc 2.9.1945, khi Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn độc lập tại Quảng trường Ba Đình, khai sinh nước Việt Nam Dân chủ Cộng hòa, mở ra một kỷ nguyên của độc lập dân tộc gắn liền với quyền làm chủ của nhân dân Việt Nam.",
        audioUrl: "./audio/Tập 16_ ĐỘC LẬP DÂN TỘC – GIÁ TRỊ TRƯỜNG TỒN  - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 17",
        title: "“Đôi chân hay đi, đôi mắt hay nhìn, cái óc hay nghĩ.”",
        summary: "Công nghệ đang thay đổi cách chúng ta làm việc. Chuyển đổi số thay đổi cách một cơ quan vận hành. Và đất nước đang bước vào vận trình mới, nơi đổi mới không còn là một lựa chọn, mà là yêu cầu của sự phát triển. Chúng ta tiện ích hơn với những kho dữ liệu số. Có trí tuệ nhân tạo. Có nền tảng số. Nhưng công nghệ không thể thay thế trách nhiệm của con người.",
        audioUrl: "./audio/Tập 17 _ “Đôi chân hay đi, đôi mắt hay nhìn, cái óc hay nghĩ.”  - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 18",
        title: "“Nấc thang mới trong học tập và thực hành theo Bác”",
        summary: "Trong công cuộc xây dựng, chỉnh đốn Đảng và phát triển đất nước, việc học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh từ lâu đã trở thành phong trào thi đua sâu rộng, thấm sâu vào đời sống xã hội. Chặng đường 10 năm thực hiện Chỉ thị 05-CT/TW cho thấy những kết quả tích cực và sức lan tỏa của phong trào trong toàn hệ thống chính trị.",
        audioUrl: "./audio/Tập 18_ “Nấc thang mới trong học tập và thực hành theo Bác” - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 19",
        title: "Lời Bác Hồ dạy ngày này năm xưa 21/9/1954 – Bác Hồ động viên đồng bào miền Nam tập kết ra Bắc",
        summary: "Ngày này năm xưa, 21/9/1954, giữa những ngày đồng bào miền Nam tập kết ra Bắc, Bác Hồ viết thư thăm hỏi, động viên và căn dặn cán bộ, chiến sĩ cùng các gia đình. Chỉ một bức thư chưa đầy 200 chữ, nhưng có một câu nói vẫn còn nguyên sức lay động: “Nam Bắc vẫn là một nhà.” Xa quê nhưng không xa Tổ quốc. Mỗi người ở một vị trí, nhưng đều có thể góp một phần của mình cho việc chung.",
        audioUrl: "./audio/Tập 19_ _Lời Bác Hồ dạy ngày này năm xưa 21_9_1954 – Bác Hồ động viên đồng bào miền Nam tập kết ra Bắc_ - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 20",
        title: "Bác Hồ với người cao tuổi",
        summary: "Ngày 1/10/2026 – Kỷ niệm 35 năm Ngày Quốc tế Người cao tuổi, đây là dịp quan trọng để cộng đồng quốc tế cũng như mỗi quốc gia bày tỏ lòng biết ơn, sự tôn vinh sâu sắc đối với thế hệ đi trước – những người đã dành cả cuộc đời cho sự nghiệp xây dựng, bảo vệ Tổ quốc và vun đắp hạnh phúc cho gia đình.",
        audioUrl: "./audio/Tập 20_ Bác Hồ với người cao tuổi - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 21",
        title: "Tư tưởng Hồ Chí Minh về làm chủ công nghệ",
        summary: "\"Tự lực cánh sinh, làm chủ nhà máy, làm chủ công nghệ là một hợp phần quan trọng trong tư tưởng độc lập tự chủ của Chủ tịch Hồ Chí Minh.\" Khi nói về cải tiến khoa học và kỹ thuật, Bác Hồ đã từng đặt ra một nguyên lý rất rõ: “Khoa học phải từ sản xuất mà ra và phải trở lại phục vụ sản xuất, phục vụ quần chúng…” Đằng sau lời dạy ấy là một cách nhìn rất thực tế: tri thức không đứng ngoài cuộc sống, công nghệ không phải để phô diễn sự hiện đại, mà để giải quyết những việc cuộc sống đang cần, làm cho công việc tốt hơn, năng suất cao hơn và đời sống thuận tiện hơn.",
        audioUrl: "./audio/Tập 21_ _Tư tưởng Hồ Chí Minh về làm chủ công nghệ_ - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 22",
        title: "TƯ TƯỞNG “DÂN LÀ CHỦ VÀ DÂN LÀM CHỦ” QUA BÀI BÁO DÂN VẬN CỦA CHỦ TỊCH HỒ CHÍ MINH",
        summary: "Nguồn: Tạp chí Cộng sản điện tử. Sinh thời, Chủ tịch Hồ Chí Minh đã để lại cho Đảng ta và Nhân dân ta một di sản vô giá về tư tưởng dân vận. Câu nói “Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công” là một tư tưởng cốt lõi của Chủ tịch Hồ Chí Minh, được Người viết trong tác phẩm Dân vận đăng trên báo Sự Thật vào ngày 15/10/1949.",
        audioUrl: "./audio/Tập 22_ TƯ TƯỞNG “DÂN LÀ CHỦ VÀ DÂN LÀM CHỦ” - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 23",
        title: "Câu chuyện về Bác: “Tư tưởng và tình cảm của Bác Hồ với phụ nữ”",
        summary: "Cảm ơn Quý vị trong rất nhiều những sự lựa chọn, đã dành khoảng thời gian ghé vào, chạm và nghe Podcast vào mỗi sáng thứ Hai đầu tuần, gặp nhau qua một câu chuyện, một tư tưởng và những lời dạy sâu sắc nhưng giản dị, thấm nhuần của Chủ tịch Hồ Chí Minh – soi rọi vào mỗi việc chúng ta làm, cách chúng ta nghĩ.",
        audioUrl: "./audio/Tập 23_ Câu chuyện về Bác_ “Tư tưởng và tình cảm của Bác Hồ với phụ nữ” - Theo dấu chân Người.mp3",
    },
    {
        badge: "SỐ 24",
        title: "Tính thời sự từ bài học dùng người của Bác",
        summary: "Trong bối cảnh bộ máy ngày càng tinh gọn, chuyển đổi số ngày càng sâu rộng, yêu cầu đặt ra với đội ngũ cán bộ cũng cao hơn: làm việc hiệu quả, thích ứng với công nghệ, nhưng vẫn phải gần dân, hiểu dân và biết điều dân đang cần.",
        audioUrl: "./audio/Tập-24_-Tính-thời-sự-từ-bài-học-dùng-người-của-Bác-Theo-dấu-chân-Người.mp3",
    },
    {
        badge: "SỐ 25",
        title: "Bài học về sự đoàn kết qua mẩu chuyện “Sự phân công”",
        summary: "Trong bối cảnh chuyển đổi số và đổi mới phương thức hoạt động, quản trị công vụ hiện nay, yêu cầu đặt ra đối với mỗi cơ quan, đơn vị không chỉ là hoàn thành nhiệm vụ, mà còn phải nâng cao chất lượng, tiến độ và hiệu quả thực thi. Điều đó đòi hỏi năng lực tổ chức và sử dụng cán bộ chính là một trong những yếu tố quyết định hiệu quả công việc.",
        audioUrl: "./audio/Tập-25_-Bài-học-về-sự-đoàn-kết-qua-mẩu-chuyện-“Sự-phân-công”-Theo-dấu-chân-Người.mp3",
    },
    {
        badge: "SỐ 26",
        title: "Bác Hồ nói về pháp luật",
        summary: "Nhân Ngày Pháp luật Việt Nam 9/11, chúng ta cùng nhìn lại tư tưởng và tấm gương của Chủ tịch Hồ Chí Minh về tôn trọng Hiến pháp, pháp luật và kỷ cương xã hội. Điều đáng suy ngẫm là Người không chỉ yêu cầu mọi người chấp hành quy định, mà chính Người luôn nghiêm túc thực hiện, không đặt mình ngoài những nguyên tắc chung.",
        audioUrl: "./audio/Tập-26_-Bác-Hồ-nói-về-pháp-luật-Theo-dấu-chân-Người.mp3",
    },
    {
        badge: "SỐ 27",
        title: "Gìn giữ bản sắc – Gắn kết nghĩa tình",
        summary: "Vào những ngày này, từ các phường, xã đến từng khu dân cư trên khắp cả nước, không khí Ngày hội Đại đoàn kết toàn dân tộc gắn với dấu mốc kỷ niệm 96 năm Ngày thành lập Mặt trận Dân tộc thống nhất Việt Nam – Ngày truyền thống Mặt trận Tổ quốc Việt Nam (18/11/1930 -18/11/2026), đang được lan tỏa trong niềm vui sum họp và tinh thần gắn kết cộng đồng.",
        audioUrl: "./audio/Số-27-Gìn-giữ-bản-sắc-–-Gắn-kết-nghĩa-tình-Theo-dấu-chân-Người.mp3",
    },
    {
        badge: "SỐ 28",
        title: "Văn hóa soi đường cho Quốc Dân đi",
        summary: "Những ngày này, không khí hướng về Ngày Văn hóa Việt Nam 24/11 đang lan tỏa qua nhiều hoạt động văn hóa, nghệ thuật. Tháng 11 năm 2026 ghi dấu sự hội tụ đầy ý nghĩa của ba sự kiện chính trị - văn hóa lớn của đất nước: Kỷ niệm 80 năm Hội nghị Văn hóa toàn quốc lần thứ nhất (24/11/1946 – 24/11/2026), lần đầu tiên cả nước hân hoan đón chào “Ngày Văn hóa Việt Nam” (24/11) theo Nghị quyết số 80-NQ/TW của Bộ Chính trị và Ngày hội Đại đoàn kết toàn dân tộc (18/11).",
        audioUrl: "./audio/Số-28_-Văn-hóa-soi-đường-quốc-dân-đi-Theo-dấu-chân-Người.mp3",
    },
    {
        badge: "SỐ 29",
        title: "Lời Bác dạy luôn chỉ dẫn hành động cho tôi",
        summary: "Suốt cuộc đời hoạt động cách mạng, Chủ tịch Hồ Chí Minh luôn dành sự quan tâm sâu sắc và tình cảm đặc biệt cho các cựu chiến binh, thanh niên xung phong Việt Nam - những con người đã không tiếc tuổi xuân, sẵn sàng hy sinh vì độc lập, tự do của dân tộc. Hướng về ngày 6/12 – Ngày truyền thống Cựu chiến binh Việt Nam, chúng ta cùng trân trọng những ký ức, những câu chuyện và phẩm chất tốt đẹp của các thế hệ người lính.",
        audioUrl: "./audio/Tập-29_-Lời-Bác-dạy-luôn-chỉ-dẫn-hành-động-cho-tôi-Theo-dấu-chân-Người.mp3",
    },
    {
        badge: "SỐ 30",
        title: "Theo dấu chân Người",
        summary: "Từ chỉ dẫn của Chủ tịch Hồ Chí Minh về công tác cán bộ đến cuộc cách mạng tinh gọn bộ máy Nhà nước hiện nay",
        audioUrl: "./audio/so30_.mp3",
    }
];

const PODCAST_PER_PAGE = 6;
let currentPodcastPage = 1;
let currentPodcastIdx = 0;
let isPodcastPlaying = false;
let podcastCurrentSec = 0;
let podcastTimer = null;
const podcastAudio = new Audio();

podcastAudio.addEventListener('loadedmetadata', () => {
    if (!isNaN(podcastAudio.duration) && isFinite(podcastAudio.duration)) {
        const totalSec = Math.floor(podcastAudio.duration);
        const seekEl = document.getElementById('pod-seek') || document.getElementById('pod-progress');
        const durEl = document.getElementById('pod-duration') || document.getElementById('pod-time-total');
        if (seekEl) seekEl.max = totalSec;
        if (durEl) durEl.innerText = formatPodTime(totalSec);
    }
});

podcastAudio.addEventListener('timeupdate', () => {
    if (!podcastAudio.paused) {
        podcastCurrentSec = Math.floor(podcastAudio.currentTime);
        const seekEl = document.getElementById('pod-seek') || document.getElementById('pod-progress');
        const curEl = document.getElementById('pod-current-time') || document.getElementById('pod-time-current');
        if (seekEl) seekEl.value = podcastCurrentSec;
        if (curEl) curEl.innerText = formatPodTime(podcastCurrentSec);
    }
});

podcastAudio.addEventListener('ended', () => {
    changePodcastEpisode(1);
});

function renderPodcastList() {
    const listEl = document.getElementById('podcast-list-grid') || document.getElementById('podcast-episodes-grid');
    const pageInfoEl = document.getElementById('podcast-page-info');
    if (!listEl) return;

    const totalPages = Math.max(1, Math.ceil(podcastEpisodes.length / PODCAST_PER_PAGE));
    if (currentPodcastPage < 1) currentPodcastPage = 1;
    if (currentPodcastPage > totalPages) currentPodcastPage = totalPages;

    const startIdx = (currentPodcastPage - 1) * PODCAST_PER_PAGE;
    const endIdx = startIdx + PODCAST_PER_PAGE;
    const pageItems = podcastEpisodes.slice(startIdx, endIdx);

    if (pageInfoEl) {
        pageInfoEl.innerText = `Trang ${currentPodcastPage} / ${totalPages} (${podcastEpisodes.length} số)`;
    }

    listEl.innerHTML = pageItems.map((ep, idx) => {
        const realIdx = startIdx + idx;
        const isActive = realIdx === currentPodcastIdx;
        return `
            <div class="podcast-ep-item ${isActive ? 'active-ep' : ''}" onclick="selectPodcastEpisode(${realIdx}, true)">
                <div>
                    <div class="ep-item-meta">${ep.badge}</div>
                    <div class="ep-item-title">${ep.title}</div>
                </div>
                <div class="ep-play-circle">${isActive && isPodcastPlaying ? '❚❚' : '▶'}</div>
            </div>
        `;
    }).join('');

    renderPodcastPagination(totalPages);
}

function renderPodcastPagination(totalPages) {
    const paginationEl = document.getElementById('podcast-pagination');
    if (!paginationEl) return;

    let html = `
        <button type="button" class="page-btn" onclick="changePodcastPage(${currentPodcastPage - 1})" ${currentPodcastPage === 1 ? 'disabled' : ''}>
            ← Trước
        </button>
    `;

    for (let p = 1; p <= totalPages; p++) {
        html += `
            <button type="button" class="page-btn ${p === currentPodcastPage ? 'active' : ''}" onclick="changePodcastPage(${p})">
                ${p}
            </button>
        `;
    }

    html += `
        <button type="button" class="page-btn" onclick="changePodcastPage(${currentPodcastPage + 1})" ${currentPodcastPage === totalPages ? 'disabled' : ''}>
            Sau →
        </button>
    `;

    paginationEl.innerHTML = html;
}

function changePodcastPage(page) {
    const totalPages = Math.max(1, Math.ceil(podcastEpisodes.length / PODCAST_PER_PAGE));
    if (page < 1 || page > totalPages) return;
    currentPodcastPage = page;
    renderPodcastList();

    const section = document.querySelector('.podcast-list-section');
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function selectPodcastEpisode(idx, autoPlay = false) {
    currentPodcastIdx = idx;
    currentPodcastPage = Math.floor(idx / PODCAST_PER_PAGE) + 1;
    podcastCurrentSec = 0;
    clearInterval(podcastTimer);
    podcastAudio.pause();
    podcastAudio.currentTime = 0;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();

    const ep = podcastEpisodes[idx];
    const fallbackSec = Number.isFinite(ep.durationSec) && ep.durationSec > 0 ? ep.durationSec : 275;
    const fallbackText = ep.durationText || formatPodTime(fallbackSec);

    if (ep.audioUrl) {
        podcastAudio.src = encodeURI(ep.audioUrl);
    } else {
        podcastAudio.removeAttribute('src');
    }

    const badgeEl = document.getElementById('pod-ep-badge');
    const titleEl = document.getElementById('pod-ep-title') || document.getElementById('pod-current-title');
    const summaryEl = document.getElementById('pod-ep-summary') || document.getElementById('pod-current-desc');
    const durEl = document.getElementById('pod-duration') || document.getElementById('pod-time-total');
    const curEl = document.getElementById('pod-current-time') || document.getElementById('pod-time-current');
    const seekEl = document.getElementById('pod-seek') || document.getElementById('pod-progress');

    if (badgeEl) badgeEl.innerText = ep.badge;
    if (titleEl) titleEl.innerText = ep.title;
    if (summaryEl) summaryEl.innerText = ep.summary;
    if (durEl) durEl.innerText = fallbackText;
    if (curEl) curEl.innerText = "00:00";
    if (seekEl) {
        seekEl.max = fallbackSec;
        seekEl.value = 0;
    }

    isPodcastPlaying = false;
    const playBtn = document.getElementById('pod-play-btn');
    const disc = document.getElementById('podcast-disc');
    if (playBtn) playBtn.innerText = "▶ Nghe Podcast";
    if (disc) disc.classList.remove('playing');

    renderPodcastList();
    if (autoPlay) togglePodcastPlay();
}

function playFallbackTTS(ep) {
    const seekEl = document.getElementById('pod-seek') || document.getElementById('pod-progress');
    const curEl = document.getElementById('pod-current-time') || document.getElementById('pod-time-current');
    const maxSec = Number.isFinite(ep.durationSec) && ep.durationSec > 0
        ? ep.durationSec
        : (seekEl && Number(seekEl.max) > 0 ? Number(seekEl.max) : 275);

    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const textToRead = ep.transcript || ep.summary || ep.title;
        const utterance = new SpeechSynthesisUtterance(textToRead);
        utterance.lang = 'vi-VN';
        utterance.rate = 0.96;
        window.speechSynthesis.speak(utterance);
    }

    clearInterval(podcastTimer);
    podcastTimer = setInterval(() => {
        podcastCurrentSec++;
        if (podcastCurrentSec >= maxSec) {
            clearInterval(podcastTimer);
            changePodcastEpisode(1);
            return;
        }
        if (seekEl) seekEl.value = podcastCurrentSec;
        if (curEl) curEl.innerText = formatPodTime(podcastCurrentSec);
    }, 1000);
}

function togglePodcastPlay() {
    const ep = podcastEpisodes[currentPodcastIdx];
    const playBtn = document.getElementById('pod-play-btn');
    const disc = document.getElementById('podcast-disc');

    if (!isPodcastPlaying) {
        isPodcastPlaying = true;
        if (playBtn) playBtn.innerText = "⏸ Tạm dừng";
        if (disc) disc.classList.add('playing');

        if (ep.audioUrl) {
            podcastAudio.play().catch(() => {
                playFallbackTTS(ep);
            });
        } else {
            playFallbackTTS(ep);
        }
    } else {
        isPodcastPlaying = false;
        if (playBtn) playBtn.innerText = "▶ Tiếp tục phát";
        if (disc) disc.classList.remove('playing');
        clearInterval(podcastTimer);
        podcastAudio.pause();
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }
    renderPodcastList();
}

function seekPodcast(val) {
    podcastCurrentSec = parseInt(val, 10);
    if (!isNaN(podcastAudio.duration) && isFinite(podcastAudio.duration)) {
        podcastAudio.currentTime = podcastCurrentSec;
    }
    const curEl = document.getElementById('pod-current-time') || document.getElementById('pod-time-current');
    if (curEl) curEl.innerText = formatPodTime(podcastCurrentSec);
}

function changePodcastEpisode(step) {
    let next = currentPodcastIdx + step;
    if (next < 0) next = podcastEpisodes.length - 1;
    if (next >= podcastEpisodes.length) next = 0;
    selectPodcastEpisode(next, isPodcastPlaying);
}

function prevPodcast() {
    changePodcastEpisode(-1);
}

function nextPodcast() {
    changePodcastEpisode(1);
}

function formatPodTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

// ========================================================
// 6. LIGHTBOX ẢNH & GIỌNG ĐỌC THUYẾT MINH
// ========================================================
function openLightbox() {
    const slide = topic01GallerySlides[currentGallerySlide];
    openCustomLightbox(slide.src, slide.caption);
}

function openCustomLightbox(src, caption) {
    const lightbox = document.getElementById('image-lightbox');
    if (!lightbox) return;
    document.getElementById('lightbox-img').src = src;
    document.getElementById('lightbox-caption').innerText = caption;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeLightboxModal() {
    const lightbox = document.getElementById('image-lightbox');
    if (lightbox) {
        lightbox.classList.remove('open');
    }
    document.body.style.overflow = '';
}

function closeLightbox(e) {
    if (e.target.id === 'image-lightbox') {
        closeLightboxModal();
    }
}

function bindSwipeGesture(container, onSwipeLeft, onSwipeRight) {
    if (!container) return;
    let startX = 0;
    let startY = 0;
    let tracking = false;

    container.addEventListener('touchstart', (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        tracking = true;
    }, { passive: true });

    container.addEventListener('touchend', (e) => {
        if (!tracking || !e.changedTouches || e.changedTouches.length !== 1) return;
        tracking = false;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            if (dx < 0) onSwipeLeft();
            else onSwipeRight();
        }
    }, { passive: true });
}

function startSpeech() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const text = document.getElementById('narration-content').innerText;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'vi-VN';
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
    } else {
        alert('Trình duyệt của bạn chưa hỗ trợ đọc giọng nói.');
    }
}

function stopSpeech() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
}

// ========================================================
// 7. KHỞI TẠO HIỆU ỨNG BAN ĐẦU KHI TẢI TRANG
// ========================================================
window.addEventListener('DOMContentLoaded', () => {
    selectMilestone(0);
    renderTopic01Articles();
    selectKidsSlide(0, false);
    selectSouthSlide(0, false);
    updateBookFilterCounts();
    renderEbooks();
    selectPodcastEpisode(0, false);

    // Hỗ trợ đóng menu mobile khi chạm ra ngoài, nhấn Escape hoặc mở rộng màn hình
    document.addEventListener('click', (e) => {
        const header = document.querySelector('#inner-app header');
        const nav = document.getElementById('main-nav');
        if (nav && nav.classList.contains('mobile-open') && header && !header.contains(e.target)) {
            closeMobileNav();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileNav();
            closeLightboxModal();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) {
            closeMobileNav();
        }
    }, { passive: true });

    const lightboxCloseBtn = document.querySelector('#image-lightbox .btn-red');
    if (lightboxCloseBtn) {
        lightboxCloseBtn.addEventListener('click', closeLightboxModal);
    }

    // Vuốt ngang trên màn hình cảm ứng cho các khung trình chiếu ảnh
    bindSwipeGesture(document.querySelector('.carousel-stage'), () => moveGallerySlide(1), () => moveGallerySlide(-1));
    bindSwipeGesture(document.querySelector('.kids-stage-viewport'), () => moveKidsSlide(1), () => moveKidsSlide(-1));
    bindSwipeGesture(document.querySelector('.south-art-matting'), () => moveSouthSlide(1), () => moveSouthSlide(-1));

    if (typeof gsap !== 'undefined') {
        gsap.fromTo('.hero-content > *', 
            { opacity: 0, y: 25 }, 
            { opacity: 1, y: 0, duration: 0.75, stagger: 0.12, ease: 'power3.out' }
        );
        gsap.fromTo('.hero-visual', 
            { opacity: 0, scale: 0.95 }, 
            { opacity: 1, scale: 1, duration: 0.85, delay: 0.2, ease: 'power3.out' }
        );
    }
});

// ========================================================
// 8. CHỦ ĐỀ 01 — BÀI VIẾT HỒ CHÍ MINH (1 HÀNG 3 BÀI)
// ========================================================
const topic01Articles = [
    {
        id: 1,
        coverImg: "./img/tulieu1.jpg",
        articleUrl: "https://tulieuhochiminh.vnulib.edu.vn/flowpaper/simple_document.php?subfolder=14/52/17/&doc=145217252857188378532683061162621896308&bitsid=a7e39533-6524-4aa8-bfc9-a5ddc3eea53b&uid=",
        title: "Từ bến Nhà Rồng - hành trình của tàu Amiral Latouche-Tresville năm 1911",
        author: "Nguyễn Đại Hùng Lộc",
        org: "Hội Khoa học Lịch sử Việt Nam",
        journal: "Tạp chí Xưa & Nay. Số 588/2026"
    },
    {
        id: 2,
        coverImg: "./img/tulieu2.jpg",
        articleUrl: "https://tulieuhochiminh.vnulib.edu.vn/flowpaper/simple_document.php?subfolder=10/09/29/&doc=100929645695510227102778971063394592113&bitsid=482db705-3bbb-4b0a-be6a-05e924cd3070&uid=",
        title: "Từ bến cảng Nhà Rồng đến đại hội Tours quá trình chuyển hướng lập trường tư tưởng yêu nước của Hồ Chí Minh",
        author: "ThS. Võ Hoàng Anh",
        org: "Viện Lịch sử Đảng - Học viện Chính trị Quốc gia Hồ Chí Minh",
        journal: "Tạp chí Lịch sử Đảng. Số 425/2026"
    },
    {
        id: 3,
        coverImg: "./img/1920-2.jpg",
        articleUrl: "https://tulieuhochiminh.vnulib.edu.vn/flowpaper/simple_document.php?subfolder=14/63/54/&doc=146354583559242533944472273811372204734&bitsid=89162693-a549-441d-bb09-1bb2d6261f49&uid=",
        title: "Hoạt động tư tưởng của Nguyễn Ái Quốc giai đoạn từ năm 1911 đến năm 1930 : ý nghĩa lịch sử và giá trị thời đại",
        author: "TS. Lê Đức Hoàng",
        org: "Học viện Báo chí và Tuyên truyền. Học viện Chính trị Quốc gia Hồ Chí Minh",
        journal: "Tạp chí Lý luận chính trị và Truyền thông. Số 11/2023"
    },
    {
        id: 4,
        coverImg: "./img/tulieu3.jpg",
        articleUrl: "https://tulieuhochiminh.vnulib.edu.vn/flowpaper/simple_document.php?subfolder=79/93/82/&doc=7993820174690971544464376422348028267&bitsid=4cbef30a-fe97-4c42-a284-467a57926727&uid=",
        title: "Những mốc quan trọng trong cuộc hành trình tìm đường cứu nước của Hồ Chí Minh",
        author: "PGS.TS Nghiêm Đình Vỳ",
        org: "Ban Tuyên giáo Trung ương",
        journal: "Tạp chí Tuyên giáo. Số 5/2011"
    },
    {
        id: 5,
        coverImg: "./img/tulieu4.jpg",
        articleUrl: "https://tulieuhochiminh.vnulib.edu.vn/flowpaper/simple_document.php?subfolder=74/17/70/&doc=74177086961279663215304455478417654696&bitsid=13e9c366-9b05-4920-9625-c35dd8d419ee&uid=",
        title: "Cuộc ra đi năm 1911 - mở đầu cho sự nghiệp cứu nước, cứu dân của Nguyễn Tất Thành - Nguyễn Ái Quốc",
        author: "TS. Nguyễn Thế Kỷ",
        org: "Ban Tuyên giáo Trung ương",
        journal: "Tạp chí Tuyên giáo. Số 6/2011"
    }
];

function getArticleTargetUrl(art) {
    if (art.articleUrl && art.articleUrl.trim() !== "") {
        return art.articleUrl.trim();
    }
    return `baiviet.html?id=${art.id}`;
}

function renderArticleCover(art) {
    const fallbackSvg = `
        <svg viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="8" y1="13" x2="16" y2="13"></line>
            <line x1="8" y1="17" x2="14" y2="17"></line>
        </svg>
    `;
    if (!art.coverImg || art.coverImg.trim() === "") {
        return fallbackSvg;
    }
    return `
        <img
            src="${art.coverImg.trim()}"
            alt="${art.title}"
            loading="lazy"
            onerror="this.outerHTML = \`${fallbackSvg.replace(/"/g, '&quot;')}\`"
        >
    `;
}

function renderTopic01Articles() {
    const grid = document.getElementById('article-cards-grid');
    if (!grid) return;

    let currentPage = 0;
    const prevBtn = document.getElementById('articlePrevBtn');
    const nextBtn = document.getElementById('articleNextBtn');
    const thumb = document.getElementById('articleScrollbarThumb');

    const getPerPage = () => {
        if (window.innerWidth <= 640) return 1;
        if (window.innerWidth <= 960) return 2;
        return 3;
    };

    const drawPage = () => {
        const perPage = getPerPage();
        const totalPages = Math.max(1, Math.ceil(topic01Articles.length / perPage));
        if (currentPage >= totalPages) currentPage = 0;

        const start = currentPage * perPage;
        const visibleItems = topic01Articles.slice(start, start + perPage);

        grid.innerHTML = visibleItems.map(art => {
            const targetUrl = getArticleTargetUrl(art);
            return `
                <article class="doc-article-card" onclick="window.open('${targetUrl}', '_blank', 'noopener,noreferrer')">
                    <div class="doc-card-cover">
                        ${renderArticleCover(art)}
                    </div>
                    <div class="doc-card-body">
                        <h5 class="doc-card-title">${art.title}</h5>
                        <div class="doc-card-author">${art.author}</div>
                        <div class="doc-card-org">${art.org}</div>
                        <div class="doc-card-journal">${art.journal}</div>
                        <a class="doc-card-action" href="${targetUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">Đọc bài viết →</a>
                    </div>
                </article>
            `;
        }).join('');

        if (thumb) {
            const thumbWidthPct = Math.max(25, Math.min(100, 100 / totalPages));
            const maxMovePct = 100 - thumbWidthPct;
            const offsetPct = totalPages > 1 ? (currentPage / (totalPages - 1)) * maxMovePct : 0;
            thumb.style.width = `${thumbWidthPct}%`;
            thumb.style.transform = `translateX(${(offsetPct / thumbWidthPct) * 100}%)`;
        }
    };

    if (prevBtn) {
        prevBtn.onclick = () => {
            const totalPages = Math.max(1, Math.ceil(topic01Articles.length / getPerPage()));
            currentPage = (currentPage - 1 + totalPages) % totalPages;
            drawPage();
        };
    }

    if (nextBtn) {
        nextBtn.onclick = () => {
            const totalPages = Math.max(1, Math.ceil(topic01Articles.length / getPerPage()));
            currentPage = (currentPage + 1) % totalPages;
            drawPage();
        };
    }

    let lastPerPage = getPerPage();
    window.addEventListener('resize', () => {
        const nextPerPage = getPerPage();
        if (nextPerPage !== lastPerPage) {
            lastPerPage = nextPerPage;
            drawPage();
        }
    }, { passive: true });
    drawPage();
}
// ========================================================
// 9. TRÌNH PHÁT NHẠC NỀN NỔI (2 BÀI HÁT)
// ========================================================
const BG_MUSIC_PLAYLIST = [
    {
        title: "Học Bác Từ Những Điều Giản ĐơnBài ca Hồ Chí Minh",
        artist: "Sáng tác:  Lê Anh Tú",
        src: "./audio/bai1.mp3" // Đổi thành đường dẫn file nhạc 1 của bạn
    },
    {
        title: "LỜI BÁC TRONG TIM TA",
        artist: "Sáng tác: Lê Anh Tú",
        src: "./audio/bai2.mp3" // Đổi thành đường dẫn file nhạc 2 của bạn
    }
];

let currentBgTrackIndex = 0;

function initBgMusicPlayer() {
    const audio = document.getElementById('bg-music-audio');
    const disc = document.getElementById('bg-music-disc');
    if (!audio) return;

    loadBgTrack(0, false);

    // Tự động chuyển sang bài tiếp theo khi hết bài
    audio.addEventListener('ended', () => {
        const nextIndex = (currentBgTrackIndex + 1) % BG_MUSIC_PLAYLIST.length;
        loadBgTrack(nextIndex, true);
    });

    // Bấm vào đĩa nhạc khi đang thu gọn sẽ mở rộng lại
    if (disc) {
        disc.addEventListener('click', () => {
            const widget = document.getElementById('bg-music-widget');
            if (widget && widget.classList.contains('minimized')) {
                toggleMusicMinimize();
            }
        });
    }

    // Tự động tắt nhạc nền nếu người dùng bấm phát Podcast hoặc thẻ <audio> khác
    document.addEventListener('play', (e) => {
        if (e.target && e.target.tagName === 'AUDIO' && e.target.id !== 'bg-music-audio') {
            pauseBgMusic();
        }
    }, true);
}

function loadBgTrack(index, autoPlay) {
    const audio = document.getElementById('bg-music-audio');
    const titleEl = document.getElementById('bg-music-title');
    const artistEl = document.getElementById('bg-music-artist');
    if (!audio || !BG_MUSIC_PLAYLIST[index]) return;

    currentBgTrackIndex = index;
    const track = BG_MUSIC_PLAYLIST[index];

    audio.src = encodeURI(track.src);
    if (titleEl) titleEl.textContent = track.title;
    if (artistEl) artistEl.textContent = track.artist;

    document.querySelectorAll('.track-pill').forEach((btn, idx) => {
        btn.classList.toggle('active', idx === index);
    });

    if (autoPlay) {
        playBgMusic();
    } else {
        updateBgMusicUI(false);
    }
}

function selectBgTrack(index) {
    loadBgTrack(index, true);
}

function playBgMusic() {
    const audio = document.getElementById('bg-music-audio');
    if (!audio) return;
    audio.play().then(() => {
        updateBgMusicUI(true);
    }).catch(() => {
        updateBgMusicUI(false);
    });
}

function pauseBgMusic() {
    const audio = document.getElementById('bg-music-audio');
    if (!audio) return;
    audio.pause();
    updateBgMusicUI(false);
}

function toggleBgMusic() {
    const audio = document.getElementById('bg-music-audio');
    if (!audio) return;
    if (audio.paused) {
        playBgMusic();
    } else {
        pauseBgMusic();
    }
}

function updateBgMusicUI(isPlaying) {
    const playBtn = document.getElementById('bg-music-play-btn');
    const disc = document.getElementById('bg-music-disc');
    if (playBtn) playBtn.textContent = isPlaying ? '⏸' : '▶';
    if (disc) disc.classList.toggle('playing', isPlaying);
}

function toggleMusicMinimize() {
    const widget = document.getElementById('bg-music-widget');
    const minBtn = document.getElementById('music-min-btn');
    if (!widget || !minBtn) return;

    const isMinimized = widget.classList.toggle('minimized');
    minBtn.textContent = isMinimized ? '+' : '−';
}
