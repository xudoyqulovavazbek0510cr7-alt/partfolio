import youtubeImg from "../assets/projects/youtube-clone.jpg";
import youtubeImg2 from "../assets/projects/youtube-2.jpg";
import youtubeImg3 from "../assets/projects/youtube-3.jpg";
import taskManagerImg from "../assets/projects/task-manager.png";
import taskManagerImg2 from "../assets/projects/task-2.png";
import taskManagerImg3 from "../assets/projects/task-3.png";
import nutrifitImg from "../assets/projects/nutrifit.jpg";
import nutrifitImg2 from "../assets/projects/nutrifit-2.png";
import nutrifitImg3 from "../assets/projects/nutrifit-3.png";
import expenseImg from "../assets/projects/expense-tracker.png";
import expenseImg2 from "../assets/projects/expense-2.png";
import expenseImg3 from "../assets/projects/expense-3.jpg";
import sardorImg from "../assets/clients/sardor.jpg";
import dilshodImg from "../assets/clients/dilshod.jpg";
import nilufarImg from "../assets/clients/nilufar.jpg";
import azizbekImg from "../assets/clients/azizbek.jpg";
import malikaImg from "../assets/clients/malika.jpg";
import sofiaImg from "../assets/clients/sofia.jpg";

export const PROFILE = {
  brand: "Xudoyqulov.Dev",
  firstName: "AVAZBEK",
  fullName: "Avazbek Xudoyqulov",
  tagline:
    "I craft bold, high-performance web experiences & interactive digital products for modern brands 🚀",
  terminalPrompt: "xudoyqulov-dev:~$",
  bio: `Hi! I'm Avazbek Xudoyqulov, a Frontend Developer specializing in building modern websites and functional bots. Using HTML, CSS, JavaScript, React, and Tailwind CSS, I craft responsive, fast, and user-friendly interfaces that work seamlessly across all devices. I also develop bots to automate various processes and integrate Google services and APIs into projects. My main goal is to turn any idea into a high-quality, visually appealing, and effective digital solution.`,
  email: "xudoyqulovavazbek0510cr7@gmail.com",
  telegram: "https://t.me/Avazbek_xudoyqulov",
  telegramHandle: "@Avazbek_xudoyqulov",
  phone: "+998 90 000 00 00",
  socials: [
    { label: "Telegram", href: "https://t.me/Avazbek_xudoyqulov" },
    { label: "YouTube", href: "https://youtube.com/@Xudoyqulov-Dev" },
    {
      label: "Instagram",
      href: "https://instagram.com/xudoyqulovavazbek0510cr7",
    },
    {
      label: "GitHub",
      href: "https://github.com/xudoyqulovavazbek0510cr7-alt",
    },
  ],
};

export const SERVICES = [
  {
    index: "01",
    title: "FRONTEND WEB DEVELOPMENT",
    description:
      "Modern, responsive, and fast websites crafted with HTML, CSS, JavaScript, React, and Tailwind CSS — built to work seamlessly across every device.",
  },
  {
    index: "02",
    title: "BOTS & AUTOMATION",
    description:
      "Functional bots designed to automate daily tasks, streamline workflows, handle user requests, and save time for businesses and creators.",
  },
  {
    index: "03",
    title: "GOOGLE SERVICES & API INTEGRATION",
    description:
      "Seamless integration of Google services, spreadsheets, forms, and third-party APIs to turn static interfaces into effective digital solutions.",
  },
];

