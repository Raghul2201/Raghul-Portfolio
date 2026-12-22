"use strict";

/* =========================================
   1. LANGUAGE TRANSLATIONS
========================================= */

const translations = {
    en: {
        nav: ["Home", "About", "Skills", "Projects", "Internship", "Contact"],

        heroEyebrow: "COMPUTER SCIENCE ENGINEERING",
        heroGreeting: "Hello, I'm",
        roles: [
            "Python Developer",
            "Full-Stack Developer",
            "UI/UX Designer",
            "AI Enthusiast"
        ],
        heroDescription:
            "From Ideas to Intelligent Applications. I explore Artificial Intelligence, software development, and futuristic technology to turn ideas into intelligent applications.",

        exploreWork: "Explore My Work ↗",
        connect: "Let's Connect",

        aboutEyebrow: "GET TO KNOW ME",
        aboutTitle: "About Me",
        aboutSubtitle: "A developer driven by curiosity and continuous learning.",
        journey: "My Journey",
        journey1:
            "I'm a Computer Science Engineering student interested in Python development, full-stack engineering, Artificial Intelligence, and UI/UX design.",
        journey2:
            "I enjoy building useful applications, experimenting with voice assistants, and exploring futuristic interfaces that combine technology with usability.",
        journey3: "Try. Fail. Learn. Repeat.",

        education: "EDUCATION",
        degree: "B.E. Computer Science and Engineering",
        college: "Bharathidasan Engineering College",
        cgpa: "CGPA",

        skillsEyebrow: "MY TOOLKIT",
        skillsTitle: "Technical Skills",
        skillsSubtitle: "Technologies I use while learning and building.",
        intermediate: "Intermediate",
        currentlyLearning: "Currently learning",
        designPrototyping: "Design and prototyping",

        projectsEyebrow: "SELECTED WORK",
        projectsTitle: "Featured Projects",
        projectsSubtitle:
            "Exploring ideas through software and intelligent applications.",

        prototype: "PROTOTYPE",
        development: "IN DEVELOPMENT",
        completed: "COMPLETED",

        jarvisSubtitle: "Personal AI Assistant",
        jarvisDescription:
            "A personal assistant prototype exploring AI-powered question answering, voice interaction, computer automation, and system control.",

        lauraSubtitle: "Siri-Inspired Mobile AI Assistant",
        lauraDescription:
            "A mobile AI assistant concept combining voice interaction, wake-word activation, and a futuristic animated interface.",

        spamTitle: "Email Spam Detection",
        spamSubtitle: "Machine Learning",
        spamDescription:
            "A machine learning model that classifies messages as spam or ham using CountVectorizer and Multinomial Naive Bayes.",

        viewGithub: "View Portfolio on GitHub",
        exploreProject: "Explore Project ↗",

        internshipEyebrow: "PRACTICAL EXPERIENCE",
        internshipTitle: "Internship Experience",
        internshipRole: "Data Science Intern",
        internshipDescription:
            "Completed a data science internship project focused on classifying text messages using machine learning.",
        internshipProject:
            "Email Spam Detection Using Machine Learning",
        internshipDetails:
            "Used text vectorization and a Multinomial Naive Bayes classifier to categorize messages as spam or ham.",

        contactEyebrow: "LET'S BUILD SOMETHING",
        contactTitle: "Get In Touch",
        contactSubtitle:
            "Have a project, opportunity, or interesting idea? Let's connect.",
        contactHeading: "Let's talk",
        contactDescription:
            "I'm interested in software development, AI, and opportunities to learn and collaborate.",

        email: "Email",
        location: "Location",
        name: "Your name",
        emailAddress: "Email address",
        subject: "Subject",
        message: "Message",
        send: "Send Message ↗",
        sending: "Sending...",
        backTop: "Back to top ↑",

        footer: "Designed & Built by RAGHUL V",

        popupHeading: "PROJECT DETAILS",
        popupFeatures: "Features & Direction",

        projects: {
            jarvis: {
                title: "JARVIS — Personal AI Assistant",
                description:
                    "A personal AI assistant prototype designed to explore AI interaction, voice responses, and computer automation.",
                features: [
                    "AI-powered question answering.",
                    "Voice interaction and text-to-speech exploration.",
                    "Opening applications and computer automation.",
                    "System information and control experiments.",
                    "Hand gesture control experiments."
                ],
                technologies:
                    "Technologies: Python, Flask, AI APIs, automation tools."
            },

            laura: {
                title: "LAURA — Mobile AI Assistant",
                description:
                    "A Siri-inspired mobile assistant concept with a laptop-hosted backend and an Android-facing interface.",
                features: [
                    "Voice assistant experience.",
                    "Wake-word activation is under development.",
                    "Futuristic animated assistant interface.",
                    "Planned device-aware commands.",
                    "Future integration of mobile and laptop actions."
                ],
                technologies:
                    "Technologies: Python, Flask, Android interface, voice technologies."
            },

            spam: {
                title: "Email Spam Detection Using Machine Learning",
                description:
                    "A text classification project developed during the Oasis Infobyte Data Science Internship.",
                features: [
                    "Text preprocessing and feature extraction.",
                    "CountVectorizer for converting text into numerical features.",
                    "Multinomial Naive Bayes classification.",
                    "Spam and ham message classification.",
                    "Dataset processing with spam.csv."
                ],
                technologies:
                    "Technologies: Python, Pandas, NumPy, Scikit-learn, Jupyter Notebook."
            }
        }
    },

    ta: {
        nav: [
            "முகப்பு",
            "என்னைப் பற்றி",
            "திறன்கள்",
            "திட்டங்கள்",
            "பயிற்சி",
            "தொடர்பு"
        ],

        heroEyebrow: "கணினி அறிவியல் பொறியியல்",
        heroGreeting: "வணக்கம், நான்",
        roles: [
            "பைதான் டெவலப்பர்",
            "முழுமையான மென்பொருள் உருவாக்குநர்",
            "UI/UX வடிவமைப்பாளர்",
            "செயற்கை நுண்ணறிவு ஆர்வலர்"
        ],
        heroDescription:
            "யோசனைகளிலிருந்து புத்திசாலித்தனமான பயன்பாடுகள் வரை. செயற்கை நுண்ணறிவு, மென்பொருள் உருவாக்கம் மற்றும் நவீன தொழில்நுட்பங்களை ஆராய்ந்து பயனுள்ள பயன்பாடுகளை உருவாக்குகிறேன்.",

        exploreWork: "எனது பணிகளைப் பார்க்கவும் ↗",
        connect: "தொடர்பு கொள்ளலாம்",

        aboutEyebrow: "என்னைப் பற்றி அறியுங்கள்",
        aboutTitle: "என்னைப் பற்றி",
        aboutSubtitle:
            "ஆர்வத்துடனும் தொடர்ச்சியான கற்றலுடனும் செயல்படும் மென்பொருள் உருவாக்குநர்.",
        journey: "எனது பயணம்",
        journey1:
            "நான் கணினி அறிவியல் பொறியியல் மாணவன். பைதான் மென்பொருள் உருவாக்கம், முழுமையான இணைய மேம்பாடு, செயற்கை நுண்ணறிவு மற்றும் UI/UX வடிவமைப்பில் ஆர்வம் கொண்டுள்ளேன்.",
        journey2:
            "பயனுள்ள பயன்பாடுகளை உருவாக்குதல், குரல் உதவியாளர்களை உருவாக்கிப் பார்ப்பது மற்றும் தொழில்நுட்பத்தையும் எளிமையான பயன்பாட்டையும் இணைக்கும் நவீன வடிவமைப்புகளை ஆராய்வது எனக்கு பிடிக்கும்.",
        journey3: "முயற்சி செய். தோல்வியடை. கற்றுக்கொள். மீண்டும் முயற்சி செய்.",

        education: "கல்வி",
        degree: "கணினி அறிவியல் மற்றும் பொறியியல் இளங்கலை",
        college: "பாரதிதாசன் பொறியியல் கல்லூரி",
        cgpa: "மதிப்பெண்",

        skillsEyebrow: "எனது திறன்கள்",
        skillsTitle: "தொழில்நுட்பத் திறன்கள்",
        skillsSubtitle:
            "கற்றல் மற்றும் திட்டங்களை உருவாக்க நான் பயன்படுத்தும் தொழில்நுட்பங்கள்.",
        intermediate: "இடைநிலை",
        currentlyLearning: "தற்போது கற்றுக்கொண்டு இருக்கிறேன்",
        designPrototyping: "வடிவமைப்பு மற்றும் மாதிரி உருவாக்கம்",

        projectsEyebrow: "தேர்ந்தெடுக்கப்பட்ட பணிகள்",
        projectsTitle: "முக்கிய திட்டங்கள்",
        projectsSubtitle:
            "மென்பொருள் மற்றும் புத்திசாலித்தனமான பயன்பாடுகள் மூலம் புதிய யோசனைகளை உருவாக்குதல்.",

        prototype: "முன்மாதிரி",
        development: "உருவாக்கத்தில் உள்ளது",
        completed: "நிறைவு பெற்றது",

        jarvisSubtitle: "தனிப்பட்ட AI உதவியாளர்",
        jarvisDescription:
            "செயற்கை நுண்ணறிவு மூலம் கேள்விகளுக்குப் பதிலளித்தல், குரல் தொடர்பு, கணினி தானியக்கம் மற்றும் கணினி கட்டுப்பாடு போன்றவற்றை ஆராயும் தனிப்பட்ட உதவியாளர் முன்மாதிரி.",

        lauraSubtitle: "Siri போன்ற மொபைல் AI உதவியாளர்",
        lauraDescription:
            "குரல் தொடர்பு, விழிப்பு வார்த்தை செயல்படுத்தல் மற்றும் நவீன அனிமேஷன் இடைமுகம் ஆகியவற்றை இணைக்கும் மொபைல் AI உதவியாளர்.",

        spamTitle: "மின்னஞ்சல் ஸ்பேம் கண்டறிதல்",
        spamSubtitle: "இயந்திரக் கற்றல்",
        spamDescription:
            "CountVectorizer மற்றும் Multinomial Naive Bayes பயன்படுத்தி மின்னஞ்சல்களை ஸ்பேம் அல்லது சாதாரண செய்தி என வகைப்படுத்தும் இயந்திரக் கற்றல் மாதிரி.",

        viewGithub: "GitHub இல் போர்ட்ஃபோலியோவைப் பார்க்கவும்",
        exploreProject: "திட்டத்தைப் பார்க்கவும் ↗",

        internshipEyebrow: "நடைமுறை அனுபவம்",
        internshipTitle: "இன்டர்ன்ஷிப் அனுபவம்",
        internshipRole: "தரவு அறிவியல் பயிற்சியாளர்",
        internshipDescription:
            "இயந்திரக் கற்றலைப் பயன்படுத்தி குறுஞ்செய்திகளை வகைப்படுத்தும் தரவு அறிவியல் பயிற்சித் திட்டத்தை நிறைவு செய்தேன்.",
        internshipProject:
            "இயந்திரக் கற்றல் மூலம் மின்னஞ்சல் ஸ்பேம் கண்டறிதல்",
        internshipDetails:
            "செய்திகளை ஸ்பேம் அல்லது சாதாரண செய்தி என வகைப்படுத்த உரை மாற்றம் மற்றும் Multinomial Naive Bayes வகைப்படுத்தியைப் பயன்படுத்தினேன்.",

        contactEyebrow: "ஒன்றாக உருவாக்குவோம்",
        contactTitle: "தொடர்பு கொள்ளுங்கள்",
        contactSubtitle:
            "உங்களிடம் திட்டம், வேலை வாய்ப்பு அல்லது புதிய யோசனை உள்ளதா? தொடர்பு கொள்ளலாம்.",
        contactHeading: "பேசலாம்",
        contactDescription:
            "மென்பொருள் உருவாக்கம், செயற்கை நுண்ணறிவு மற்றும் புதியவற்றைக் கற்றுக்கொண்டு இணைந்து பணியாற்றுவதில் ஆர்வமாக உள்ளேன்.",

        email: "மின்னஞ்சல்",
        location: "இடம்",
        name: "உங்கள் பெயர்",
        emailAddress: "மின்னஞ்சல் முகவரி",
        subject: "தலைப்பு",
        message: "செய்தி",
        send: "செய்தியை அனுப்பவும் ↗",
        sending: "அனுப்பப்படுகிறது...",
        backTop: "மேலே செல்லவும் ↑",

        footer: "வடிவமைத்து உருவாக்கியது RAGHUL V",

        popupHeading: "திட்ட விவரங்கள்",
        popupFeatures: "அம்சங்கள் மற்றும் செயல்பாடுகள்",

        projects: {
            jarvis: {
                title: "JARVIS — தனிப்பட்ட AI உதவியாளர்",
                description:
                    "செயற்கை நுண்ணறிவு தொடர்பு, குரல் பதில்கள் மற்றும் கணினி தானியக்கத்தை ஆராய்வதற்காக உருவாக்கப்பட்ட தனிப்பட்ட AI உதவியாளர் முன்மாதிரி.",
                features: [
                    "செயற்கை நுண்ணறிவு மூலம் கேள்விகளுக்குப் பதிலளித்தல்.",
                    "குரல் தொடர்பு மற்றும் உரையை குரலாக மாற்றுதல்.",
                    "பயன்பாடுகளைத் திறத்தல் மற்றும் கணினி தானியக்கம்.",
                    "கணினி தகவல் மற்றும் கட்டுப்பாட்டு சோதனைகள்.",
                    "கை அசைவுகள் மூலம் கட்டுப்படுத்தும் சோதனைகள்."
                ],
                technologies:
                    "தொழில்நுட்பங்கள்: Python, Flask, AI APIs மற்றும் தானியக்க கருவிகள்."
            },

            laura: {
                title: "LAURA — மொபைல் AI உதவியாளர்",
                description:
                    "மடிக்கணினியில் இயங்கும் பின்புற அமைப்பு மற்றும் Android இடைமுகத்துடன் உருவாக்கப்படும் Siri போன்ற மொபைல் உதவியாளர்.",
                features: [
                    "குரல் உதவியாளர் அனுபவம்.",
                    "விழிப்பு வார்த்தை செயல்படுத்தல் உருவாக்கத்தில் உள்ளது.",
                    "நவீன அனிமேஷன் உதவியாளர் இடைமுகம்.",
                    "சாதனத்திற்கு ஏற்ற கட்டளைகள்.",
                    "மொபைல் மற்றும் மடிக்கணினி செயல்பாடுகளை இணைத்தல்."
                ],
                technologies:
                    "தொழில்நுட்பங்கள்: Python, Flask, Android இடைமுகம் மற்றும் குரல் தொழில்நுட்பங்கள்."
            },

            spam: {
                title: "இயந்திரக் கற்றல் மூலம் மின்னஞ்சல் ஸ்பேம் கண்டறிதல்",
                description:
                    "Oasis Infobyte தரவு அறிவியல் பயிற்சியின் போது உருவாக்கப்பட்ட உரை வகைப்படுத்தும் திட்டம்.",
                features: [
                    "உரை முன்செயலாக்கம் மற்றும் அம்சங்களைப் பிரித்தெடுத்தல்.",
                    "உரையை எண் அம்சங்களாக மாற்ற CountVectorizer பயன்பாடு.",
                    "Multinomial Naive Bayes வகைப்படுத்தல்.",
                    "ஸ்பேம் மற்றும் சாதாரண செய்திகளை வகைப்படுத்துதல்.",
                    "spam.csv தரவுத்தொகுப்பைச் செயலாக்குதல்."
                ],
                technologies:
                    "தொழில்நுட்பங்கள்: Python, Pandas, NumPy, Scikit-learn மற்றும் Jupyter Notebook."
            }
        }
    }
};


