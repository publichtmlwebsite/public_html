document.addEventListener('DOMContentLoaded', function () {

    const header = document.querySelector('header');
    const navLinks = document.querySelectorAll('.nav-link, .footer-join-link');

    // Check for query params to toggle form on load (e.g. from external pages)
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('form') === 'join' || window.location.hash === '#join') {
        // Use timeout to ensure elements are ready and toggleForm is available
        setTimeout(() => {
            if (typeof toggleForm === 'function') {
                toggleForm('join');
                // Scroll to contact section if hash is present
                if (window.location.hash === '#join' || window.location.hash === '#contact') {
                    const contactSection = document.getElementById('join') || document.getElementById('contact');
                    if (contactSection) {
                        const headerOffset = header ? header.offsetHeight : 0;
                        const elementPosition = contactSection.getBoundingClientRect().top + window.pageYOffset;
                        const offsetPosition = elementPosition - headerOffset;
                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            }
        }, 500);
    }

    // ========== Form Toggling Logic ==========
    window.toggleForm = function (type) {
        console.log("toggleForm called with type:", type);
        // Find forms
        const joinForm = document.getElementById('joinForm') || document.getElementById('joinFormMobile');
        const contactForm = document.getElementById('contactForm');

        if (type === 'join') {
            // If on the contact page, redirect to index.html#join
            if (window.location.pathname.includes('contact.html')) {
                window.location.href = 'index.html#join';
                return;
            }
            // If on index.html, we don't have a specific toggle, but we can ensure the section is visible
            // or highlight the form if needed.
        } else if (type === 'contact') {
            // If on index.html, redirect to contact.html
            if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
                window.location.href = 'contact.html';
                return;
            }
        }
    };

    // ==========================================
    // GLOBAL WISH STORIES LOGIC (Top Level)
    // ==========================================
    // ==========================================
    // GLOBAL WISH STORIES LOGIC (Top Level)
    // ==========================================
    // Initialize with defaults to ensure it's never empty
    window.wishStories = [
        {
            id: 1,
            title: "15 Years<br>One Mission: Save Lives",
            desc: "For over 15 years, we have organized blood donation drives to support our local hospitals and save lives. Join us in our mission to make a difference.",
            fullText: "For over 15 years, we have organized blood donation drives to support our local hospitals and save lives. Join us in our mission to make a difference.",
            image: "images/bdonation.webp",
            video: "videos/donation.webm",
            poster: "images/bdonation.webp"
        },
        {
            id: 2,
            title: "One Kindness<br>A Month",
            desc: "We believe in consistency. Our 'One Kindness A Month' initiative encourages our team and community to perform at least one charitable act every month.",
            fullText: "We believe in consistency. Our 'One Kindness A Month' initiative encourages our team and community to perform at least one charitable act every month.",
            image: "images/mdonation.webp",
            video: "videos/mdonation.webm",
            poster: "images/mdonation.webp"
        },
        {
            id: 3,
            title: "A New Year,<br>A Gift of Love",
            desc: "As we welcome the New Year, we share love and essential supplies with underprivileged families, ensuring everyone can celebrate with joy and dignity.",
            fullText: "As we welcome the New Year, we share love and essential supplies with underprivileged families, ensuring everyone can celebrate with joy and dignity.",
            image: "images/ydonation.webp",
            video: "videos/ydonation.webm",
            poster: "images/ydonation.webp"
        }
    ];
    window.wishSliderActiveIndex = 0;

    window.handleKnowMoreClick = function () {
        console.log("handleKnowMoreClick TRIGGERED. Index:", window.wishSliderActiveIndex);
        try {
            const index = window.wishSliderActiveIndex;
            const story = window.wishStories[index];
            const storyPopup = document.getElementById("storyPopup");
            const storyVideo = document.getElementById("storyVideo");
            const popupTitle = document.getElementById("popupTitle");
            const storyTextContent = document.getElementById("storyText");

            if (storyPopup && story) {
                console.log("Opening story index:", index, story);
                storyVideo.src = story.video;
                storyVideo.poster = story.poster;
                popupTitle.innerHTML = story.title;
                storyTextContent.innerHTML = story.fullText;

                // Force Styles Directly to ensure visibility
                storyPopup.classList.remove('hidden');
                storyPopup.classList.add('flex');
                storyPopup.style.display = 'flex';
                storyPopup.style.zIndex = '100000'; // Super high Z-index

                storyVideo.play().catch(err => console.log('Video play error:', err));

                // Stop Slider Auto-Play when popup is open
                if (window.wishSliderInterval) {
                    clearInterval(window.wishSliderInterval);
                    window.wishSliderInterval = null;
                }

            } else {
                console.error("Popup elements or story not found. Index:", index);
            }
        } catch (err) {
            console.error("Popup Error:", err);
        }
    };

    window.closeWishStory = function () {
        console.log("Global closeWishStory triggered.");
        const storyPopup = document.getElementById("storyPopup");
        const storyVideo = document.getElementById("storyVideo");

        if (storyPopup) {
            storyPopup.classList.add('hidden');
            storyPopup.classList.remove('flex');
            storyPopup.style.display = 'none'; // Force hide
        }

        if (storyVideo) {
            console.log("Stopping video playback.");
            try {
                storyVideo.pause();
                storyVideo.currentTime = 0;
                storyVideo.src = "";     // clear source
                storyVideo.removeAttribute("src"); // clear attribute
                storyVideo.load();       // force unload
            } catch (e) {
                console.error("Error stopping video:", e);
            }
        }

        // Resume Slider Auto-Play
        if (window.startAutoPlay) {
            window.startAutoPlay();
        }
    };

    // Remove old openWishStory if exists (handled by handleKnowMoreClick now)
    window.openWishStory = window.handleKnowMoreClick;

    // Debug: Check if elements are found
    console.log("Header found:", !!header);
    console.log("Nav links found:", navLinks.length);

    // Add click event for navigation links to ensure smooth scroll and active state
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href) return;

            // Handle local hash links (even if they include the filename)
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            const isLocalHash = href.startsWith('#') ||
                href.startsWith(currentPage + '#') ||
                (currentPage === 'index.html' && href.startsWith('./#'));

            if (!isLocalHash) {
                return; // Let default navigation happen
            }

            e.preventDefault();
            const targetId = href.includes('#') ? '#' + href.split('#')[1] : href;
            console.log("Nav link clicked:", targetId);
            const formState = this.getAttribute('data-form-state'); // Join or Contact

            if (targetId === '#top') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                // We still want to close the menu if scrolling to top
            } else {
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    const headerOffset = header ? header.offsetHeight : 0;
                    const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                    const offsetPosition = elementPosition - headerOffset;

                    console.log("Scrolling to:", offsetPosition);

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });

                    // If it's a form toggle link, trigger the switch
                    if (formState && typeof toggleForm === 'function') {
                        toggleForm(formState);
                    }

                    navLinks.forEach(nav => nav.classList.remove('active'));
                    this.classList.add('active');
                } else {
                    console.warn("Target element not found:", targetId);
                }
            }

            // ALWAYS attempt to close mobile menu if open
            const navMenu = document.querySelector("nav");
            const hamburger = document.querySelector(".hamburger");
            const body = document.body;

            if (navMenu && navMenu.classList.contains("show")) {
                navMenu.classList.remove("show");
                if (hamburger) hamburger.classList.remove("active");
                if (body) body.classList.remove("no-scroll");
                console.log("Mobile menu auto-closed");
            }
        });
    });



    const currentLangText = document.getElementById("current-lang-text");

    // Default language
    let currentLang = localStorage.getItem("lang") || "en";

    // ==========================================
    // GLOBAL LANGUAGE FUNCTIONS (Robust)
    // ==========================================
    window.toggleLanguageMenu = function (e) {
        if (e) {
            e.stopPropagation();
            e.preventDefault();
        }
        const dropdown = document.getElementById('languageDropdown');
        if (dropdown) {
            dropdown.classList.toggle('hidden');
            console.log("Language menu toggled. Hidden:", dropdown.classList.contains('hidden'));
        } else {
            console.error("Language dropdown element not found!");
        }
    };

    window.switchLanguage = function (lang, e) {
        if (e) {
            e.stopPropagation();
        }
        console.log("Switching language to:", lang);

        currentLang = lang;
        localStorage.setItem('lang', currentLang);

        // Hide dropdown
        const dropdown = document.getElementById('languageDropdown');
        if (dropdown) dropdown.classList.add('hidden');

        // Update text
        const currentLangText = document.getElementById("current-lang-text");
        if (currentLangText) {
            currentLangText.textContent = lang === 'en' ? 'ENG' : '中文';
        }

        // Trigger translation load
        if (typeof loadLanguage === 'function') {
            loadLanguage(currentLang);
        } else {
            console.error("loadLanguage function is missing!");
        }
    };

    window.toggleHamburgerMenu = function (e) {
        if (e) {
            e.stopPropagation();
            e.preventDefault();
        }
        const nav = document.querySelector('nav');
        const hamburger = document.querySelector('.hamburger');
        const body = document.body;

        if (nav && hamburger) {
            // Toggle classes for animation and visibility
            nav.classList.toggle('show');
            hamburger.classList.toggle('active');
            body.classList.toggle('no-scroll');

            console.log("Toggled Mobile Menu. Show:", nav.classList.contains('show'));
        } else {
            console.error("Nav or Hamburger element not found!");
        }
    };

    // Close language menu when clicking outside
    document.addEventListener('click', function (e) {
        const dropdown = document.getElementById('languageDropdown');
        const btn = document.querySelector('.mobile-middle button'); // Only for approximate check

        // If dropdown is open and we clicked outside
        if (dropdown && !dropdown.classList.contains('hidden')) {
            // Basic check: if target is not inside the dropdown
            if (!dropdown.contains(e.target)) {
                dropdown.classList.add('hidden');
            }
        }
    });

    // Load and apply language file
    const translations = {
        "en": {
            "page_title": "Wish Group",
            "nav_home": "Home",
            "nav_about": "About Us",
            "nav_culture": "Company",
            "nav_charity": "Charity",
            "nav_services": "Our Services",
            "nav_moments": "Culture",
            "nav_testimonials": "Testimonials",
            "nav_contact": "Contact Us",
            "nav_wish_for_good": "Wish for Good",
            "nav_careers": "Careers",
            "nav_join_us": "Join Us",
            "nav_find_us": "Find Us",
            "nav_privacy": "Privacy Policy",
            "privacy": {
                "title": "Privacy Policy & Terms",
                "intro_title": "1. Introduction",
                "intro_text": "Wish Group Resources (\"the Company\", \"we\", \"us\", or \"our\") values the privacy of our clients. This Privacy Policy outlines how we collect, process, use, and disclose your personal data in accordance with the Personal Data Protection Act 2010 (PDPA) of Malaysia. By engaging with our services, you consent to the practices described in this policy.",
                "collect_title": "2. Nature of Personal Data",
                "collect_text": "To provide our one-stop financial solutions, we may collect a comprehensive range of information, including but not limited to:",
                "collect_list_1": "<strong>Identification:</strong> Full name, NRIC/Passport number, gender, and nationality.",
                "collect_list_2": "<strong>Contact Details:</strong> Residential and mailing addresses, phone numbers, and email addresses.",
                "collect_list_3": "<strong>Financial Information:</strong> Income statements, employment history, bank account details, and credit history.",
                "collect_list_4": "<strong>Special Categories:</strong> Medical history (for insurance), family tree details (for Will writing), and asset inventory.",
                "purpose_title": "3. Purpose of Collection",
                "purpose_text": "Your data is processed for the following purposes:",
                "purpose_list_1": "<strong>Financial Assessment:</strong> To evaluate your financial health and provide tailored risk management advice.",
                "purpose_list_2": "<strong>Policy & Contract Administration:</strong> To facilitate applications for insurance, investment products, and legal documentation.",
                "purpose_list_3": "<strong>Legal Compliance:</strong> To verify your identity and prevent fraudulent activities or money laundering.",
                "purpose_list_4": "<strong>Estate Planning:</strong> To draft and manage Wills, Trusts, and inheritance-related documents.",
                "disclosure_title": "4. Disclosure to Third Parties",
                "disclosure_text": "In the course of providing our services, we may disclose your information to:",
                "disclosure_list_1": "<strong>Insurance Partners:</strong> Authorized insurance providers (e.g., Great Eastern) for underwriting purposes.",
                "disclosure_list_2": "<strong>Legal & Trust Entities:</strong> Law firms and trust companies involved in your estate planning.",
                "disclosure_list_3": "<strong>Regulatory Bodies:</strong> Bank Negara Malaysia, Inland Revenue Board (LHDN), or other government agencies as required by law.",
                "disclosure_list_4": "<strong>Service Providers:</strong> IT support, auditors, and professional advisors.",
                "security_title": "5. Data Security & Retention",
                "security_text": "We implement advanced administrative and technical security measures (such as encryption and restricted access) to safeguard your personal data. Your information will be retained only for as long as necessary to fulfill the purposes outlined above or to comply with statutory requirements (typically 7 years for financial records).",
                "rights_title": "6. Your Rights",
                "rights_text": "As a data subject under the PDPA, you have the right to request access to the personal data we hold about you, request correction of inaccurate or outdated information, or withdraw consent for marketing communications or data processing.",
                "contact_title": "7. Contact Us",
                "contact_text": "If you have any questions regarding this Privacy Policy or wish to exercise your rights, please contact our Data Protection Officer:",
                "contact_email": "Email: info@wishgroup.com",
                "contact_address": "Office Address: 32A-1, Jalan Nautika B U20/B, Pusat Komersial TSB, 47000 Shah Alam, Selangor"
            },
            "hero": {
                "title": "Your One-Stop Financial Partner",
                "subtitle": "All-in-one solution for growth and protection under one roof",
                "getStarted": "Contact Us Today",
                "how_it_works": "About Us"
            },
            "about": {
                "title": "About Us",
                "intro_text": "Established in 2013, Wish Group Resources is Malaysia's leading one-stop financial hub. We provide expert banking, tax, investment, and estate planning services to help thousands of clients grow and secure their wealth for future generations.",
                "mission_title": "Our Mission",
                "mission_text": "To provide peace of mind through comprehensive, personalized financial and insurance planning, build long-term trust with clients, and uphold the highest levels of professionalism and ethical standards.",
                "vision_title": "Our Vision",
                "vision_text": "To be a leading young financial services agency in Malaysia — the preferred partner for both clients and business leaders. We train leaders, not staff.",
                "values_title": "Our Core Values",
                "values_text_paragraph": "We're a young financial agency in Malaysia, focused on being the top choice for clients and future leaders.",
                "value1": "Gratefulness",
                "value2": "Team Spirit",
                "value3": "Excellence",
                "value4": "Foresight",
                "value5": "Dedication"
            },
            "events": {
                "title": "Life at Wish Group",
                "tab_celebration": "Celebration",
                "tab_team": "Team Building",
                "tab_training": "Training",
                "celebration_desc1": "Wish Annual Dinner",
                "team_desc1": "ðŸ“ Pickleball",
                "team_desc2": "Outdoor team bonding activities.",
                "training_desc1": "ðŸ’¡ Learn, Laugh & Level Up",
                "tab_charity": "Charity",
                "charity_desc1": "Charity Event"
            },
            "testimonials": {
                "title": "Why Client Trust Us",
                "subtitle": "Honest advice, professional guidance",
                "client1_name": "Bobby Zhang",
                "client1_role": "Office Worker",
                "client1_text": "\"Everything was clear and professional - I trust them with my family's protection.\"",
                "client2_name": "Emily Wong",
                "client2_role": "Homemaker",
                "client2_text": "\"They explained everything so clearly. Now I understand and even recommend them to friends.\"",
                "client3_name": "Jason Hiew",
                "client3_role": "Office Worker",
                "client3_text": "\"I wasn't interested at first, but later i found them truly trustworthy.\""
            },
            "stories": {
                "title": "Wish for Good",
                "story1_title": "15 Years<br>One Mission: Save Lives",
                "know_more": "Know More",
                "story2_title": "One Kindness A Month",
                "story3_title": "A New Year,<br>A Gift of Love",
                "story1": {
                    "text": "For over 15 years, we have organized blood donation drives to support our local hospitals and save lives. Join us in our mission to make a difference."
                },
                "story2": {
                    "text": "We believe in consistency. Our 'One Kindness A Month' initiative encourages our team and community to perform at least one charitable act every month."
                },
                "story3": {
                    "text": "As we welcome the New Year, we share love and essential supplies with underprivileged families, ensuring everyone can celebrate with joy and dignity."
                }
            },
            "story_popup": {
                "video_unsupported": "Your browser does not support the video tag.",
                "speed_label": "Speed:"
            },
            "services": {
                "title": "Our Services",
                "trusted_partner": "(Trusted Partner)",
                "banking": {
                    "title": "Banking & Finance",
                    "item1": "Loan consultation",
                    "item2": "Mortgage planning",
                    "item3": "Debt restructuring"
                },
                "risk": {
                    "title": "Risk Management",
                    "item1": "Insurance analysis",
                    "item2": "Protection planning",
                    "item3": "Critical Illness"
                },
                "legal": {
                    "title": "Legal Advisory",
                    "item1": "Legal Documentation",
                    "item2": "Contract review",
                    "item3": "Will writing"
                },
                "tax": {
                    "title": "Tax Planning",
                    "item1": "Personal Tax",
                    "item2": "Business Tax",
                    "item3": "Tax optimization"
                },
                "investment": {
                    "title": "Investment",
                    "item1": "Portfolio design",
                    "item2": "Unit Trusts",
                    "item3": "Retirement planning"
                },
                "estate": {
                    "title": "Estate Planning",
                    "item1": "Will Planning",
                    "item2": "Asset distribution",
                    "item3": "Inheritance protection"
                }
            },
            "contact": {
                "title_page": "Contact Us",
                "subtitle_page": "We'd love to hear from you.",
                "title": "Contact Us",
                "description": "Leave us your details and we'll be in touch!",
                "form_title": "Get In Touch",
                "category_label": "Interested Category",
                "category_option_default": "Select an option *",
                "category_option1": "Banking Solutions",
                "category_option2": "Risk Management",
                "category_option3": "Legal Advisory",
                "category_option4": "Tax Planning",
                "category_option5": "Investment Planning",
                "category_option6": "Estate Planning",
                "category_option_other": "Other",
                "other_category_placeholder": "Please specify"
            },
            "form": {
                "name_placeholder": "Your Name *",
                "email_placeholder": "Your Email *",
                "phone_placeholder": "Phone Number *",
                "message_placeholder_contact": "Optional Message",
                "submit_btn": "Submit"
            },
            "join": {
                "story6": {
                    "text": "Story 6 text..."
                },
                "title_page": "Join Our Company",
                "subtitle_page": "We're looking for like-minded partners. We're not just hiring employees; we're looking for future industry leaders.",
                "culture_headline": "At Wish Group, we don't just hire employees; we seek future industry leaders.",
                "culture_p1": "We provide not just a job, but a platform where you can realize your potential and build professional dignity. Here, we advocate for youth, vitality, and innovation, and are committed to bringing stability to every family through professional financial planning.",
                "culture_p2": "If you are passionate about the financial industry and eager to grow in a transparent and fair environment, we look forward to having you join us.",
                "why_title": "Why Choose Wish Group?",
                "pillar1_title": "Cross-domain Learning",
                "pillar1_desc": "Exposure to banking, taxation, law, and insurance financial solutions to cultivate composite talents.",
                "pillar2_title": "Mentorship Culture",
                "pillar2_desc": "Comprehensive Mentorship system to guide new joiners.",
                "pillar3_title": "Social Impact",
                "pillar3_desc": "Participate in 'Wish for Good' charity projects, giving back to society.",
                "growth_title": "Growth Expectations",
                "growth_stage1_title": "Stage 1: Introduction (Intern/Junior)",
                "growth_stage1_desc": "Mentorship led, learning financial foundations and compliance.",
                "growth_stage2_title": "Stage 2: Independent Consultant (Senior)",
                "growth_stage2_desc": "Mastering asset allocation, beginning to independently face high-end clients.",
                "growth_stage3_title": "Stage 3: Team Leader",
                "growth_stage3_desc": "Participating in company decisions, leading your own team.",
                "growth_stage4_title": "Final Stage: Partner",
                "growth_stage4_desc": "Co-managing the brand, achieving career peak.",
                "growth_stage1_desc_mobile": "Kickstart your financial career with professional mentorship. Focus on mastering essential products, building client trust, and establishing a solid professional foundation.",
                "growth_stage2_desc_mobile": "Achieve professional independence by managing diverse high-net-worth portfolios. Deliver expert financial solutions and build your personal brand in the industry.",
                "growth_stage3_desc_mobile": "Empower others to succeed by leading a high-performance team. Focus on talent recruitment, management, and enjoying rewarding overriding commissions as your team grows.",
                "growth_stage4_desc_mobile": "Reach the pinnacle of your career as a strategic business partner. Participate in corporate profit-sharing, equity ownership, and shape the future vision of Wish Group.",
                "title": "Join Us",
                "description": "Let us see your potential. Please submit your resume or portfolio as an attachment.",
                "form_title": "Send Us Your CV",
                "message_placeholder": "Any Message To Our Company",
                "cv_label": "Attach your CV Here",
                "choose_file": "Choose A File",
                "upload_title": "Upload CV * (PDF/DOCX)",
                "no_file_chosen": "No File Chosen",
                "position_default": "Select Position *",
                "our_office": "Our Office",
                "email_us": "Email Us",
                "have_questions": "Have questions?",
                "contact_support": "Contact Support"
            },
            "footer": {
                "tagline": "Your One-Stop Financial Partner. <br>All-in-one solution for growth and protection.",
                "address": "32A-1, Jalan Nautika B U20/B,<br />Pusat Komersial TSB,<br />47000 Shah Alam, Selangor",
                "details": "Details",
                "follow_us": "FOLLOW US",
                "copyright": "&copy;2025 Wish Group. All rights reserved."
            }
        },
        "zh": {
            "page_title": "Wish Group",
            "nav_home": "首页",
            "nav_about": "关于我们",
            "nav_culture": "公司",
            "nav_charity": "慈善公益",
            "nav_services": "我们的服务",
            "nav_moments": "文化",
            "nav_testimonials": "客户评价",
            "nav_contact": "联系我们",
            "nav_wish_for_good": "Wish for Good",
            "nav_careers": "职业发展",
            "nav_join_us": "加入我们",
            "nav_find_us": "找到我们",
            "nav_privacy": "隐私政策",
            "privacy": {
                "title": "隐私政策与条款",
                "intro_title": "1. 序言",
                "intro_text": "Wish Group Resources（“本公司”或“我们”）高度重视客户的隐私。本隐私政策概述了我们如何根据马来西亚 2010年个人资料保护法 (PDPA) 收集、处理、使用和披露您的个人资料。通过使用我们的服务，您同意本政策中描述的做法。",
                "collect_title": "2. 收集资料的性质",
                "collect_text": "为了提供一站式金融解决方案，我们可能会收集以下信息，包括但不限于：",
                "collect_list_1": "<strong>身份识别：</strong> 姓名、身份证/护照号码、性别、国籍。",
                "collect_list_2": "<strong>联系方式：</strong> 住址、电话、电邮。",
                "collect_list_3": "<strong>财务信息：</strong> 收入证明、职业背景、银行账户及信用记录。",
                "collect_list_4": "<strong>特殊类别：</strong> 病史（保险用途）、家族成员信息（遗嘱用途）及资产清单。",
                "purpose_title": "3. 收集之目的",
                "purpose_text": "您的数据处理目的如下：",
                "purpose_list_1": "<strong>财务评估：</strong> 评估财务状况并提供定制的风险管理建议。",
                "purpose_list_2": "<strong>行政管理：</strong> 处理保险申请、投资产品及法律文件。",
                "purpose_list_3": "<strong>法律合规：</strong> 核实身份并预防欺诈或洗黑钱。",
                "purpose_list_4": "<strong>遗产规划：</strong> 撰写及管理遗嘱、信托及继承相关文件。",
                "disclosure_title": "4. 第三方披露",
                "disclosure_text": "在提供服务过程中，我们可能会将您的信息披露给：",
                "disclosure_list_1": "<strong>保险合作伙伴：</strong> 授权保险提供商（如：Great Eastern）用于承保目的。",
                "disclosure_list_2": "<strong>法律与信托机构：</strong> 参与您的遗产规划的律师事务所和信托公司。",
                "disclosure_list_3": "<strong>监管机构：</strong> 马来西亚国家银行、内陆税收局（LHDN）或法律要求的其他政府机构。",
                "disclosure_list_4": "<strong>服务供应商：</strong> IT支持、审计师和专业顾问。",
                "security_title": "5. 数据安全与保留",
                "security_text": "我们实施先进的技术安全措施（如加密和访问限制）以保护您的数据。您的信息仅在必要期间或法律要求（通常为7年财务记录要求）内保留。",
                "rights_title": "6. 您的权利",
                "rights_text": "作为 PDPA 下的数据主体，您有权要求访问我们持有的个人资料、要求更正不准确或过时的信息、撤回对营销或数据处理的同意。",
                "contact_title": "7. 联系我们",
                "contact_text": "若您对本政策有任何疑问，请联系我们的数据保护专员：",
                "contact_email": "电邮: info@wishgroup.com",
                "contact_address": "地址: 32A-1, Jalan Nautika B U20/B, Pusat Komersial TSB, 47000 Shah Alam, Selangor"
            },
            "hero": {
                "title": "您的一站式金融合作伙伴",
                "subtitle": "一站式增长与保障解决方案",
                "getStarted": "立即联系我们",
                "how_it_works": "了解我们"
            },
            "about": {
                "title": "关于我们",
                "intro_text": "成立于2013年，Wish Group Resources 是马来西亚领先的一站式金融枢纽。我们提供专业的银行、税务、投资和遗产规划服务，帮助成千上万的客户实现财富增长并为后代提供保障。",
                "mission_title": "我们的使命",
                "mission_text": "通过全面、个性化的金融和保险规划，为客户提供安心保障，与客户建立长期信任，并秉持最高水平的专业精神和道德标准。",
                "vision_title": "我们的愿景",
                "vision_text": "成为马来西亚领先的年轻金融服务机构——客户和商业领袖的首选合作伙伴。我们培养的是领袖，而不仅仅是员工。",
                "values_title": "核心价值观",
                "values_text_paragraph": "我们是马来西亚一家年轻的金融代理机构，致力于成为客户和未来领袖的首选。",
                "value1": "感恩",
                "value2": "团队精神",
                "value3": "卓越",
                "value4": "远见",
                "value5": "奉献"
            },
            "events": {
                "title": "Wish Group 的生活",
                "tab_celebration": "庆典",
                "tab_team": "团队建设",
                "tab_training": "培训",
                "celebration_desc1": "Wish 年度晚宴",
                "team_desc1": "🏓 匹克球",
                "team_desc2": "户外团队凝聚活动。",
                "training_desc1": "💡 学习、欢笑与提升",
                "tab_charity": "慈善",
                "charity_desc1": "慈善活动"
            },
            "testimonials": {
                "title": "为何客户信任我们",
                "subtitle": "诚实的建议，专业的指导",
                "client1_name": "Bobby Zhang",
                "client1_role": "上班族",
                "client1_text": "“一切都很清晰且专业——我放心把家人的保障交给他们。”",
                "client2_name": "Emily Wong",
                "client2_role": "家庭主妇",
                "client2_text": "“他们解释得非常清楚。现在通过了解，我甚至会推荐给朋友。”",
                "client3_name": "Jason Hiew",
                "client3_role": "上班族",
                "client3_text": "“一开始我不太感兴趣，但后来发现他们真的很值得信赖。”"
            },
            "stories": {
                "title": "善举",
                "story1_title": "15年<br>同一使命：拯救生命",
                "know_more": "了解更多",
                "story2_title": "一月一善",
                "story3_title": "新的一年，<br>爱的礼物",
                "story1": {
                    "text": "15年来，我们一直组织献血活动，支持当地医院并拯救生命。加入我们的使命，一起创造改变。"
                },
                "story2": {
                    "text": "我们相信坚持的力量。“一月一善”计划鼓励我们的团队和社区每个月至少做一件善事。"
                },
                "story3": {
                    "text": "在迎接新年之际，我们与贫困家庭分享爱心和生活必需品，确保每个人都能带着快乐和尊严庆祝节日。"
                }
            },
            "story_popup": {
                "video_unsupported": "您的浏览器不支持该视频标签。",
                "speed_label": "速度："
            },
            "services": {
                "title": "我们的服务",
                "trusted_partner": "(值得信赖的合作伙伴)",
                "banking": {
                    "title": "银行与金融",
                    "item1": "贷款咨询",
                    "item2": "按揭规划",
                    "item3": "债务重组"
                },
                "risk": {
                    "title": "风险管理",
                    "item1": "保险分析",
                    "item2": "保障规划",
                    "item3": "重大疾病保障"
                },
                "legal": {
                    "title": "法律咨询",
                    "item1": "法律文件",
                    "item2": "合同审查",
                    "item3": "遗嘱撰写"
                },
                "tax": {
                    "title": "税务规划",
                    "item1": "个人税务",
                    "item2": "企业税务",
                    "item3": "税务优化"
                },
                "investment": {
                    "title": "投资",
                    "item1": "投资组合设计",
                    "item2": "信托基金",
                    "item3": "退休规划"
                },
                "estate": {
                    "title": "遗产规划",
                    "item1": "遗嘱规划",
                    "item2": "资产分配",
                    "item3": "继承保障"
                }
            },
            "contact": {
                "title_page": "联系我们",
                "subtitle_page": "我们期待您的来信。",
                "title": "联系我们",
                "description": "留下您的详细信息，我们会尽快与您联系！",
                "form_title": "保持联系",
                "category_label": "感兴趣的类别",
                "category_option_default": "选择一个选项 *",
                "category_option1": "银行解决方案",
                "category_option2": "风险管理",
                "category_option3": "法律咨询",
                "category_option4": "税务规划",
                "category_option5": "投资规划",
                "category_option6": "遗产规划",
                "category_option_other": "其他",
                "other_category_placeholder": "请注明"
            },
            "form": {
                "name_placeholder": "您的姓名 *",
                "email_placeholder": "您的邮箱 *",
                "phone_placeholder": "电话号码 *",
                "message_placeholder_contact": "留言（选填）",
                "submit_btn": "提交"
            },
            "join": {
                "story6": {
                    "text": "故事6内容..."
                },
                "title_page": "加入我们",
                "subtitle_page": "我们正在寻找志同道合的合作伙伴。我们不只是招聘员工；我们在寻找未来的行业领袖。",
                "culture_headline": "在 Wish Group，我们不仅雇佣员工；我们寻找未来的行业领袖。",
                "culture_p1": "我们提供的不仅仅是一份工作，而是一个您可以发挥潜力并建立职业尊严的平台。在这里，我们倡导青春、活力和创新，并致力于通过专业的金融规划为每个家庭带来稳定。",
                "culture_p2": "如果您对金融行业充满热情，并渴望在透明公平的环境中成长，我们期待您的加入。",
                "why_title": "为何选择 Wish Group？",
                "pillar1_title": "跨领域学习",
                "pillar1_desc": "接触银行、税务、法律和保险金融解决方案，培养复合型人才。",
                "pillar2_title": "导师文化",
                "pillar2_desc": "全面的导师制度，指导新成员。",
                "pillar3_title": "社会影响",
                "pillar3_desc": "参与“Wish for Good”慈善项目，回馈社会。",
                "growth_title": "成长预期",
                "growth_stage1_title": "阶段 1：入门（实习/初级）",
                "growth_stage1_desc": "导师带领，学习金融基础和合规。",
                "growth_stage2_title": "阶段 2：独立顾问（高级）",
                "growth_stage2_desc": "掌握资产配置，开始独立面对高端客户。",
                "growth_stage3_title": "阶段 3：团队负责人",
                "growth_stage3_desc": "参与公司决策，带领自己的团队。",
                "growth_stage4_title": "最终目标：合伙人",
                "growth_stage4_desc": "共同管理品牌，达到职业巅峰。",
                "growth_stage1_desc_mobile": "通过专业导师指导开启您的金融职业生涯。专注于掌握核心产品，建立客户信任，并打下坚实的专业基础。",
                "growth_stage2_desc_mobile": "通过管理多元化的高净值投资组合实现职业独立。提供专业的金融解决方案，并在行业中建立您的个人品牌。",
                "growth_stage3_desc_mobile": "通过带领高绩效团队成就他人。专注于人才招聘、管理，并随着团队壮大享受丰厚的管理佣金。",
                "growth_stage4_desc_mobile": "作为战略商业合伙人达到职业巅峰。参与公司利润分享、股权所有，共同塑造 Wish Group 的未来愿景。",
                "title": "加入我们",
                "description": "让我们看到您的潜力。请作为附件提交您的简历或作品集。",
                "form_title": "发送您的简历",
                "message_placeholder": "给公司的留言",
                "cv_label": "在此附上简历",
                "choose_file": "选择文件",
                "upload_title": "上载简历 * (PDF/DOCX)",
                "no_file_chosen": "未选择文件",
                "position_default": "选择职位 *",
                "our_office": "地址",
                "email_us": "邮箱",
                "have_questions": "如有任何问题？",
                "contact_support": "联系我们"
            },
            "footer": {
                "tagline": "您的一站式金融合作伙伴。<br>一站式增长与保障解决方案。",
                "address": "32A-1, Jalan Nautika B U20/B,<br />Pusat Komersial TSB,<br />47000 Shah Alam, Selangor",
                "details": "详情",
                "follow_us": "关注我们",
                "copyright": "&copy;2025 Wish Group. 版权所有。"
            }
        }
    };

    function loadLanguage(lang) {
        console.log(`Loading language: ${lang}`);

        // SYNC BUTTON TEXT ON LOAD (Brute Force to ensure mobile updates)
        const updateLabel = () => {
            const currentLangText = document.getElementById("current-lang-text");
            if (currentLangText) {
                currentLangText.textContent = lang === 'en' ? 'ENG' : '中文';
            }
        };
        updateLabel();
        // Force check for 2 seconds to handle any race conditions or mobile rendering delays
        const intervalId = setInterval(updateLabel, 100);
        setTimeout(() => clearInterval(intervalId), 2000);


        const translation = translations[lang];
        if (translation) {
            console.log("Translations loaded:", translation);
            document.querySelectorAll("[data-i18n]").forEach((el) => {
                const key = el.getAttribute("data-i18n");
                const translated = getNestedTranslation(translation, key);
                if (translated) {
                    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
                        // Handle placeholders if needed, though usually handled by data-i18n-placeholder
                    } else {
                        el.innerHTML = translated;
                    }
                }
            });

            document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
                const key = el.getAttribute("data-i18n-placeholder");
                const translated = getNestedTranslation(translation, key);
                if (translated) {
                    el.setAttribute("placeholder", translated);
                }
            });

            document.querySelectorAll("[data-i18n-title]").forEach((el) => {
                const key = el.getAttribute("data-i18n-title");
                const translated = getNestedTranslation(translation, key);
                if (translated) {
                    el.setAttribute("title", translated);
                }
            });

            updateDynamicContent(translation);
        } else {
            console.error(`Translation for language ${lang} not found.`);
        }
    }

    // Handle nested keys like "hero.title"
    function getNestedTranslation(obj, key) {
        return key.split(".").reduce((o, i) => (o ? o[i] : null), obj);
    }

    // State for Testimonials (Needs to persist across language toggles)
    if (typeof window.activeTestimonialIndex === 'undefined') {
        window.activeTestimonialIndex = 0;
    }

    // This new function will be called every time the language changes.
    function updateDynamicContent(translations) {
        // ========== Wish Premium Slider & Popup Logic ==========
        // Update GLOBAL stories array with current language data
        window.wishStories = [
            {
                id: 1,
                title: getNestedTranslation(translations, "stories.story1_title") || "15 Years<br>One Mission: Save Lives",
                desc: (getNestedTranslation(translations, "stories.story1.text") || "For over 15 years, we have organized blood donation drives to support our local hospitals and save lives. Join us in our mission to make a difference.").substring(0, 150),
                fullText: getNestedTranslation(translations, "stories.story1.text") || "For over 15 years, we have organized blood donation drives to support our local hospitals and save lives. Join us in our mission to make a difference.",
                image: "images/bdonation.jpeg",
                video: "videos/donation.webm",
                poster: "images/bdonation.jpeg"
            },
            {
                id: 2,
                title: getNestedTranslation(translations, "stories.story2_title") || "One Kindness<br>A Month",
                desc: (getNestedTranslation(translations, "stories.story2.text") || "We believe in consistency. Our 'One Kindness A Month' initiative encourages our team and community to perform at least one charitable act every month.").substring(0, 150),
                fullText: getNestedTranslation(translations, "stories.story2.text") || "We believe in consistency. Our 'One Kindness A Month' initiative encourages our team and community to perform at least one charitable act every month.",
                image: "images/mdonation.jpeg",
                video: "videos/mdonation.webm",
                poster: "images/mdonation.jpeg"
            },
            {
                id: 3,
                title: getNestedTranslation(translations, "stories.story3_title") || "A New Year,<br>A Gift of Love",
                desc: (getNestedTranslation(translations, "stories.story3.text") || "As we welcome the New Year, we share love and essential supplies with underprivileged families, ensuring everyone can celebrate with joy and dignity.").substring(0, 150),
                fullText: getNestedTranslation(translations, "stories.story3.text") || "As we welcome the New Year, we share love and essential supplies with underprivileged families, ensuring everyone can celebrate with joy and dignity.",
                image: "images/ydonation.jpg",
                video: "videos/ydonation.webm",
                "poster": "images/ydonation.jpg"
            }
        ];

        // --- FORCE DOM UPDATE FOR WISH STORIES STACK ---
        const stackCards = document.querySelectorAll('.wish-card');
        stackCards.forEach((card) => {
            const index = parseInt(card.getAttribute('data-index'));
            const story = window.wishStories[index];
            if (story) {
                const titleEl = card.querySelector('h3');
                const pEl = card.querySelector('p');

                if (titleEl) titleEl.innerHTML = story.title;
                if (pEl) pEl.innerHTML = story.desc;
            }
        });

        // ========== Interactive Testimonials Logic ==========
        const testimonialsData = [
            {
                name: getNestedTranslation(translations, "testimonials.client3_name") || "Jason Hiew",
                role: getNestedTranslation(translations, "testimonials.client3_role") || "Office Worker",
                text: getNestedTranslation(translations, "testimonials.client3_text") || "I wasn't interested at first, but later I found them truly trustworthy.",
                image: "images/jason_hiew.jpg"
            },
            {
                name: getNestedTranslation(translations, "testimonials.client1_name") || "Bobby Zhang",
                role: getNestedTranslation(translations, "testimonials.client1_role") || "Office Worker",
                text: getNestedTranslation(translations, "testimonials.client1_text") || "Everything was clear and professional - I trust them with my family's protection.",
                image: "images/bobby_zhang.jpg"
            },
            {
                name: getNestedTranslation(translations, "testimonials.client2_name") || "Emily Wong",
                role: getNestedTranslation(translations, "testimonials.client2_role") || "Housewife",
                text: getNestedTranslation(translations, "testimonials.client2_text") || "They explained everything so clearly. Now I even recommend them to friends.",
                image: "images/emily_wong.jpg"
            }
        ];

        // --- INIT WISH SLIDER IF DATA READY ---
        if (window.initSlider) {
            window.initSlider();
        }

        // --- REFACTORED TESTIMONIALS (Persistent DOM + View Transitions) ---

        // 1. Init: Create DOM elements ONCE (With BOTH layouts inside)
        window.renderTestimonials = function () {
            const grid = document.getElementById("testimonialGrid");
            if (!grid) return;

            // Check if already initialized (persistent DOM)
            // Check if already initialized (persistent DOM)
            if (grid.children.length === testimonialsData.length) {
                // UPDATE TEXT CONTENT FOR LANGUAGE SWITCH
                testimonialsData.forEach((item, index) => {
                    const card = document.getElementById(`t-card-${index}`);
                    if (card) {
                        const largeContent = card.querySelector('.large-content');
                        const smallContent = card.querySelector('.small-content');

                        // Update Large
                        if (largeContent) {
                            const img = largeContent.querySelector('img');
                            if (img) img.alt = item.name;

                            const h3 = largeContent.querySelector('h3');
                            if (h3) h3.innerHTML = item.text;

                            const h4 = largeContent.querySelector('h4');
                            if (h4) h4.textContent = item.name;

                            const pRole = largeContent.querySelector('p');
                            if (pRole) pRole.textContent = item.role;
                        }

                        // Update Small
                        if (smallContent) {
                            const pText = smallContent.querySelector('.text-\\[1\\.05rem\\]'); // Specific selector for text
                            if (pText) pText.innerHTML = item.text;

                            // Fallback if specific class absent (though it is there line 828)
                            // Note: line 828 class is "text-[1.05rem] text-[#444] leading-relaxed mb-8 relative z-10"

                            const img = smallContent.querySelector('img');
                            if (img) img.alt = item.name;
                        }
                    }
                });

                // Just update visuals
                updateTestimonialsVisuals();
                return;
            }

            grid.innerHTML = ""; // Clear existing

            testimonialsData.forEach((item, index) => {
                const card = document.createElement('div');
                card.id = `t-card-${index}`;
                // Apply view-transition-name to ENABLE Magic Move (Desktop Only mainly)
                card.style.viewTransitionName = `testimonial-${index}`;

                // Base classes
                card.className = "bg-white rounded-[30px] shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-shadow duration-300 overflow-hidden";

                // Insert BOTH Views (Small & Large)
                // Insert BOTH Views (Small & Large)
                card.innerHTML = `
                    <!-- LARGE CONTENT (Transition Wrapper) -->
                    <div class="large-content h-full transition-all duration-500 ease-in-out overflow-hidden p-0" style="max-height: 0; opacity: 0;">
                        <div class="p-5 md:p-8 h-full flex flex-col justify-between"> <!-- Padding Reduced p-8->p-5 -->
                            <div>
                                <div class="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gray-100 shadow-lg mb-4 md:mb-8 border-2 border-white overflow-hidden"> <!-- Size Reduced w-16->w-12, mb-8->mb-4 -->
                                    <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                                </div>
                                <h3 class="text-[1.25rem] md:text-[1.8rem] font-bold text-[#1a1a1a] leading-tight mb-4"> <!-- Text Reduced 1.8rem->1.25rem, mb-8->mb-4 -->
                                    ${item.text}
                                </h3>
                            </div>
                            <div>
                                <h4 class="text-[1.1rem] font-bold text-[#222] mb-1">${item.name}</h4> <!-- Text Reduced 1.25rem->1.1rem -->
                                <p class="text-[0.9rem] text-[#888] font-medium">${item.role}</p> <!-- Text Reduced 1rem->0.9rem -->
                            </div>
                        </div>
                    </div>

                    <!-- SMALL CONTENT (Transition Wrapper) -->
                    <div class="small-content transition-all duration-500 ease-in-out overflow-hidden p-0 relative group" style="max-height: 0; opacity: 0;">
                        <div class="p-5 h-full flex flex-col justify-between"> <!-- Padding Reduced p-8->p-5 -->
                            <div>
                                <span class="text-[40px] leading-none text-gray-100 font-serif block mb-1 transition-colors group-hover:text-gray-200">&ldquo;</span> <!-- Icon Reduced 60px->40px -->
                                <p class="text-[0.95rem] text-[#444] leading-relaxed mb-4 relative z-10"> <!-- Text Reduced 1.05rem->0.95rem, mb-8->mb-4 -->
                                    ${item.text}
                                </p>
                            </div>
                            <div class="flex justify-end">
                                <div class="w-10 h-10 rounded-full bg-gray-100 shadow-md border-2 border-white overflow-hidden"> <!-- Size Reduced w-14->w-10 -->
                                    <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                                </div>
                            </div>
                        </div>
                    </div>
                `;

                grid.appendChild(card);
            });

            updateTestimonialsVisuals();
        };

        // 2. Update: Toggles classes instead of replacing innerHTML (Fixes Scroll Jump)
        function updateTestimonialsVisuals() {
            const activeIndex = window.activeTestimonialIndex;
            const isMobile = window.innerWidth < 768;

            testimonialsData.forEach((item, index) => {
                const card = document.getElementById(`t-card-${index}`);
                if (!card) return;

                const isActive = index === activeIndex;

                if (isMobile) {
                    // === MOBILE: VISUALS MANAGED BY SCROLL LOOP ===
                    // Force "Large" content visible, "Small" hidden for consistency
                    const largeContent = card.querySelector('.large-content');
                    const smallContent = card.querySelector('.small-content');

                    if (largeContent) {
                        largeContent.style.maxHeight = 'none'; // Allow full expansion
                        largeContent.style.opacity = '1';
                        largeContent.classList.remove('hidden');
                    }
                    if (smallContent) {
                        smallContent.style.maxHeight = '0';
                        smallContent.style.opacity = '0';
                        smallContent.classList.add('hidden');
                    }

                    // Reset grid classes for mobile stack (Full Width - Parallel to Grid - Tighter Spacing)
                    card.className = "bg-white rounded-[30px] shadow-[0_10px_40px_rgba(0,0,0,0.04)] mb-4 mx-auto w-full transition-transform duration-100 ease-out will-change-transform";

                    // Disable click
                    card.onclick = null;

                } else {
                    // === DESKTOP: GRID & TOGGLE ===
                    let layoutClasses = "";
                    if (activeIndex === 0) {
                        if (isActive) layoutClasses = "md:col-span-8 md:row-span-2"; else layoutClasses = "md:col-span-4";
                    } else if (activeIndex === 1) {
                        if (isActive) layoutClasses = "md:col-span-8 md:row-span-2"; else layoutClasses = "md:col-span-4";
                    } else {
                        if (isActive) layoutClasses = "md:col-span-12"; else layoutClasses = "md:col-span-6";
                    }

                    // Apply Classes
                    card.className = `${layoutClasses} bg-white rounded-[30px] shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-shadow duration-300 overflow-hidden h-full cursor-${isActive ? 'default' : 'pointer'} min-w-[85vw] md:min-w-0 snap-center`;

                    // Toggle Visibility via Inline Styles
                    const largeContent = card.querySelector('.large-content');
                    const smallContent = card.querySelector('.small-content');

                    // Reset Mobile Transforms
                    card.style.transform = '';
                    card.style.opacity = '';

                    if (isActive) {
                        // Show Large
                        if (largeContent) {
                            largeContent.style.maxHeight = '1000px';
                            largeContent.style.opacity = '1';
                            largeContent.classList.remove('hidden');
                        }
                        // Hide Small
                        if (smallContent) {
                            smallContent.style.maxHeight = '0px';
                            smallContent.style.opacity = '0';
                            smallContent.classList.add('hidden');
                        }
                        card.onclick = null;
                    } else {
                        // Hide Large
                        if (largeContent) {
                            largeContent.style.maxHeight = '0px';
                            largeContent.style.opacity = '0';
                            largeContent.classList.add('hidden');
                        }
                        // Show Small
                        if (smallContent) {
                            smallContent.style.maxHeight = '1000px';
                            smallContent.style.opacity = '1';
                            smallContent.classList.remove('hidden');
                        }
                        card.onclick = () => swapTestimonial(index);
                    }
                }
            });
        }

        // 3. Swap: Uses View Transitions API (Restored)
        window.swapTestimonial = function (index) {
            if (index === window.activeTestimonialIndex) return;

            // Use View Transition if valid (Desktop only usually)
            if (document.startViewTransition) {
                document.startViewTransition(() => {
                    window.activeTestimonialIndex = index;
                    updateTestimonialsVisuals();
                });
            } else {
                // Fallback
                window.activeTestimonialIndex = index;
                updateTestimonialsVisuals();
            }
        };

        // 4. Scroll Animation Loop (Responsive & Self-Cleaning)
        window.setupMobileScrollObserver = function () {

            const handleResize = () => {
                if (window.innerWidth >= 768) {
                    // === DESKTOP MODE: CLEANUP ===
                    // 1. Restore Grid
                    const grid = document.getElementById("testimonialGrid");
                    if (grid) {
                        grid.className = "grid grid-cols-1 md:grid-cols-12 md:gap-8 transition-all duration-300 w-full";
                        grid.style.transform = '';
                    }

                    // 2. Clean Cards
                    testimonialsData.forEach((_, index) => {
                        const card = document.getElementById(`t-card-${index}`);
                        if (!card) return;

                        // Remove Mobile Classes
                        card.classList.remove("mb-4", "w-full", "mx-auto", "relative");
                        // Clear Inline Styles (Transforms/Opacity)
                        card.style.transform = '';
                        card.style.opacity = '';
                        card.style.transition = '';

                        // Reset Content (Let updateTestimonialsVisuals handle it)
                        const largeContent = card.querySelector('.large-content');
                        const smallContent = card.querySelector('.small-content');
                        if (largeContent) { largeContent.style = ''; largeContent.classList.remove('hidden'); }
                        if (smallContent) { smallContent.style = ''; smallContent.classList.remove('hidden'); }
                    });

                    // Trigger Desktop Render
                    updateTestimonialsVisuals();

                } else {
                    // === MOBILE MODE: INIT ===
                    const grid = document.getElementById("testimonialGrid");
                    if (grid) grid.className = "flex flex-col md:grid md:grid-cols-12 md:gap-8 md:auto-rows-[minmax(300px,auto)] w-full transition-all duration-300";
                    onScroll(); // Force one run
                }
            };

            const onScroll = () => {
                if (window.innerWidth >= 768) return;

                const viewportCenter = window.innerHeight / 2;

                testimonialsData.forEach((_, index) => {
                    const card = document.getElementById(`t-card-${index}`);
                    if (!card) return;

                    // Enforce Card Layout
                    card.style.transition = 'transform 0.15s ease-out';
                    card.classList.add("mb-4", "w-full", "mx-auto", "relative");
                    // REMOVED max-w constraints to match "Parallel to Grid" request
                    card.classList.remove("mr-4", "min-w-[85vw]", "snap-center", "shadow-xl", "max-w-[90%]", "max-w-[95%]");

                    const rect = card.getBoundingClientRect();
                    const cardCenter = rect.top + (rect.height / 2);

                    const distance = Math.abs(viewportCenter - cardCenter);
                    const maxDistance = window.innerHeight / 2;

                    let progress = 1 - (distance / maxDistance);
                    progress = Math.max(0, Math.min(1, progress));
                    const eased = progress * (2 - progress);

                    // 1. Scale
                    const scale = 0.85 + (0.15 * eased);
                    card.style.transform = `scale(${scale})`;
                    card.style.opacity = '1';

                    // 2. Crossfade Content (Clean - No Overlap)
                    const largeContent = card.querySelector('.large-content');
                    const smallContent = card.querySelector('.small-content');

                    if (largeContent) {
                        largeContent.style.transition = 'opacity 0.15s ease-out';
                        largeContent.style.opacity = eased;
                        largeContent.style.maxHeight = 'none';
                        largeContent.classList.remove('hidden');
                        largeContent.style.position = 'relative';
                    }
                    if (smallContent) {
                        // PREVENT GHOSTING: Fade out Small Content VERY FAST
                        const fastFade = Math.max(0, 1 - (eased * 4));

                        smallContent.style.transition = 'opacity 0.15s ease-out';
                        smallContent.style.opacity = fastFade;
                        smallContent.style.maxHeight = 'none';

                        if (fastFade <= 0.05) {
                            smallContent.classList.add('hidden');
                        } else {
                            smallContent.classList.remove('hidden');
                        }

                        // Force Absolute Overlay
                        smallContent.style.position = 'absolute';
                        smallContent.style.top = '0';
                        smallContent.style.left = '0';
                        smallContent.style.width = '100%';
                        smallContent.style.height = '100%';
                        smallContent.style.zIndex = '10';
                    }
                });
            };

            window.addEventListener('scroll', () => {
                if (window.innerWidth < 768) requestAnimationFrame(onScroll);
            }, { passive: true });

            // Resize Listener
            window.addEventListener('resize', handleResize);

            // Initial Check
            setTimeout(handleResize, 100);
        };


        /* OLD Logic Disabled
        // 4. Scroll Animation Loop (Replaces Observer)
        window.setupMobileScrollObserver = function () {
            // "Observer" name kept for compatibility, but implements Animation Loop
            if (window.innerWidth >= 768) return;
        
            const onScroll = () => {
                if (window.innerWidth >= 768) return;
        
                const viewportCenter = window.innerHeight / 2;
        
                testimonialsData.forEach((_, index) => {
                    const card = document.getElementById(`t-card-${index}`);
                    if (!card) return;
        
                    const rect = card.getBoundingClientRect();
                    const cardCenter = rect.top + (rect.height / 2);
        
                    // Calculate distance from center
                    const distance = Math.abs(viewportCenter - cardCenter);
                    const maxDistance = window.innerHeight / 2.5; // Range of effect
        
                    // Calculate Scale/Opacity
                    let progress = 1 - (distance / maxDistance);
                    progress = Math.max(0, Math.min(1, progress)); // Clamp 0-1
        
                    // Easing for smoother feel
                    const eased = progress * (2 - progress); // Ease out quad
        
                    const scale = 0.9 + (0.1 * eased); // 0.9 -> 1.0
                    const opacity = 0.5 + (0.5 * eased); // 0.5 -> 1.0
        
                    card.style.transform = `scale(${scale})`;
                    card.style.opacity = opacity;
                });
            };
        
            // Start loop
            window.addEventListener('scroll', () => {
                requestAnimationFrame(onScroll);
            }, { passive: true });
        
            // Initial call
            onScroll();
        };
        
        */
        // Function to calculate and lock the height of the ENTIRE GRID
        window.setFixedTestimonialHeight = function () {
            if (!grid) return;

            const clone = grid.cloneNode(false);
            clone.id = ''; // Remove ID
            clone.style.visibility = 'hidden';
            clone.style.position = 'absolute';
            clone.style.width = grid.offsetWidth + 'px';
            clone.style.zIndex = '-9999';
            // Clone classList ensures grid columns/gaps from Tailwind are applied
            document.body.appendChild(clone);

            let maxGridHeight = 0;

            // Simulate All 3 DISTINCT Scenarios
            [0, 1, 2].forEach(simulatedActiveIndex => {
                let tempHtml = "";
                testimonialsData.forEach((item, index) => {
                    const isActive = index === simulatedActiveIndex;
                    let classes = "";

                    if (simulatedActiveIndex === 0) {
                        if (isActive) classes = "md:col-span-8 md:row-span-2";
                        else classes = "md:col-span-4";
                    } else if (simulatedActiveIndex === 1) {
                        if (isActive) classes = "md:col-span-8 md:row-span-2";
                        else classes = "md:col-span-4";
                    } else { // 2
                        if (isActive) classes = "md:col-span-12";
                        else classes = "md:col-span-6";
                    }

                    if (isActive) {
                        tempHtml += `
                <div class="${classes} bg-white rounded-[30px] p-5 md:p-8 mb-0 h-full">
                  <div class="h-[150px]"></div> <!-- Mock height content reduced -->
                  <h3 class="text-[1.25rem] md:text-[1.8rem]">${item.text}</h3>
                </div>
            `;
                    } else {
                        tempHtml += `
                <div class="${classes} bg-white rounded-[30px] p-5 h-full">
                  <p class="text-[0.95rem]">${item.text}</p>
                </div>
            `;
                    }
                });

                clone.innerHTML = tempHtml;
                const h = clone.offsetHeight;
                if (h > maxGridHeight) maxGridHeight = h;
            });


            document.body.removeChild(clone);
            // Add buffer
            maxGridHeight += 50;

            if (maxGridHeight > 0) {
                grid.style.minHeight = maxGridHeight + 'px';
            }
        };
        window.renderTestimonials();
        window.setupMobileScrollObserver();
        requestAnimationFrame(() => {
            window.setFixedTestimonialHeight();
            if (window.setFixedWishSliderHeight) window.setFixedWishSliderHeight();
        });
        window.addEventListener('resize', () => {
            window.setFixedTestimonialHeight();
            if (window.setFixedWishSliderHeight) window.setFixedWishSliderHeight();
        });


        // Use local reference for convenience in this scope if needed, but rely on global for popup
        // REMOVED const stories = window.wishStories; to avoid stale reference

        // DOM Elements
        const sliderTitle = document.getElementById("sliderTitle");
        const sliderDesc = document.getElementById("sliderDesc");
        const sliderImage = document.getElementById("sliderImage");
        const sliderIndicators = document.getElementById("sliderIndicators");
        const mainProgressBar = document.getElementById("mainProgressBar");
        const knowMoreBtn = document.getElementById("wishSliderMainBtn");
        const prevBtn = document.getElementById("prevSlide");
        const nextBtn = document.getElementById("nextSlide");

        // Popup Elements
        const storyPopup = document.getElementById("storyPopup");
        const closeStory = document.getElementById("closeStory");
        const storyVideo = document.getElementById("storyVideo");
        const popupTitle = document.getElementById("popupTitle");
        const storyTextContent = document.getElementById("storyText");

        // Slider State
        if (window.wishSliderInterval) clearInterval(window.wishSliderInterval);
        let activeIndex = 0;
        const autoPlayDuration = 5000; // 5 seconds per slide




        // --- NEW: Fix Wish Slider Height (Like Testimonials) ---
        window.setFixedWishSliderHeight = function () {
            const slider = document.getElementById("wishSlider");
            const stories = window.wishStories; // Get fresh data
            if (!slider || !stories || stories.length === 0) return;

            // Desktop: Reset and let CSS handle it (md:h-[600px])
            if (window.innerWidth >= 768) {
                slider.style.height = '';
                slider.style.minHeight = '';
                return;
            }

            // Mobile: Calculate and LOCK height
            // Clone to measure max height
            const clone = slider.cloneNode(true);
            clone.id = ''; // Prevent duplicate ID
            clone.style.visibility = 'hidden';
            clone.style.position = 'absolute';
            clone.style.width = slider.offsetWidth + 'px';
            clone.style.height = 'auto'; // allow expansion for measurement
            clone.style.transition = 'none';
            clone.style.zIndex = '-9999';

            document.body.appendChild(clone);

            // Select elements inside clone
            const cloneTitle = clone.querySelector("#sliderTitle");
            const cloneDesc = clone.querySelector("#sliderDesc");

            let maxH = 0;

            stories.forEach(story => {
                if (cloneTitle) cloneTitle.innerHTML = story.title;
                if (cloneDesc) cloneDesc.innerHTML = story.desc;

                const h = clone.offsetHeight;
                if (h > maxH) maxH = h;
            });

            document.body.removeChild(clone);

            if (maxH > 0) {
                // Apply FIXED height + buffer to prevent any movement
                slider.style.height = (maxH + 20) + 'px';
                slider.style.minHeight = ''; // Clear minHeight to avoid conflicts
            }
        };


        window.initWishSlider = function () {
            const stories = window.wishStories;
            const sliderContainer = document.getElementById('wishSlider');
            if (!sliderContainer || !stories || stories.length === 0) return;

            // Elements
            const sliderImage = document.getElementById('sliderImage');
            const sliderTitle = document.getElementById('sliderTitle');
            const sliderDesc = document.getElementById('sliderDesc');
            const sliderIndicators = document.getElementById('sliderIndicators');
            const mainProgressBar = document.getElementById('mainProgressBar');
            const prevBtn = document.getElementById('prevSlide');
            const nextBtn = document.getElementById('nextSlide');

            // State
            let activeIndex = 0;
            let autoPlayInterval = null;
            let touchStartX = 0;
            let touchEndX = 0;
            let isSwiping = false; // Flag to distinguish swipe vs tap

            // Config
            const autoPlayDuration = 5000;

            // --- Core Functions ---

            function updateSlide(index) {
                // Bounds check
                if (index < 0) index = stories.length - 1;
                if (index >= stories.length) index = 0;

                activeIndex = index;
                window.wishSliderActiveIndex = activeIndex; // Sync global
                const story = stories[activeIndex];

                // 1. Animate Out
                const transition = 'opacity 0.3s ease-in-out, transform 0.3s ease-in-out';
                if (sliderImage) {
                    sliderImage.style.transition = transition;
                    sliderImage.style.opacity = '0';
                    sliderImage.style.transform = 'translateX(-50px)';
                }
                if (sliderTitle) {
                    sliderTitle.style.transition = transition;
                    sliderTitle.style.opacity = '0';
                    sliderTitle.style.transform = 'translateY(-10px)';
                }
                if (sliderDesc) {
                    sliderDesc.style.transition = transition;
                    sliderDesc.style.opacity = '0';
                    sliderDesc.style.transform = 'translateY(-10px)';
                }

                // 2. Update & Animate In (after delay)
                setTimeout(() => {
                    // Update DOM
                    if (sliderImage) sliderImage.src = story.image;
                    if (sliderTitle) sliderTitle.innerHTML = story.title;
                    if (sliderDesc) sliderDesc.innerHTML = story.desc;

                    // Prepare for entry
                    if (sliderImage) {
                        sliderImage.style.transition = 'none';
                        sliderImage.style.transform = 'translateX(50px)';
                        void sliderImage.offsetWidth; // Force Reflow
                        sliderImage.style.transition = transition;
                        sliderImage.style.opacity = '1';
                        sliderImage.style.transform = 'translateX(0)';
                    }

                    if (sliderTitle) {
                        sliderTitle.style.transition = transition;
                        sliderTitle.style.opacity = '1';
                        sliderTitle.style.transform = 'translateY(0)';
                    }
                    if (sliderDesc) {
                        sliderDesc.style.transition = transition;
                        sliderDesc.style.opacity = '1';
                        sliderDesc.style.transform = 'translateY(0)';
                    }

                    updateIndicators();
                }, 300);
            }

            function updateIndicators() {
                if (!sliderIndicators) return;

                // Indicators Text Styles
                Array.from(sliderIndicators.children).forEach((child, i) => {
                    const text = child.querySelector('.text-base');
                    if (text) {
                        if (i === activeIndex) {
                            text.classList.remove('text-gray-400', 'font-medium');
                            text.classList.add('text-[#1a1a1a]', 'font-bold');
                        } else {
                            text.classList.add('text-gray-400', 'font-medium');
                            text.classList.remove('text-[#1a1a1a]', 'font-bold');
                        }
                    }
                });

                // Progress Bar
                if (mainProgressBar) {
                    mainProgressBar.style.transition = 'none';
                    mainProgressBar.style.width = '0%';
                    void mainProgressBar.offsetWidth;
                    // Only animate if auto-play is actually running!
                    if (autoPlayInterval) {
                        mainProgressBar.style.transition = `width ${autoPlayDuration}ms linear`;
                        mainProgressBar.style.width = '100%';
                    }
                }
            }

            function startTimer() {
                stopTimer();
                // Start Progress Bar
                if (mainProgressBar) {
                    mainProgressBar.style.transition = `width ${autoPlayDuration}ms linear`;
                    mainProgressBar.style.width = '100%';
                }

                autoPlayInterval = setInterval(() => {
                    updateSlide(activeIndex + 1);
                    // Reset progress bar for next loop
                    if (mainProgressBar) {
                        mainProgressBar.style.transition = 'none';
                        mainProgressBar.style.width = '0%';
                        void mainProgressBar.offsetWidth;
                        mainProgressBar.style.transition = `width ${autoPlayDuration}ms linear`;
                        mainProgressBar.style.width = '100%';
                    }
                }, autoPlayDuration);

                window.wishSliderInterval = autoPlayInterval; // Sync global for safety
            }

            function stopTimer() {
                if (autoPlayInterval) {
                    clearInterval(autoPlayInterval);
                    autoPlayInterval = null;
                }
                window.wishSliderInterval = null;
                // Halt Progress Bar
                if (mainProgressBar) {
                    const currentWidth = mainProgressBar.offsetWidth;
                    mainProgressBar.style.transition = 'none';
                    mainProgressBar.style.width = currentWidth + 'px'; // Freeze
                }
            }

            // Expose Globally
            window.startAutoPlay = startTimer;
            window.stopAutoPlay = stopTimer;

            // --- Handlers ---

            function handlePrev() {
                stopTimer();
                updateSlide(activeIndex - 1);
                startTimer();
            }

            function handleNext() {
                stopTimer();
                updateSlide(activeIndex + 1);
                startTimer();
            }

            // --- Initialization ---

            function setupIndicators() {
                if (!sliderIndicators) return;
                sliderIndicators.innerHTML = '';
                stories.forEach((story, i) => {
                    const item = document.createElement('div');
                    item.className = `cursor-pointer transition-all duration-300 flex items-center group py-2`;
                    item.onclick = () => {
                        stopTimer();
                        updateSlide(i);
                        startTimer();
                    };
                    item.innerHTML = `
                        <div class="text-base text-gray-500 group-hover:text-[#1a1a1a] transition-colors font-medium select-none">
                            ${story.title.replace(/<br>/g, ' ')}
                        </div>`;
                    sliderIndicators.appendChild(item);
                });
            }

            // Attach Listeners
            if (prevBtn) prevBtn.onclick = handlePrev;
            if (nextBtn) nextBtn.onclick = handleNext;

            if (sliderImage) {
                sliderImage.style.cursor = 'pointer';
            }

            // Touch Logic
            sliderContainer.addEventListener('touchstart', (e) => {
                stopTimer(); // Always stop on touch
                touchStartX = e.changedTouches[0].screenX;
                isSwiping = false; // Reset

                // Manual Mobile Flash (Zoom)
                if (sliderImage) sliderImage.classList.add('scale-105');
            }, { passive: true });

            sliderContainer.addEventListener('touchmove', (e) => {
                // Tracking movement for tap cancellation only
                // No flash removal here to prevent twitching
                if (Math.abs(e.changedTouches[0].screenX - touchStartX) > 20) {
                    isSwiping = true;
                }
            }, { passive: true });

            sliderContainer.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                const distance = touchEndX - touchStartX;
                const absDistance = Math.abs(distance);

                // End Manual Flash
                if (sliderImage) sliderImage.classList.remove('scale-105');

                // Restore Swipe Navigation
                if (distance > 50) {
                    handlePrev();
                } else if (distance < -50) {
                    handleNext();
                }

                // Tap Action (Tolerance set to < 40px to allow clumsy taps)
                if (absDistance < 40) {
                    let popupTriggered = false;
                    // Check if target was image
                    if (e.target && (e.target.id === 'sliderImage' || e.target.closest('#sliderImage'))) {
                        console.log("Tap detected (No Swipe Mode) -> Opening Popup");
                        if (e.cancelable) e.preventDefault(); // Prevent ghost click
                        window.handleKnowMoreClick();
                        popupTriggered = true;
                    }

                    // Only resume timer if popup wasn't triggered
                    if (!popupTriggered) {
                        startTimer();
                    }
                } else {
                    // It was a scroll or large drag (ignored) -> Resume Timer
                    startTimer();
                }
            }, { passive: false });

            // Run
            setupIndicators();
            // Initial Set (No animation)
            const firstStory = stories[0];
            if (sliderImage) sliderImage.src = firstStory.image;
            if (sliderTitle) sliderTitle.innerHTML = firstStory.title;
            if (sliderDesc) sliderDesc.innerHTML = firstStory.desc;
            updateIndicators();
            startTimer();
        };

        // Call immediately
        window.initWishSlider();


        // ========== Event Descriptions ==========
        const items = document.querySelectorAll(".event-item");
        items.forEach((item) => {
            const key = item.getAttribute("data-i18n-description");
            const translatedDesc = getNestedTranslation(translations, key);
            if (translatedDesc) {
                item.setAttribute("data-description", translatedDesc);
            }
        });

        // Set the active language text in the dropdown
        currentLangText.textContent = currentLang.toUpperCase();
    }


    let lastScrollTop = 0;
    // header and navLinks are already defined at the top
    // const backToTopButton = document.getElementById('backToTop'); // Removed

    // Header hide/show on scroll
    // const headerBg = document.getElementById('header-bg'); // Element removed in new design

    window.addEventListener('scroll', function () {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Header Shadow on scroll
        if (scrollTop > 50) {
            header.classList.add('shadow-md');
        } else {
            header.classList.remove('shadow-md');
        }

        // Hide/Show logic
        const headerHeight = header ? header.offsetHeight : 0;
        console.log(`Scroll: ${scrollTop}, Last: ${lastScrollTop}, HeaderHeight: ${headerHeight}`);

        // Debug: Update title to show we are scrolling
        // document.title = `Scroll: ${Math.round(scrollTop)}`;

        if (header) {
            if (scrollTop > lastScrollTop) {
                // header.style.transform = 'translateY(-100%)'; // Disabled by user request
                header.style.transform = 'translateY(0)';
            } else {
                header.style.transform = 'translateY(0)';
            }
        } // ensure we don't crash if header variable is missing

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;

        // Back to top button // Removed
        // (End of scroll listener logic)
    });


    // Set active navigation link based on scroll position (optional, but good for UX)
    function setActiveNavLink() {
        let currentSection = '';
        const sections = document.querySelectorAll('section[id], body');

        sections.forEach(section => {
            if (!section.id && section.tagName !== 'BODY') return;

            const sectionTop = section.offsetTop - header.offsetHeight; // Adjust for fixed header
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id') || 'top'; // Use 'top' for body
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const linkHref = link.getAttribute('href');

            if (window.pageYOffset === 0 && linkHref === '#top') {
                link.classList.add('active');
            } else if (linkHref.includes(currentSection) && currentSection !== 'top') {
                link.classList.add('active');
            }
        });
    }

    // Call setActiveNavLink on scroll and page load
    window.addEventListener('scroll', setActiveNavLink);
    setActiveNavLink(); // Set active link on initial load

    // Old smooth scroll logic removed (moved to top)




    // (Removed old mismatched selectors for language dropdown)


    const scrollArrow = document.querySelector('.scroll-down-btn');

    if (scrollArrow) {
        scrollArrow.addEventListener('click', function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute('href'));
            const headerOffset = document.querySelector('header')?.offsetHeight || 0;

            if (target) {
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
                const scrollToPosition = targetPosition - headerOffset + 100;

                const start = window.scrollY;
                const distance = scrollToPosition - start;
                const duration = 1500;
                let startTime = null;

                function scrollStep(currentTime) {
                    if (!startTime) startTime = currentTime;
                    const timeElapsed = currentTime - startTime;
                    const progress = Math.min(timeElapsed / duration, 1);
                    const ease = 1 - Math.pow(1 - progress, 3);
                    window.scrollTo(0, start + distance * ease);

                    if (progress < 1) {
                        requestAnimationFrame(scrollStep);
                    }
                }

                requestAnimationFrame(scrollStep);
            }
        });
    }

    // ========== Story and Intern Video Popup ==========
    // The stories object is now handled dynamically inside updateDynamicContent
    const storyPopup = document.getElementById("storyPopup");
    const closeStory = document.getElementById("closeStory");
    const storyVideo = document.getElementById("storyVideo");
    const storyText = document.getElementById("storyText");
    const speedSelect = document.getElementById("speed");

    // Click listeners are added in updateDynamicContent
    // DEFINE GLOBAL HANDLERS (Fix for undefined error)
    window.handleKnowMoreClick = function () {
        const storyPopup = document.getElementById("storyPopup");
        const storyText = document.getElementById("storyText");
        const popupTitle = document.getElementById("popupTitle");
        const storyVideo = document.getElementById("storyVideo");

        if (!storyPopup) return;

        // Get active index from global sync
        const index = window.wishSliderActiveIndex || 0;
        const story = window.wishStories ? window.wishStories[index] : null;

        if (story) {
            if (storyText) storyText.innerHTML = story.fullText;
            if (popupTitle) popupTitle.innerHTML = story.title;
            if (storyVideo) {
                storyVideo.src = story.video;
                storyVideo.poster = story.poster || "";
                storyVideo.load();
                storyVideo.play().catch(e => console.log("Auto-play prevented", e));
            }
            storyPopup.style.display = "flex";
            document.body.style.overflow = "hidden";

            // Pause slider background auto-play
            if (window.stopAutoPlay) window.stopAutoPlay();
        }
    };

    // New Manual Handler for Vertical Stack
    window.openStoryManual = function (index) {
        const storyPopup = document.getElementById("storyPopup");
        const storyText = document.getElementById("storyText");
        const popupTitle = document.getElementById("popupTitle");
        const storyVideo = document.getElementById("storyVideo");

        if (!storyPopup) return;

        // Fallback data if window.wishStories is missing (matches HTML order)
        const fallbackStories = [
            { title: "15 Years One Mission: Save Lives", fullText: "For over 15 years, we have organized blood donation drives...", video: "videos/donation.mp4" },
            { title: "One Kindness A Month", fullText: "Our 'One Kindness A Month' initiative encourages our team...", video: "videos/donation.mp4" },
            { title: "A New Year, A Gift of Love", fullText: "As we welcome the New Year, we share love...", video: "videos/donation.mp4" }
        ];

        const stories = (window.wishStories && window.wishStories.length > 0) ? window.wishStories : fallbackStories;

        // Safety check index
        if (index < 0 || index >= stories.length) index = 0;

        const story = stories[index];

        if (story) {
            if (storyText) storyText.innerHTML = story.fullText || story.desc || "";
            if (popupTitle) popupTitle.innerHTML = story.title;
            if (storyVideo) {
                let vidSrc = story.video || "";
                storyVideo.src = vidSrc;
                storyVideo.poster = story.poster || "";
                storyVideo.load();
                storyVideo.play().catch(e => console.log("Auto-play prevented", e));
            }
            storyPopup.style.display = "flex";
            document.body.style.overflow = "hidden";
        }
    };

    window.closeWishStory = function () {
        const storyPopup = document.getElementById("storyPopup");
        const storyVideo = document.getElementById("storyVideo");

        if (storyPopup) storyPopup.style.display = "none";
        document.body.style.overflow = "";

        if (storyVideo) {
            storyVideo.pause();
            storyVideo.currentTime = 0;
            storyVideo.src = "";
        }

        // Resume slider
        if (window.startAutoPlay) window.startAutoPlay();
    };

    if (closeStory) {
        closeStory.addEventListener("click", () => {
            window.closeWishStory();
        });
    }

    if (speedSelect) {
        speedSelect.addEventListener("change", (e) => {
            storyVideo.playbackRate = parseFloat(e.target.value);
        });
    }

    if (storyPopup) {
        storyPopup.addEventListener('click', (e) => {
            if (e.target === storyPopup) {
                closeStory.click();
            }
        });
    }

    // ========== Service Card Expand ==========
    const serviceCards = document.querySelectorAll(".service-card");

    serviceCards.forEach((card) => {
        card.addEventListener("click", (e) => {
            if (e.target.closest("a, button, input, textarea, select")) return;

            const content = card.querySelector(".card-content");
            const toggleBtn = card.querySelector(".toggle-btn");
            const isOpen = content.classList.contains("open");

            if (isOpen) {
                content.classList.remove("open");
                toggleBtn.classList.remove("rotate");
                content.style.display = "none";
            } else {
                content.classList.add("open");
                toggleBtn.classList.add("rotate");
                content.style.display = "block";
            }
        });
    });


    // ========== CV Upload Functionality (Mobile & Desktop) ==========

    // Global Success Modal Elements (Shared)
    const successModal = document.getElementById("successModal");
    const closeSuccessBtn = document.getElementById("closeSuccess");
    const successOkBtn = document.getElementById("successOkBtn");

    function closeSuccessModal() {
        if (successModal) successModal.classList.add("hidden");
        if (successModal) successModal.classList.remove("flex");
    }

    if (closeSuccessBtn) closeSuccessBtn.addEventListener("click", closeSuccessModal);
    if (successOkBtn) successOkBtn.addEventListener("click", closeSuccessModal);
    if (successModal) {
        successModal.addEventListener("click", (e) => {
            if (e.target === successModal) closeSuccessModal();
        });
    }

    // Reusable setup function
    function setupCVForm(formId, inputId, labelId) {
        const joinForm = document.getElementById(formId);
        const cvInput = document.getElementById(inputId);
        const fileChosenSpan = document.getElementById(labelId);

        if (joinForm && cvInput && fileChosenSpan) {
            // When a file is selected
            cvInput.addEventListener("change", () => {
                if (cvInput.files.length > 0) {
                    fileChosenSpan.textContent = cvInput.files[0].name;
                    fileChosenSpan.classList.remove("text-gray-500", "italic");
                    fileChosenSpan.classList.add("text-blue-600", "font-medium");
                    fileChosenSpan.removeAttribute("data-i18n");
                } else {
                    fileChosenSpan.textContent = "No File Chosen";
                    fileChosenSpan.classList.add("text-gray-500", "italic");
                    fileChosenSpan.classList.remove("text-blue-600", "font-medium");
                    fileChosenSpan.setAttribute("data-i18n", "join.no_file_chosen");
                    loadLanguage(currentLang);
                }
            });

            // On form submit
            joinForm.addEventListener("submit", function (e) {
                e.preventDefault();

                const formData = new FormData(joinForm);

                // Real backend submission:
                const submitBtn = joinForm.querySelector('button[type="submit"]');
                // Store original text
                if (!submitBtn.getAttribute('data-original-text')) {
                    submitBtn.setAttribute('data-original-text', submitBtn.innerHTML);
                }
                const originalBtnText = submitBtn.getAttribute('data-original-text');

                submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;

                // Real Backend Submission
                fetch("submit_cv.php", {
                    method: "POST",
                    body: formData
                })
                    .then(response => {
                        if (response.ok) {
                            return response.text();
                        } else {
                            throw new Error("Server error");
                        }
                    })
                    .then(data => {
                        if (successModal) {
                            successModal.classList.remove("hidden");
                            successModal.classList.add("flex");
                        }
                        joinForm.reset();
                        // Reset file label
                        fileChosenSpan.textContent = "No File Chosen";
                        fileChosenSpan.classList.add("text-gray-500", "italic");
                        fileChosenSpan.classList.remove("text-blue-600", "font-medium");
                        fileChosenSpan.setAttribute("data-i18n", "join.no_file_chosen");
                    })
                    .catch(error => {
                        console.error("Error:", error);
                        alert("There was a problem submitting your application. Please ensure you uploaded a valid file (PDF/DOC) and try again.");
                    })
                    .finally(() => {
                        // Restore button state
                        submitBtn.disabled = false;
                        loadLanguage(currentLang);
                    });
            });
        }
    }

    // Initialize both forms
    setupCVForm("joinForm", "cv_upload", "file-chosen");              // Desktop
    setupCVForm("joinFormMobile", "cv_upload_mobile", "file-chosen-mobile"); // Mobile


    const menuToggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    // ========== Life at Wish Group (Manual Slider) ==========
    const eventTabs = document.querySelectorAll(".event-tab");
    const eventContainer = document.getElementById("events-container");
    const eventPrevBtn = document.getElementById("eventPrev");
    const eventNextBtn = document.getElementById("eventNext");

    // Modal Elements for Events
    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("modalImg");
    const modalDesc = document.getElementById("modalDesc");
    const modalClose = document.getElementById("modalClose");
    const modalPrev = document.getElementById("modalPrev");
    const modalNext = document.getElementById("modalNext");

    let eventImages = [
        // Fallback / Initial Data (Will be overwritten by API if available)
        // Charity
        { src: "images/charity_1.jpg", category: "charity", desc: "Charity Event" },
        { src: "images/charity_2.jpg", category: "charity", desc: "Charity Event" },
        { src: "images/charity_3.jpg", category: "charity", desc: "Charity Event" },
        { src: "images/charity_4.jpg", category: "charity", desc: "Charity Event" },
        { src: "images/charity_5.jpg", category: "charity", desc: "Charity Event" },
        // Celebration
        { src: "images/WishDinner.jpg", category: "celebration", desc: "Wish Annual Dinner" },
        { src: "images/WishDinner1.jpg", category: "celebration", desc: "Wish Annual Dinner" },
        { src: "images/WishDinner2.jpg", category: "celebration", desc: "Wish Annual Dinner" },
        { src: "images/Gratitude.jpg", category: "celebration", desc: "Wish Annual Dinner" },
        // Team
        { src: "images/team_1.jpg", category: "team", desc: "Pickleball" },
        { src: "images/team_2.jpg", category: "team", desc: "Bowling Day" },
        { src: "images/team_3.jpg", category: "team", desc: "Diving Trip" },
        { src: "images/team_4.jpg", category: "team", desc: "Pickleball" },
        { src: "images/team_5.jpg", category: "team", desc: "Outdoor Activities" },
        // Training
        { src: "images/training_1.jpg", category: "training", desc: "Professional Training" },
        { src: "images/training_2.jpg", category: "training", desc: "Workshop Session" },
        { src: "images/training_3.jpg", category: "training", desc: "Guest Speaker" },
        { src: "images/training_4.jpg", category: "training", desc: "Skills Development" },
        { src: "images/training_5.jpg", category: "training", desc: "Learn, Laugh & Level Up" },
    ];

    // FETCH DYNAMIC EVENTS
    fetch('get_events.php')
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data) && data.length > 0) {
                console.log("Loaded dynamic events:", data.length);
                eventImages = data;
                // Re-render current category if already rendered, or wait for init
                const activeTab = document.querySelector(".event-tab.bg-indigo-100");
                if (activeTab) {
                    renderEvents(activeTab.getAttribute("data-category"));
                } else {
                    renderEvents('charity');
                }
            }
        })
        .catch(err => console.warn("Could not load dynamic events, using fallback.", err));

    let currentEventImages = [];
    let currentModalIndex = 0;

    // ===============================================
    // FIGMA-STYLE INFINITE SCROLL (Synchronous 1:1 Drag)
    // ===============================================

    let isDragging = false;
    let startX;
    let scrollLeft;
    let velX = 0;
    let momentumID;

    // Configuration
    const AUTO_SCROLL_SPEED = 0.3; // Speed of auto-loop

    function renderEvents(category) {
        if (!eventContainer) return;

        // 1. Fade Out
        eventContainer.style.transition = "opacity 0.2s ease-out";
        eventContainer.style.opacity = "0";

        // 2. Wait for fade out, then swap
        setTimeout(() => {
            eventContainer.innerHTML = "";

            // Setup Container
            eventContainer.style.scrollBehavior = 'auto';
            eventContainer.classList.remove('snap-x', 'snap-mandatory', 'scroll-smooth', 'cursor-default');
            eventContainer.classList.add('cursor-grab');

            currentEventImages = eventImages.filter(img => img.category === category);

            if (currentEventImages.length === 0) {
                eventContainer.style.opacity = "1";
                return;
            }

            // Render 3 Sets: [Clone A] [Original] [Clone B]
            const renderSet = (isClone) => {
                currentEventImages.forEach((imgData, index) => {
                    const wrapper = document.createElement("div");
                    // Optimized for Mobile: 
                    // 1. w-[70vw]: Fixed 70% viewport width.
                    // 2. aspect-[4/3]: Height scales with width (responsive).
                    // 3. No shadow on mobile (performance).
                    wrapper.className = "event-item w-[70vw] md:w-[350px] aspect-[4/3] md:aspect-auto md:h-[250px] shrink-0 rounded-2xl overflow-hidden md:shadow-md relative group select-none bg-white ease-linear";

                    wrapper.addEventListener("click", (e) => {
                        if (didDrag) {
                            e.preventDefault();
                            e.stopPropagation();
                            return;
                        }
                        openEventModal(index);
                    });

                    const img = document.createElement("img");
                    img.src = imgData.src;
                    img.alt = imgData.desc;
                    img.draggable = false;
                    img.className = "w-full h-full object-cover pointer-events-none";

                    wrapper.appendChild(img);
                    eventContainer.appendChild(wrapper);
                });
            };

            renderSet(true);
            renderSet(false);
            renderSet(true);

            // Center Loop Position & Fade In
            setTimeout(() => {
                if (eventContainer.scrollWidth > 0) {
                    const singleSetWidth = eventContainer.scrollWidth / 3;
                    eventContainer.scrollLeft = singleSetWidth;

                    // Sync Float Tracker
                    preciseScroll = singleSetWidth;

                    updateScale();
                    startAutoLoop();

                    // 3. Fade In
                    eventContainer.style.opacity = "1";
                }
            }, 50);

        }, 200); // Wait for fade out
    }

    // Scroll Logic
    function checkInfiniteScroll() {
        if (!eventContainer) return;

        let scrollLeft = eventContainer.scrollLeft;
        const totalWidth = eventContainer.scrollWidth;
        const setWidth = totalWidth / 3;

        // Loop Jump Logic
        if (scrollLeft < 50) {
            scrollLeft += setWidth;
            eventContainer.scrollLeft = scrollLeft;
            preciseScroll = scrollLeft; // SYNC FLOAT TRACKER
        }
        else if (scrollLeft > (setWidth * 2) + 100) {
            scrollLeft -= setWidth;
            eventContainer.scrollLeft = scrollLeft;
            preciseScroll = scrollLeft; // SYNC FLOAT TRACKER
        }
    }

    // Batched Read/Write + NO OPACITY logic
    function updateScale() {
        if (!eventContainer) return;

        const center = eventContainer.scrollLeft + (eventContainer.offsetWidth / 2);
        const items = Array.from(eventContainer.children);

        // 1. BATCH READ PHASE
        const updates = items.map(item => {
            const itemCenter = item.offsetLeft + (item.offsetWidth / 2);
            const dist = Math.abs(center - itemCenter);
            return { item, dist };
        });

        // 2. BATCH WRITE PHASE
        const maxDist = 450;
        updates.forEach(({ item, dist }) => {
            let scale = 0.85; // Default small
            let zIndex = "1";

            if (dist < maxDist) {
                const ratio = 1 - (dist / maxDist);
                scale = 0.85 + (0.25 * ratio); // Range: 0.85 -> 1.1
                scale = Math.max(0.85, Math.min(1.1, scale));

                if (scale > 1.05) zIndex = "10";
            }

            item.style.transform = `scale(${scale})`;
            item.style.zIndex = zIndex;
            item.style.opacity = "1"; // User requested NO BLUR
        });
    }

    // --- AUTO LOOP ENGINE ---
    let autoLoopID;
    let isPaused = false;
    let didDrag = false; // Track if a drag occurred to prevent click
    let resumeTimer = null; // Timer for touch-based auto-resume
    // CRITICAL: Track float position because scrollLeft rounds to integer
    let preciseScroll = 0;

    if (eventContainer) {

        const autoLoop = () => {
            if (!isPaused && !isDragging) {
                preciseScroll += AUTO_SCROLL_SPEED;
                eventContainer.scrollLeft = preciseScroll;
            } else {
                // Manual Control (Drag/Swipe/Wheel) active or Paused
                // Sync our tracker to the ACTUAL DOM position so we resume smoothly
                preciseScroll = eventContainer.scrollLeft;
            }

            // Always check infinite boundaries and scale, even when manually scrolling
            checkInfiniteScroll();
            updateScale();

            autoLoopID = requestAnimationFrame(autoLoop);
        };

        window.startAutoLoop = () => {
            if (autoLoopID) cancelAnimationFrame(autoLoopID);
            // Sync initialized position
            preciseScroll = eventContainer.scrollLeft;
            autoLoopID = requestAnimationFrame(autoLoop);
        };

        const stopResumeTimer = () => {
            if (resumeTimer) clearTimeout(resumeTimer);
            resumeTimer = null;
        };

        const startResumeTimer = () => {
            stopResumeTimer();
            resumeTimer = setTimeout(() => {
                isPaused = false;
            }, 2000); // Wait 2s before resuming (Mobile only)
        };


        // --- DESKTOP: MOUSE EVENTS (Instant Pause/Resume) ---
        eventContainer.addEventListener('mouseenter', () => {
            stopResumeTimer(); // Cancel any pending mobile resume
            isPaused = true;
        });

        eventContainer.addEventListener('mouseleave', () => {
            isDragging = false;
            stopResumeTimer();
            isPaused = false; // Desktop resumes immediately on leave
            eventContainer.classList.remove('cursor-grabbing');
            eventContainer.classList.add('cursor-grab');
        });

        eventContainer.addEventListener('mousedown', (e) => {
            isDragging = true;
            isPaused = true;
            didDrag = false;
            stopResumeTimer();
            eventContainer.classList.add('cursor-grabbing');
            eventContainer.classList.remove('cursor-grab');
            startX = e.pageX - eventContainer.offsetLeft;
            scrollLeft = eventContainer.scrollLeft;
        });

        eventContainer.addEventListener('mouseup', () => {
            isDragging = false;
            // IMPORTANT: Do NOT force isPaused=true here. 
            // If inside, mouseenter handles it. If outside, mouseleave handled it.
            // This prevents "drag out and get stuck" bug.
            eventContainer.classList.remove('cursor-grabbing');
            eventContainer.classList.add('cursor-grab');
        });


        // --- MOBILE: TOUCH EVENTS (Delayed Resume for Momentum) ---
        eventContainer.addEventListener('touchstart', () => {
            stopResumeTimer();
            isPaused = true;
        }, { passive: true });

        eventContainer.addEventListener('touchmove', () => {
            stopResumeTimer();
            isPaused = true;
        }, { passive: true });

        eventContainer.addEventListener('touchend', () => {
            // Mobile Interaction ended -> Start Timer
            startResumeTimer();
        });

        eventContainer.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            e.preventDefault(); // Prevent text selection

            const x = e.pageX - eventContainer.offsetLeft;
            const walk = (x - startX) * 2; // Speed multiplier (2x fast)

            if (Math.abs(walk) > 5) {
                didDrag = true; // Mark as drag if moved significantly
            }

            eventContainer.scrollLeft = scrollLeft - walk;
        });
    }

    // Tab Click Handling
    // eventTabs is already defined above
    if (eventTabs.length > 0) {
        eventTabs.forEach(tab => {
            tab.addEventListener("click", () => {
                // Reset active styles
                eventTabs.forEach(t => {
                    // Remove Active
                    t.classList.remove("bg-blue-50", "text-blue-900", "border-blue-100");
                    // Add Inactive
                    t.classList.add("bg-white", "text-slate-500", "border-slate-100");
                });

                // Set active
                // Remove Inactive
                tab.classList.remove("bg-white", "text-slate-500", "border-slate-100");
                // Add Active
                tab.classList.add("bg-blue-50", "text-blue-900", "border-blue-100");

                renderEvents(tab.getAttribute("data-category"));
            });
        });

        // Initial render (Charity) - Trigger click safely
        const firstTab = eventTabs[0];
        if (firstTab && !firstTab.classList.contains('bg-blue-50')) {
            // If not already active (HTML might set it), click it
            firstTab.click();
        } else if (firstTab) {
            // If manual class set in HTML, just render
            renderEvents(firstTab.getAttribute("data-category"));
        }
    }

    // Manual Navigation Arrows
    if (eventPrevBtn && eventNextBtn && eventContainer) {
        eventPrevBtn.addEventListener("click", () => {
            eventContainer.scrollBy({ left: -300, behavior: "smooth" });
        });
        eventNextBtn.addEventListener("click", () => {
            eventContainer.scrollBy({ left: 300, behavior: "smooth" });
        });
    }

    // Modal Logic
    function openEventModal(index) {
        if (!modal) return;
        currentModalIndex = index;
        updateModalContent();
        modal.style.display = "flex";
        document.body.style.overflow = "hidden"; // Prevent background scroll
    }

    function updateModalContent() {
        if (!currentEventImages[currentModalIndex]) return;
        const data = currentEventImages[currentModalIndex];
        modalImg.src = data.src;
        modalDesc.textContent = data.desc;
    }

    function closeEventModal() {
        if (modal) {
            modal.style.display = "none";
            document.body.style.overflow = "";
        }
    }

    function nextEventModal() {
        currentModalIndex = (currentModalIndex + 1) % currentEventImages.length;
        updateModalContent();
    }

    function prevEventModal() {
        currentModalIndex = (currentModalIndex - 1 + currentEventImages.length) % currentEventImages.length;
        updateModalContent();
    }

    if (modalClose) modalClose.addEventListener("click", closeEventModal);
    if (modalNext) modalNext.addEventListener("click", (e) => { e.stopPropagation(); nextEventModal(); });
    if (modalPrev) modalPrev.addEventListener("click", (e) => { e.stopPropagation(); prevEventModal(); });

    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeEventModal();
        });
    }


    // Preloader Logic
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            // Optional: Ensure it stays for at least a moment (e.g. 500ms) to see the animation
            setTimeout(() => {
                preloader.classList.add('loaded');
                // Remove from DOM after transition
                setTimeout(() => {
                    preloader.remove();
                }, 500);
            }, 800);
        }
    });



    // ========== Contact Form Submission ==========
    const contactForm = document.getElementById("contactForm");
    const categorySelect = document.getElementById("category");
    const otherInput = document.getElementById("otherCategoryInput");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            // Basic Validation - Fix selectors to use form scope since IDs don't exist
            const name = contactForm.querySelector('[name="name"]').value.trim();
            const email = contactForm.querySelector('[name="email"]').value.trim();
            const phone = contactForm.querySelector('[name="phone"]').value.trim();
            const category = contactForm.querySelector('[name="category"]').value;

            if (!name || !email || !phone || !category) {
                alert("Please fill in all required fields.");
                return;
            }

            // Email format validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            const formData = new FormData(contactForm);

            // Real backend submission:
            const submitBtn = contactForm.querySelector('button[type="submit"]');

            // Store original text
            if (!submitBtn.getAttribute('data-original-text')) {
                submitBtn.setAttribute('data-original-text', submitBtn.innerHTML);
            }
            const originalBtnText = submitBtn.getAttribute('data-original-text');

            submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            // Real Backend Submission
            fetch("submit_contact.php", {
                method: "POST",
                body: formData
            })
                .then(response => {
                    if (response.ok) {
                        return response.text();
                    } else {
                        throw new Error("Server error");
                    }
                })
                .then(data => {
                    // Show Success Modal
                    if (successModal) {
                        successModal.classList.remove("hidden");
                        successModal.classList.add("flex");
                    }
                    contactForm.reset();
                    if (otherInput) otherInput.style.display = "none";
                })
                .catch(error => {
                    console.error("Error:", error);
                    alert("There was an problem sending your message. Please try again.");
                })
                .finally(() => {
                    // Restore button state
                    submitBtn.disabled = false;
                    loadLanguage(currentLang);
                });
        });
    }


    if (categorySelect) {
        categorySelect.addEventListener("change", function () {
            if (this.value === "other") {
                otherInput.style.display = "block";
            } else {
                otherInput.style.display = "none";
                // The next line ensures the "other" input is cleared if another category is selected
                otherInput.value = "";
            }
        });
    }

    // Make sure to call updateDynamicContent on initial load as well
    // It's already called from inside loadLanguage, but this is good practice
    // to ensure all parts of the page are correctly initialized.
    loadLanguage(currentLang);

    // Backup Event Listener (Triple Redundancy)
    // DELEGATION: Listen on document for the new ID
    document.addEventListener("click", function (e) {
        const target = e.target.closest("#wishSliderMainBtn");
        if (target) {
            console.log("Delegated click detected on #wishSliderMainBtn");
            e.preventDefault();
            e.stopPropagation(); // Stop bubbling to prevent interference
            window.handleKnowMoreClick();
        }

        // DELEGATION: Close Popup Button
        const closeBtn = e.target.closest("#closeStory");
        if (closeBtn) {
            console.log("Delegated click on #closeStory");
            e.preventDefault();
            window.closeWishStory();
        }

        // DELEGATION: Background Click (Click not on content)
        const popup = e.target.closest("#storyPopup");
        // If clicked on popup container but NOT on inner content (which would bubble up)
        // We check if the actual *target* is the popup background itself.
        if (e.target.id === "storyPopup") {
            console.log("Delegated click on popup background");
            window.closeWishStory();
        }
    });

    // ========== Floating Action Menu Logic ==========
    const floatingWrapper = document.getElementById("floatingWrapper");
    const floatingToggle = document.getElementById("floatingToggle");
    const floatingMenu = document.getElementById("floatingMenu");
    const floatingToggleIcon = document.getElementById("floatingToggleIcon");

    // Scroll Visibility (Applied to the Wrapper)
    function toggleFloatingWrapper() {
        if (!floatingWrapper) return;

        // If set to always visible (e.g., on contact page), skip hiding logic
        const isAlwaysVisible = floatingWrapper.getAttribute("data-always-visible") === "true";

        if (isAlwaysVisible || window.scrollY > 300) {
            // Only toggle visibility, keep wrapper pointer-events-none so it doesn't block clicks
            floatingWrapper.classList.remove("opacity-0", "translate-y-10");
        } else {
            floatingWrapper.classList.add("opacity-0", "translate-y-10");
            // Also close menu when hiding
            if (floatingMenu) {
                floatingMenu.classList.add("opacity-0", "translate-y-4", "scale-95", "pointer-events-none");
                floatingMenu.classList.remove("pointer-events-auto");
                // Reset icon to headset
                if (floatingToggleIcon) {
                    floatingToggleIcon.classList.remove("fa-xmark");
                    floatingToggleIcon.classList.add("fa-headset");
                }
            }
        }
    }

    if (floatingWrapper) {
        window.addEventListener("scroll", toggleFloatingWrapper);
    }

    // Toggle Click Logic (Mobile)
    // Toggle Click Logic (Mobile) - Global Function for Robustness
    window.toggleMobileMenu = function () {
        console.log("Global Toggle Fired");

        // Ensure elements exist
        const menu = document.getElementById("floatingMenu");
        const icon = document.getElementById("floatingToggleIcon");

        if (!menu || !icon) {
            console.error("Menu or Icon not found in toggle function");
            return;
        }

        const isHidden = menu.classList.contains("opacity-0");

        if (isHidden) {
            // Expanding: Show menu
            console.log("Opening Menu");
            menu.classList.remove("opacity-0", "translate-y-4", "scale-95", "pointer-events-none");
            menu.classList.add("pointer-events-auto");
            // Swap icon to X
            icon.classList.remove("fa-headset");
            icon.classList.add("fa-xmark");
        } else {
            // Collapsing: Hide menu
            console.log("Closing Menu");
            menu.classList.add("opacity-0", "translate-y-4", "scale-95", "pointer-events-none");
            menu.classList.remove("pointer-events-auto");
            // Swap icon back to headset
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-headset");
        }
    };
    // ========== Mobile Footer Accordion Logic ==========
    const accordionToggles = document.querySelectorAll(".accordion-toggle");

    accordionToggles.forEach(toggle => {
        toggle.addEventListener("click", () => {
            // 1. Toggle Content Visibility
            const content = toggle.nextElementSibling;
            content.classList.toggle("hidden");

            // 2. Rotate Icon
            const icon = toggle.querySelector("i");
            if (icon) {
                if (content.classList.contains("hidden")) {
                    icon.style.transform = "rotate(0deg)";
                } else {
                    icon.style.transform = "rotate(180deg)";
                }
            }
        });
    });

});