export const PROJECTS = [
  {
    index: "01",
    eyebrow: "VIDEO PLATFORM",
    title: "YouTube Clone — Video & Shorts Platform",
    image: youtubeImg,
    imageTop: youtubeImg2,
    imageBottom: youtubeImg3,
    bottomPos: "center top",
    description:
      "Uzbek-localized YouTube clone powered by the real YouTube API with unlimited live videos, Shorts carousel, search & voice controls, and dark/light theme toggle.",
    url: "https://youtube-clone-52ct.vercel.app",
    tags: ["YouTube API", "Dark/Light Toggle", "Shorts Feed"],
    statTop: { label: "YOUTUBE API", value: "∞ LIVE" },
    statBottom: { label: "EXPERIENCE", value: "REAL FEED" },
    theme: {
      main: "linear-gradient(135deg, #0f0f0f 0%, #3f0a0a 52%, #dc2626 100%)",
      top: "linear-gradient(135deg, #18181b 0%, #27272a 60%, #ef4444 100%)",
      bottom: "linear-gradient(135deg, #09090b 0%, #450a0a 60%, #b91c1c 100%)",
      accent: "#ff4444",
      code: "stream.feed({ shorts: true, theme: 'dark' });",
    },
  },
  {
    index: "02",
    eyebrow: "PRODUCTIVITY APP",
    title: "Task Manager — Daily Planner & Pomodoro",
    image: taskManagerImg,
    imageTop: taskManagerImg2,
    imageBottom: taskManagerImg3,
    bottomPos: "center top",
    description:
      "Personal productivity dashboard with quick task entry, #1 Daily Goal, auto-saving notes, Pomodoro focus timer, habit tracker, and reports.",
    url: "https://reja-wep-sayti.vercel.app",
    tags: ["Task Planner", "Pomodoro Timer", "Habit Tracker"],
    statTop: { label: "FOCUS TIMER", value: "25:00 MIN" },
    statBottom: { label: "DAILY FLOW", value: "HABITS" },
    theme: {
      main: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 52%, #2563eb 100%)",
      top: "linear-gradient(135deg, #1e293b 0%, #0284c7 100%)",
      bottom: "linear-gradient(135deg, #1e293b 0%, #d97706 100%)",
      accent: "#60a5fa",
      code: "focus.start({ pomodoro: '25:00', goal: '#1' });",
    },
  },
  {
    index: "03",
    eyebrow: "AI HEALTH & NUTRITION",
    title: "NutriFit — Aqlli Taomlanish Tizimi",
    image: nutrifitImg,
    imageTop: nutrifitImg2,
    imageBottom: nutrifitImg3,
    bottomPos: "center center",
    description:
      "AI-powered nutrition and meal-planning platform with calorie/BMI targets, 200+ budget-tiered recipes, AI food scanner, and live analytics.",
    url: "https://nutrifit-ohbz.vercel.app",
    tags: ["AI Nutrition", "200+ Recipes", "Live Analytics"],
    statTop: { label: "DATABASE", value: "200+ RECIPES" },
    statBottom: { label: "ACTIVE NOW", value: "242 USERS" },
    theme: {
      main: "linear-gradient(135deg, #0f0a1e 0%, #4c1d95 48%, #10b981 100%)",
      top: "linear-gradient(135deg, #064e3b 0%, #10b981 100%)",
      bottom: "linear-gradient(135deg, #1e1b4b 0%, #7c3aed 100%)",
      accent: "#34d399",
      code: "nutrifit.scan({ recipes: 200, ai: true });",
    },
  },
  {
    index: "04",
    eyebrow: "FINANCE & ANALYTICS",
    title: "Expense Tracker — Shaxsiy Moliya",
    image: expenseImg,
    imageTop: expenseImg2,
    imageBottom: expenseImg3,
    bottomPos: "center center",
    description:
      "Modern personal finance app with interactive 3D stacked card showcase, Uzcard/Humo quick entries, multi-currency conversion, and savings goals.",
    url: "https://expense-tracker-loiha.vercel.app",
    tags: ["3D Card Stack", "Multi-Currency", "Finance Tracker"],
    statTop: { label: "CURRENCIES", value: "UZS • USD" },
    statBottom: { label: "NET BALANCE", value: "+38.4%" },
    theme: {
      main: "linear-gradient(135deg, #0f172a 0%, #0369a1 52%, #0284c7 100%)",
      top: "linear-gradient(135deg, #064e3b 0%, #059669 100%)",
      bottom: "linear-gradient(135deg, #450a0a 0%, #dc2626 100%)",
      accent: "#38bdf8",
      code: "wallet.convert(['UZS', 'USD', 'RUB']);",
    },
  },
];