/* =========================================
   2. ELEMENT TRANSLATION
========================================= */

let currentLanguage = "en";

const languageToggle = document.getElementById("languageToggle");

function setText(selector, value) {
    const element = document.querySelector(selector);

    if (element) {
        element.textContent = value;
    }
}

function applyLanguage(language) {
    currentLanguage = language;

    const t = translations[language];

    document.documentElement.lang = language;

    if (languageToggle) {
        languageToggle.textContent =
            language === "en" ? "தமிழ்" : "English";
    }

    const navLinks = document.querySelectorAll(".navbar nav a");

    navLinks.forEach((link, index) => {
        if (t.nav[index]) {
            link.textContent = t.nav[index];
        }
    });

    setText(".hero .eyebrow", t.heroEyebrow);

    const heroHeading = document.querySelector(".hero h1");

    if (heroHeading) {
        heroHeading.innerHTML =
            `${t.heroGreeting} <span class="gradient-text">RAGHUL</span>`;
    }

    setText(".hero-description", t.heroDescription);

    const heroButtons = document.querySelectorAll(".hero-buttons a");

    if (heroButtons[0]) heroButtons[0].textContent = t.exploreWork;
    if (heroButtons[1]) heroButtons[1].textContent = t.connect;

    const heroTags = document.querySelectorAll(".hero-tags span");

    const heroTagsText = language === "en"
        ? ["Python", "Full-Stack Development", "AI / ML", "UI/UX"]
        : ["Python", "முழுமையான இணைய மேம்பாடு", "AI / ML", "UI/UX"];

    heroTags.forEach((tag, index) => {
        if (heroTagsText[index]) tag.textContent = heroTagsText[index];
    });

    setText("#about .section-heading .eyebrow", t.aboutEyebrow);
    setText("#about .section-heading h2", t.aboutTitle);
    setText("#about .section-heading > p:last-child", t.aboutSubtitle);

    const aboutParagraphs = document.querySelectorAll(
        "#about .about-grid article:first-child p"
    );

    if (aboutParagraphs[0]) aboutParagraphs[0].textContent = t.journey1;
    if (aboutParagraphs[1]) aboutParagraphs[1].textContent = t.journey2;
    if (aboutParagraphs[2]) aboutParagraphs[2].textContent = t.journey3;

    setText("#about .about-grid article:first-child h3", t.journey);
    setText("#about .education-card .eyebrow", t.education);
    setText("#about .education-card h3", t.degree);
    setText("#about .education-card > p:not(.eyebrow)", t.college);
    setText(".education-score span", t.cgpa);

    setText("#skills .section-heading .eyebrow", t.skillsEyebrow);
    setText("#skills .section-heading h2", t.skillsTitle);
    setText("#skills .section-heading > p:last-child", t.skillsSubtitle);

    const skillDescriptions = document.querySelectorAll(".skill-card > p");

    skillDescriptions.forEach(element => {
        const english = element.dataset.englishText ||
            element.textContent.trim();

        element.dataset.englishText = english;

        let tamil = english;

        if (english === "Intermediate") tamil = t.intermediate;
        if (english === "Currently learning") tamil = t.currentlyLearning;
        if (english === "Design and prototyping") tamil = t.designPrototyping;
        if (english === "Flask, SQLite, Pandas, NumPy") {
            tamil = "Flask, SQLite, Pandas, NumPy";
        }

        element.textContent = language === "en" ? english : tamil;
    });

    setText("#projects .section-heading .eyebrow", t.projectsEyebrow);
    setText("#projects .section-heading h2", t.projectsTitle);
    setText("#projects .section-heading > p:last-child", t.projectsSubtitle);

    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(card => {
        const status = card.querySelector(".project-status");

        if (status) {
            const englishStatus = status.dataset.englishText ||
                status.textContent.trim();

            status.dataset.englishText = englishStatus;

            if (englishStatus === "PROTOTYPE") {
                status.textContent = language === "en" ? t.prototype : "முன்மாதிரி";
            } else if (englishStatus === "IN DEVELOPMENT") {
                status.textContent = language === "en" ? t.development : "உருவாக்கத்தில் உள்ளது";
            } else if (englishStatus === "COMPLETED") {
                status.textContent = language === "en" ? t.completed : "நிறைவு பெற்றது";
            }
        }
    });

    const projectCardsData = [
        {
            subtitle: t.jarvisSubtitle,
            description: t.jarvisDescription
        },
        {
            subtitle: t.lauraSubtitle,
            description: t.lauraDescription
        },
        {
            subtitle: t.spamSubtitle,
            description: t.spamDescription
        }
    ];

    projectCards.forEach((card, index) => {
        const subtitle = card.querySelector(".project-subtitle");
        const description = card.querySelector(
            "p:not(.project-subtitle)"
        );

        if (subtitle && projectCardsData[index]) {
            subtitle.textContent =
                projectCardsData[index].subtitle;
        }

        if (description && projectCardsData[index]) {
            description.textContent =
                projectCardsData[index].description;
        }

        const button = card.querySelector(".project-details");

        if (button) {
            button.textContent = t.exploreProject;
        }
    });

    const githubLink = document.querySelector(
        ".project-card a[href*='github.com']"
    );

    if (githubLink) {
        githubLink.textContent = t.viewGithub;
    }

    setText("#experience .section-heading .eyebrow", t.internshipEyebrow);
    setText("#experience .section-heading h2", t.internshipTitle);
    setText(".experience-card h3", t.internshipRole);
    setText(".experience-card > p:not(.eyebrow)", t.internshipDescription);
    setText(".experience-card h4", t.internshipProject);

    const experienceParagraphs = document.querySelectorAll(
        ".experience-card > p"
    );

    if (experienceParagraphs.length > 2) {
        experienceParagraphs[2].textContent = t.internshipDetails;
    }

    setText("#contact .section-heading .eyebrow", t.contactEyebrow);
    setText("#contact .section-heading h2", t.contactTitle);
    setText("#contact .section-heading > p:last-child", t.contactSubtitle);

    setText(".contact-info h3", t.contactHeading);
    setText(".contact-info > p", t.contactDescription);

    const contactItems = document.querySelectorAll(".contact-item > span");

    if (contactItems[0]) contactItems[0].textContent = t.email;
    if (contactItems[1]) contactItems[1].textContent = t.location;

    const labels = document.querySelectorAll(".contact-form label");

    labels.forEach(label => {
        const id = label.getAttribute("for");

        const labelMap = {
            name: t.name,
            email: t.emailAddress,
            subject: t.subject,
            message: t.message
        };

        if (labelMap[id]) {
            label.textContent = labelMap[id];
        }
    });

    const submitButton = document.querySelector(
        ".contact-form button[type='submit']"
    );

    if (submitButton && !submitButton.disabled) {
        submitButton.textContent = t.send;
    }

    const footerText = document.querySelector(".footer p");

    if (footerText) {
        footerText.textContent = t.footer;
    }

    setText(".footer > a:last-child", t.backTop);

    setText(".project-dialog > .eyebrow", t.popupHeading);

    const popupHeading = document.querySelector(".project-dialog h3");

    if (popupHeading) {
        popupHeading.textContent = t.popupFeatures;
    }

    updateOpenProject();
}