// ==========================================
// PRELOADER & SCROLL LOCK LOGIC
// ==========================================
window.addEventListener('load', function () {
    const preloader = document.getElementById('preloader');
    const body = document.body;

    // Optional: Minimum display time or wait for load
    setTimeout(() => {
        if (preloader) {
            preloader.classList.add('loaded');
        }
        // Unlock scroll
        document.documentElement.classList.remove('overflow-hidden'); // Unlock HTML
        body.classList.remove('overflow-hidden'); // Unlock Body
        body.classList.remove('no-scroll'); // specific to privacy.html legacy
    }, 500); // 0.5s delay for smooth transition
    // Resume Slider Auto-Play
    /* if (window.startAutoPlay) { // Optional if you have this function
         window.startAutoPlay();
    } */
});

/* ==========================================
   NAVIGATION ACTIVE STATE & SCROLLSPY
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');

    function getSections() {
        // Only needed for index page scrollspy
        return Array.from(document.querySelectorAll('section'));
    }

    function setActiveNav() {
        const scrollY = window.pageYOffset;
        const windowHeight = window.innerHeight;
        const docHeight = document.body.offsetHeight;
        let currentSectionId = '';

        // ---------------------------------------------------------
        // 1. Determine Current Section / State
        // ---------------------------------------------------------

        // A. Global Bottom Check
        if ((scrollY + windowHeight) >= (docHeight - 100)) {
            currentSectionId = 'find-us';
        }
        else {
            // B. Page Specific Checks
            if (window.location.pathname.includes('contact.html')) {
                currentSectionId = 'contact-page-default';
            }
            else {
                // Index Page Scrollspy
                const sections = getSections();
                const triggerPoint = 120;

                sections.forEach(section => {
                    const rect = section.getBoundingClientRect();
                    if (rect.top <= triggerPoint && rect.bottom > triggerPoint) {
                        currentSectionId = section.getAttribute('id');
                    }
                });
            }
        }

        // ---------------------------------------------------------
        // 2. Apply Active Classes (Strict Single Match)
        // ---------------------------------------------------------
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (!href) return;

            const hashPart = href.includes('#') ? href.split('#')[1] : null;
            let shouldBeActive = false;

            // Rule 1: Bottom Force (Find Us) - EXCLUSIVE
            if (currentSectionId === 'find-us') {
                if (hashPart === 'find-us') shouldBeActive = true;
            }
            // Rule 2: Contact Page Default
            else if (currentSectionId === 'contact-page-default') {
                // Only highlight Contact Us if NOT forced to bottom
                // But wait, if we are here, we are NOT at bottom (checked in block 1)
                if (href.includes('contact.html')) shouldBeActive = true;
            }
            // Rule 3: Regular Sections
            else if (currentSectionId) {
                // Direct ID match
                if (hashPart === currentSectionId) {
                    shouldBeActive = true;
                }
                // Special: Join Us -> Contact mapping
                else if (currentSectionId === 'join' && link.dataset.formState === 'join') {
                    shouldBeActive = true;
                }
            }
            // Rule 4: Top of Page -> Home (Index only)
            else if (!currentSectionId && (href === 'index.html#top' || href === '#top' || href === 'index.html' || href === './')) {
                // Optional: shouldBeActive = true;
            }

            if (shouldBeActive) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', setActiveNav);
    setActiveNav();
    window.addEventListener('resize', setActiveNav);

    navLinks.forEach(link => {
        link.addEventListener('click', () => setTimeout(setActiveNav, 50));
    });

    // ========== WISH STORIES FAN STACK LOGIC ==========
    const stackCards = document.querySelectorAll('.wish-card');
    let autoRotateTimer = null;
    let stackOffset = 0;
    let isStackRotating = false;

    function startAutoRotation() {
        if (autoRotateTimer) clearTimeout(autoRotateTimer);

        // Reset all bars (disable transition to snap back)
        stackCards.forEach(card => {
            const bar = card.querySelector('.wish-progress-bar');
            if (bar) {
                bar.style.transition = 'none';
                bar.style.width = '0%';
            }
        });

        // 2. Animate front card
        const frontCard = stackCards[stackOffset];
        if (frontCard) {
            const bar = frontCard.querySelector('.wish-progress-bar');
            console.log("Animating bar:", bar); // DEBUG LOG
            if (bar) {
                // Force reflow and ensure transition applies
                requestAnimationFrame(() => {
                    // Double RAF to ensure browser painted the 0% state
                    requestAnimationFrame(() => {
                        bar.style.transition = 'width 5000ms linear';
                        bar.style.width = '100%';
                    });
                });
            } else {
                console.error("Progress bar not found in card:", frontCard);
            }
        }

        // 3. Set timer for next rotation
        autoRotateTimer = setTimeout(() => {
            // Auto rotate to right (natural flow)
            if (!isStackRotating) {
                isStackRotating = true;
                if (frontCard) frontCard.classList.add('sliding-out-right');

                setTimeout(() => {
                    stackOffset = (stackOffset + 1 + stackCards.length) % stackCards.length;
                    window.updateStackVisuals();
                    isStackRotating = false;

                    // Cleanup previous card classes after it's moved to back
                    if (frontCard) frontCard.classList.remove('sliding-out-left', 'sliding-out-right');
                }, 300);
            }
        }, 5000); // 5000ms to match animation duration
    }

    window.updateStackVisuals = function () {
        if (!stackCards.length) return;

        stackCards.forEach((card, i) => {
            // Remove existing position classes
            card.classList.remove('pos-front', 'pos-left', 'pos-right');

            // Calculate virtual position (0, 1, 2) based on offset
            let vPos = (i - stackOffset + stackCards.length) % stackCards.length;

            if (vPos === 0) card.classList.add('pos-front');
            else if (vPos === 1) card.classList.add('pos-left');
            else if (vPos === 2) card.classList.add('pos-right');
        });

        startAutoRotation();
    };

    window.rotateStack = function (e) {
        if (isStackRotating) return;

        // Manual interaction resets timer
        if (autoRotateTimer) clearTimeout(autoRotateTimer);

        isStackRotating = true;

        // 1. Determine direction based on click position
        let direction = 'right';
        if (e && e.currentTarget) {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            if (x < rect.width / 2) {
                direction = 'left';
            }
        }

        // 2. Find front card
        const frontCard = stackCards[stackOffset];

        // 3. Add sliding class
        const slideClass = direction === 'left' ? 'sliding-out-left' : 'sliding-out-right';
        frontCard.classList.add(slideClass);

        // 4. After short delay, cycle the positions
        setTimeout(() => {
            stackOffset = (stackOffset + (direction === 'left' ? -1 : 1) + stackCards.length) % stackCards.length;
            window.updateStackVisuals();
        }, 300);

        // 5. Cleanup
        setTimeout(() => {
            frontCard.classList.remove('sliding-out-left', 'sliding-out-right');
            isStackRotating = false;
        }, 600);
    };

    // --- Wish Video Modal Logic ---
    window.openWishVideo = function (videoUrl, event) {
        if (event) {
            event.stopPropagation(); // CRITICAL: Prevents card from rotating!
        }

        // Pause rotation
        if (autoRotateTimer) clearTimeout(autoRotateTimer);

        const modal = document.getElementById('wishVideoModal');
        const player = document.getElementById('wishVideoPlayer');
        const content = modal.querySelector('.modal-content');

        if (!modal || !player || !content) return;

        // Set video source
        player.src = videoUrl;
        player.load();

        // Show modal
        modal.classList.remove('hidden');
        modal.classList.add('flex');

        // Trigger animation
        setTimeout(() => {
            modal.querySelector('.absolute.inset-0').classList.remove('opacity-0');
            content.classList.remove('scale-95', 'opacity-0');
            content.classList.add('scale-100', 'opacity-100');
            player.play();
        }, 10);
    };

    window.closeWishVideo = function () {
        const modal = document.getElementById('wishVideoModal');
        const player = document.getElementById('wishVideoPlayer');
        const content = modal.querySelector('.modal-content');

        if (!modal || !player || !content) return;

        // Animate out
        content.classList.remove('scale-100', 'opacity-100');
        content.classList.add('scale-95', 'opacity-0');
        modal.querySelector('.absolute.inset-0').classList.add('opacity-0');

        player.pause();

        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            player.src = ""; // Clear source

            // Resume rotation
            startAutoRotation();
        }, 300);
    };

    // Initialize
    if (stackCards.length) {
        window.updateStackVisuals();
    }
});