export const TESTIMONIALS_ROW_1 = [
  {
    initials: "DC",
    avatar: sardorImg,
    color: "linear-gradient(135deg, #8b5cf6, #ec4899)",
    quote:
      "Avazbek delivered our landing page faster than expected, with animations and mobile responsiveness that immediately boosted our conversions.",
    name: "Daniel Carter",
    company: "Founder, Brightline Digital",
  },
  {
    initials: "HS",
    avatar: nilufarImg,
    color: "linear-gradient(135deg, #f59e0b, #ef4444)",
    quote:
      "The dark glassmorphic redesign gave our brand a completely new identity. Clients literally mention the website on every call.",
    name: "Hana Sato",
    company: "Creative Director, Studio K",
  },
  {
    initials: "RM",
    avatar: dilshodImg,
    color: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    quote:
      "Working with Xudoyqulov felt effortless from start to finish. Clean code, sharp visual taste, and zero missed deadlines across the launch.",
    name: "Ryan Mitchell",
    company: "Product Lead, FinFlow",
  },
];

export const TESTIMONIALS_ROW_2 = [
  {
    initials: "CB",
    avatar: malikaImg,
    color: "linear-gradient(135deg, #ec4899, #8b5cf6)",
    quote:
      "Rebuilding our store from scratch in React cut load times in half. The transition layouts are smooth, reliable, and built to scale.",
    name: "Claire Bennett",
    company: "CEO, ModaLine",
  },
  {
    initials: "LM",
    avatar: azizbekImg,
    color: "linear-gradient(135deg, #3b82f6, #6366f1)",
    quote:
      "The automated Telegram workflow and Google API integrations saved our team hours every week. Rock-solid execution from day one.",
    name: "Lucas Meyer",
    company: "Co-Founder, NextGen Labs",
  },
  {
    initials: "SL",
    avatar: sofiaImg,
    color: "linear-gradient(135deg, #10b981, #84cc16)",
    quote:
      "An incredible eye for modern UI and smooth motion. Our refreshed site brought in more client inquiries in two weeks than the whole previous quarter.",
    name: "Sofia Laurent",
    company: "Design Lead, Atelier Nova",
  },
];

export const SHOWCASE_ROW_1 = [
  {
    title: "NEON GRID",
    subtitle: "3D Motion System",
    bg: "linear-gradient(135deg, #3b0764 0%, #9333ea 50%, #ec4899 100%)",
    shape: "orb",
  },
  {
    title: "DARK UI",
    subtitle: "Editorial Layout",
    bg: "linear-gradient(135deg, #09090b 0%, #1e293b 60%, #38bdf8 100%)",
    shape: "grid",
  },
  {
    title: "SPEED 60",
    subtitle: "Smooth Interactions",
    bg: "linear-gradient(135deg, #1a2e05 0%, #4d7c0f 55%, #a3e635 100%)",
    shape: "ring",
  },
  {
    title: "GLASS OS",
    subtitle: "Backdrop System",
    bg: "linear-gradient(135deg, #1e1b4b 0%, #4338ca 55%, #06b6d4 100%)",
    shape: "bars",
  },
  {
    title: "SOLAR",
    subtitle: "Gradient Study",
    bg: "linear-gradient(135deg, #451a03 0%, #ea580c 55%, #facc15 100%)",
    shape: "orb",
  },
  {
    title: "CHROME",
    subtitle: "Monochrome Craft",
    bg: "linear-gradient(135deg, #18181b 0%, #52525b 55%, #e4e4e7 100%)",
    shape: "ring",
  },
];

export const SHOWCASE_ROW_2 = [
  {
    title: "VECTOR",
    subtitle: "Geometric Art",
    bg: "linear-gradient(135deg, #831843 0%, #db2777 55%, #fb923c 100%)",
    shape: "bars",
  },
  {
    title: "CYBER",
    subtitle: "Terminal UI",
    bg: "linear-gradient(135deg, #022c22 0%, #059669 55%, #2dd4bf 100%)",
    shape: "grid",
  },
  {
    title: "AURORA",
    subtitle: "Light & Blur",
    bg: "linear-gradient(135deg, #172554 0%, #2563eb 55%, #c084fc 100%)",
    shape: "orb",
  },
  {
    title: "BRUTAL",
    subtitle: "Bold Typography",
    bg: "linear-gradient(135deg, #27272a 0%, #3f3f46 50%, #f43f5e 100%)",
    shape: "ring",
  },
  {
    title: "FLUX",
    subtitle: "Scroll Parallax",
    bg: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 55%, #f472b6 100%)",
    shape: "bars",
  },
  {
    title: "PULSE",
    subtitle: "Micro Audio",
    bg: "linear-gradient(135deg, #0c4a6e 0%, #0284c7 55%, #a3e635 100%)",
    shape: "grid",
  },
];