/* =========================================
   3. TYPING ANIMATION
========================================= */

const typingElement = document.getElementById("typingText");

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;
let typingTimer = null;

function typeRole() {
    if (!typingElement) return;

    const roles = translations[currentLanguage].roles;
    const currentRole = roles[roleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent =
        currentRole.substring(0, characterIndex);

    let delay = deleting ? 40 : 85;

    if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        delay = 1300;
    } else if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 300;
    }

    typingTimer = window.setTimeout(typeRole, delay);
}

function restartTyping() {
    if (!typingElement) return;

    window.clearTimeout(typingTimer);

    roleIndex = 0;
    characterIndex = 0;
    deleting = false;

    typeRole();
}


/* =========================================
   4. PARTICLE BACKGROUND
========================================= */

const canvas = document.getElementById("particles");
const ctx = canvas ? canvas.getContext("2d") : null;

let particles = [];
let mouse = { x: -1000, y: -1000 };
let animationFrame = null;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function resizeCanvas() {
    if (!canvas || !ctx) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);

    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = Math.min(
        90,
        Math.max(25, Math.floor(window.innerWidth / 15))
    );

    particles = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.7 + 0.5
    }));

    drawParticles();
}

function drawParticles() {
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach(particle => {
        if (!reducedMotion) {
            particle.x += particle.vx;
            particle.y += particle.vy;

            if (particle.x < 0 || particle.x > window.innerWidth) {
                particle.vx *= -1;
            }

            if (particle.y < 0 || particle.y > window.innerHeight) {
                particle.vy *= -1;
            }

            const dx = mouse.x - particle.x;
            const dy = mouse.y - particle.y;
            const distance = Math.hypot(dx, dy);

            if (distance < 120 && distance > 0) {
                particle.x -= (dx / distance) * 0.35;
                particle.y -= (dy / distance) * 0.35;
            }
        }

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "rgba(65, 234, 255, 0.65)";
        ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const first = particles[i];
            const second = particles[j];

            const distance = Math.hypot(
                first.x - second.x,
                first.y - second.y
            );

            if (distance < 105) {
                ctx.beginPath();
                ctx.moveTo(first.x, first.y);
                ctx.lineTo(second.x, second.y);

                ctx.strokeStyle =
                    `rgba(65, 234, 255, ${0.13 * (1 - distance / 105)})`;

                ctx.lineWidth = 0.7;
                ctx.stroke();
            }
        }
    }

    if (!reducedMotion) {
        animationFrame = requestAnimationFrame(drawParticles);
    }
}

