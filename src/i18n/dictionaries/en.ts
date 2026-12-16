import type { Dictionary } from "./types";

const en: Dictionary = {
  meta: {
    title: "Nguyen Thi Bao Trang – Marketing Executive & Social Content",
    description:
      "Portfolio of Nguyen Thi Bao Trang: final-year Marketing student at HUIT working in social content, copywriting and short-form video. Open to Marketing Fresher roles in Ho Chi Minh City.",
    keywords: [
      "Nguyen Thi Bao Trang",
      "Bao Trang marketing",
      "marketing portfolio",
      "social content",
      "content creator Ho Chi Minh City",
      "marketing fresher",
      "copywriting",
      "short video editing",
    ],
  },
  nav: {
    about: "About",
    experience: "Experience",
    skills: "Skills",
    activities: "Activities",
    contact: "Contact",
    menu: "Open menu",
    close: "Close menu",
    language: "Change language",
    skip: "Skip to main content",
  },
  hero: {
    greeting: "Hi, I'm",
    name: "Bao Trang",
    role: "Marketing Executive focused on social content",
    intro:
      "I come up with ideas, write copy, and shoot and edit short videos for social media. The first promotional campaign I worked on at Hi Wagyu brought in about 100 million VND in 7 days.",
    status: "Open to Marketing Fresher roles",
    ctaPrimary: "Get in touch",
    ctaCv: "Download CV (PDF)",
    stories: ["Content ideas", "Short-form video", "Events for 5,000 guests"],
    photoAlt: "Portrait of Nguyen Thi Bao Trang",
  },
  about: {
    title: "About",
    body:
      "I'm an enthusiastic, proactive final-year Marketing student. I communicate well, think creatively, and understand how digital platforms work, from content creation to current trends. I'd like to contribute to brand communication, social media, agency and influencer collaborations, and campaign execution while building practical marketing skills in a professional team.",
    education: {
      title: "Education",
      major: "Major in Marketing",
      school: "Ho Chi Minh City University of Industry and Trade",
      faculty: "Faculty of Commerce",
      period: "2023 – 2027",
      gpaLabel: "Current GPA",
      gpa: "3.24 / 4",
    },
    facts: [
      { value: "~100M VND", label: "revenue in 7 days from the first promotional campaign" },
      { value: "4,000+", label: "guests at the Student Welcome Gala I helped run" },
      { value: "675", label: "TOEIC score" },
    ],
  },
  experience: {
    title: "Work experience",
    items: [
      {
        role: "Marketing Intern",
        org: "Hi Wagyu Co., Ltd",
        period: "02/2026 – 08/2026",
        start: "2026-02",
        highlight: { value: "~100M VND", label: "revenue in 7 days" },
        points: [
          "Ideated and developed content (copywriting, imagery, short videos) for the company's social media platforms.",
          "Contributed ideas and supported the execution of promotional programs, generating about 100 million VND in revenue within 7 days for the company's first promotional campaign.",
          "Captured photos, recorded videos and did basic post-production for communication campaigns.",
        ],
      },
      {
        role: "Dance Choreographer",
        org: "XUNG KICH Club",
        period: "09/2023 – 12/2025",
        start: "2023-09",
        points: [
          "Developed ideas and created visual and video content for club events with over 500 participants.",
          "Worked with the media team to keep social media engagement up and respond to comments and messages.",
          "Wrote social media content and did basic photo and video editing.",
          "Contributed creative ideas for the club's programs and events.",
          "Supported the management and coordination of the Student Welcome Gala (about 4,000–5,000 attendees) featuring well-known singers, DJs and producers.",
        ],
      },
    ],
  },
  research: {
    title: "Research project",
    role: "Secretary",
    period: "07/2025 – 06/2026",
    topic:
      "The impact of electronic word of mouth (eWOM) on brand awareness of green technology car brand SM among Gen Z in Ho Chi Minh City",
    points: [
      "Analyzed how eWOM influences brand awareness and proposed effective communication solutions.",
      "Analyzed data with SPSS and Excel, wrote scientific reports, and practiced teamwork and critical thinking.",
    ],
  },
  skills: {
    title: "Skills",
    groups: [
      {
        name: "Professional",
        items: [
          { name: "Research & content planning", detail: "Market research and content strategy development" },
          { name: "SEO & analytics", detail: "Semrush, Google Keyword Planner, Google Trends. On-page and off-page SEO principles and basic optimization" },
          { name: "Design & video editing", detail: "Canva and CapCut for creative design and short social video editing" },
          { name: "Office suites", detail: "Google Workspace (Docs, Forms, Sheets) and Microsoft Office (Word, PowerPoint, Excel)" },
        ],
      },
      {
        name: "Soft skills",
        items: [
          { name: "Content creation mindset" },
          { name: "Strong communication, confident at events and on camera" },
          { name: "Teamwork, proactive and responsible" },
          { name: "Time management under high pressure" },
          { name: "Fast learner with a growth mindset" },
        ],
      },
    ],
  },
  certificates: {
    title: "Certificates",
    items: [
      { date: "09/2026", name: "TOEIC 675" },
      { date: "10/2025", name: "Advanced Information Technology Certificate" },
      { date: "06/2025", name: "Basic Information Technology Certificate" },
    ],
  },
  activities: {
    title: "Activities",
    items: [
      {
        name: "Member, XUNG KICH Club: Spring Volunteering & Mid-Autumn Festival of Love",
        detail: "Organized fundraising and charity events and delivered gifts to families in need in local communities.",
      },
      {
        name: "Dance performances",
        detail: "Performed at university events including the Freshmen Welcome Gala, the Green Summer Campaign and other school festivals.",
      },
    ],
  },
  interests: {
    title: "Interests",
    items: ["Dancing", "Traveling", "Movies and game shows", "Photo and video editing"],
  },
  contact: {
    title: "Let's work together",
    body: "I'm looking for a Marketing Fresher role and happy to talk about content, social media or campaign projects.",
    email: "baotrang.vn205@gmail.com",
    phone: "+84 849 510 205",
    location: "Tan Phu District, Ho Chi Minh City",
    emailLabel: "Email",
    phoneLabel: "Phone",
    locationLabel: "Based in",
    copy: "Copy email",
    copied: "Copied",
  },
  footer: { rights: "Nguyen Thi Bao Trang", backToTop: "Back to top" },
};

export default en;