if (canvas && ctx) {
    window.addEventListener("resize", () => {
        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
        }

        resizeCanvas();
    });

    window.addEventListener("pointermove", event => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
    });

    window.addEventListener("pointerleave", () => {
        mouse.x = -1000;
        mouse.y = -1000;
    });

    resizeCanvas();
}


/* =========================================
   5. SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}


/* =========================================
   6. ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".navbar nav a");

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            navLinks.forEach(link => {
                const isActive =
                    link.getAttribute("href") === `#${entry.target.id}`;

                link.classList.toggle("active", isActive);
            });
        });
    }, {
        rootMargin: "-25% 0px -60% 0px"
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}


/* =========================================
   7. PROJECT POPUPS
========================================= */

let currentProjectKey = null;

const dialog = document.getElementById("projectDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogDescription = document.getElementById("dialogDescription");
const dialogFeatures = document.getElementById("dialogFeatures");
const dialogTech = document.getElementById("dialogTech");
const closeDialogButton = document.getElementById("closeDialog");

function updateOpenProject() {
    if (
        !dialog ||
        !dialog.open ||
        !currentProjectKey
    ) {
        return;
    }

    const project =
        translations[currentLanguage].projects[currentProjectKey];

    if (!project) return;

    dialogTitle.textContent = project.title;
    dialogDescription.textContent = project.description;
    dialogTech.textContent = project.technologies;

    dialogFeatures.replaceChildren();

    project.features.forEach(feature => {
        const item = document.createElement("li");
        item.textContent = feature;
        dialogFeatures.appendChild(item);
    });
}

document.querySelectorAll(".project-details").forEach(button => {
    button.addEventListener("click", () => {
        currentProjectKey = button.dataset.project;

        if (!dialog || !currentProjectKey) return;

        updateOpenProject();

        if (typeof dialog.showModal === "function") {
            dialog.showModal();
        }
    });
});

if (closeDialogButton && dialog) {
    closeDialogButton.addEventListener("click", () => {
        dialog.close();
    });

    dialog.addEventListener("click", event => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
}


/* =========================================
   8. LANGUAGE BUTTON
========================================= */

if (languageToggle) {
    languageToggle.addEventListener("click", () => {
        const nextLanguage =
            currentLanguage === "en" ? "ta" : "en";

        applyLanguage(nextLanguage);
        restartTyping();
    });
}


/* =========================================
   9. CONTACT FORM
========================================= */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", async event => {
        event.preventDefault();

        const submitButton = contactForm.querySelector(
            "button[type='submit']"
        );

        if (!submitButton) return;

        const formData = {
            name: contactForm.elements.name.value.trim(),
            email: contactForm.elements.email.value.trim(),
            subject: contactForm.elements.subject.value.trim(),
            message: contactForm.elements.message.value.trim()
        };

        if (formStatus) {
            formStatus.textContent = "";
            formStatus.className = "form-status";
        }

        submitButton.disabled = true;
        submitButton.textContent =
            translations[currentLanguage].sending;

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to send message."
                );
            }

            if (formStatus) {
    formStatus.textContent = "Message sent successfully!";
    formStatus.classList.add("success");
}

            contactForm.reset();

        } catch (error) {
            if (formStatus) {
                formStatus.textContent =
                    error.message ||
                    "Could not connect to the server. Try again.";

                formStatus.classList.add("error");
            }

        } finally {
            submitButton.disabled = false;
            submitButton.textContent =
                translations[currentLanguage].send;
        }
    });
}


/* =========================================
   10. PLACEHOLDER SOCIAL LINKS
========================================= */

document.querySelectorAll("[data-placeholder-link]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        alert(
            "Replace this placeholder with your actual profile URL " +
            "before publishing your portfolio."
        );
    });
});


/* =========================================
   11. INITIAL LANGUAGE
========================================= */

// English is always the first language when the website opens.
applyLanguage("en");

// Start the typing animation.
if (typingElement) {
    if (reducedMotion) {
        typingElement.textContent =
            translations.en.roles[0];
    } else {
        typeRole();
    }
}