// All text on the site and in the CV comes from this file.

export const site = {
  url: "https://purohit-naresh-xi.vercel.app",
  name: "Naresh Kumar Purohit",
  role: "Full-Stack Software Engineer",
  email: "nareshkumarpurohit7890@gmail.com",
  linkedin: "https://www.linkedin.com/in/nareshpurohit7890/",
  github: "https://github.com/Mspurohit15",
  cv: "/Naresh_Purohit_CV.pdf",
  description:
    "Full-stack software engineer in Berlin with 3+ years of experience in Angular, C#/ASP.NET Core and Azure. Co-built a scheduling product used by about 30 companies and 700+ stores.",
};

export const proof = [
  { value: "~30", label: "companies run their shifts on Scheduler, the product I co-built" },
  { value: "700+", label: "stores planning staff with it" },
  { value: "~50", label: "REST APIs I owned in its C#/.NET backend" },
  { value: "400+", label: "user stories across three Veloxcore applications" },
];

export type CaseStudy = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  meta: { label: string; value: string }[];
  problem: string[];
  owned: string[];
  decisions: { title: string; text: string }[];
  result: string[];
  learned: string;
  stack: string[];
};

export const cases: CaseStudy[] = [
  {
    slug: "scheduler",
    title: "Scheduler",
    kind: "Workforce scheduling for retail",
    summary:
      "I co-built this product from the first commit to daily use by about 30 companies, and owned roughly half of its frontend and backend.",
    meta: [
      { label: "Role", value: "Full-stack engineer, co-builder" },
      { label: "Company", value: "Veloxcore" },
      { label: "Used by", value: "~30 companies, 700+ stores" },
    ],
    problem: [
      "Retail managers have to plan shifts, labour hours and labour cost against sales that change every week. Several people edit the same plan, and the sales figures sit in a separate point-of-sale system.",
    ],
    owned: [
      "Roughly half of the Angular frontend and the C#/.NET backend, including about 50 REST APIs",
      "The sales forecasting engine that helps managers match staffing to demand",
      "The integration with the Infor and Micros point-of-sale systems",
      "Shared UI components, their inputs and their usage docs",
      "Checking logs after releases and fixing production problems",
    ],
    decisions: [
      {
        title: "A layer between us and the POS provider",
        text: "Companies sometimes change their point-of-sale provider. I added a compatibility layer so they can switch without corrupting live scheduling data. That ended the manual fixes to production data.",
      },
      {
        title: "One workspace for three applications",
        text: "Scheduler, sales-and-labor and ix-admin live in one Nx workspace. Shared libraries hold the common components, so one change reaches all three applications.",
      },
      {
        title: "Forecasts a manager can follow",
        text: "The engine uses rules and averages on past sales, written in SQL and C#. It is not machine learning, and the numbers can be traced back to the sales behind them.",
      },
      {
        title: "Live updates with SignalR",
        text: "Several managers can work on a schedule at once, and everyone sees the same data.",
      },
    ],
    result: [
      "In production with about 30 companies, 700+ stores and thousands of active users.",
      "Client companies set up their own store rules, roles, permissions and POS provider.",
    ],
    learned: "Watch the real work first. Start small, then improve.",
    stack: ["Angular", "TypeScript", "RxJS", "Nx", "C#", "ASP.NET Core", "EF Core", "SQL Server", "SignalR", "Azure"],
  },
  {
    slug: "voice-assistant",
    title: "AI voice assistant",
    kind: "OpenAI feature inside Scheduler",
    summary:
      "Managers say what should change in the schedule. The assistant drafts the change, and nothing is saved until the manager approves it.",
    meta: [
      { label: "Role", value: "Built the feature" },
      { label: "Company", value: "Veloxcore" },
      { label: "Used by", value: "Store managers, live with customers" },
    ],
    problem: [
      "Changing a schedule takes many small steps on a screen. Saying the change out loud is faster, but an AI that misunderstands one name or one day could change the wrong person's shift.",
    ],
    owned: [
      "Turning spoken instructions into create, edit and delete actions on shifts",
      "The prompts and the connection to the OpenAI API",
      "The approval step that summarises every detected change",
    ],
    decisions: [
      {
        title: "The manager has the last word",
        text: "The assistant never writes to the schedule by itself. It shows a summary of the changes it understood, and the manager approves or rejects them.",
      },
      {
        title: "A small set of actions",
        text: "Create, edit and delete a shift. Each instruction has to end in one of these, which makes the summary short and easy to check.",
      },
    ],
    result: ["Went live with customers and was used by real store managers."],
    learned: "People must stay in control of automation.",
    stack: ["OpenAI API", "Prompt engineering", "C#", "ASP.NET Core", "Angular"],
  },
  {
    slug: "hotelease",
    title: "HotelEase",
    kind: "Property management for US hotels",
    summary:
      "A side project with two other developers. I lead the technical design, write the requirements and work on the backend and its financial features.",
    meta: [
      { label: "Role", value: "Lead, team of three" },
      { label: "Since", value: "April 2025" },
      { label: "Scope", value: "200+ user stories" },
    ],
    problem: [
      "A hotel front desk works with reservations, guests, rooms, housekeeping and money at the same time. Each part has to agree with the others, and a balance that is slightly wrong is still wrong.",
    ],
    owned: [
      "Business requirements and the 200+ user stories made from them",
      "Guiding two developers and deciding how features should work",
      "Backend APIs in Node.js and Express, and database operations",
      "Payment records, invoices, balances and monthly and annual calculations",
    ],
    decisions: [
      {
        title: "Payment flow designed before code",
        text: "I designed how card terminal and cash payments are recorded with the Elavon gateway: authorise at booking, capture later. The design covers how each transaction shows up in bookings, invoices and balances.",
      },
      {
        title: "Checking the money by hand",
        text: "Totals and balances did not match at one point. I compared both sides by hand until I found where they split.",
      },
    ],
    result: [
      "Modules for reservations, guests, room availability, housekeeping and room blocking, described in 200+ user stories.",
    ],
    learned: "Design the data first. The screens can change later, but wrong data follows you everywhere.",
    stack: ["Angular", "Angular Material", "Tailwind CSS", "Node.js", "Express", "SQL Server"],
  },
];

export const liveProjects = [
  {
    title: "TriLingo",
    href: "https://trilingolearning.vercel.app/",
    image: "/work/trilingo.jpg",
    text: "A language app for English, German and Hindi. Enter an English sentence to get translations, pronunciation and grammar from an AI model.",
    stack: "Next.js, LLM API",
  },
  {
    title: "De Smet Super Deluxe Inn & Suites",
    href: "https://desmetsuperdeluxe.com/",
    image: "/work/desmet.jpg",
    text: "Website for a hotel in De Smet, with rooms, services, a gallery and things to do nearby.",
    stack: "HTML, CSS, JavaScript, Bootstrap",
  },
  {
    title: "Mitchell Liquor & Wine",
    href: "https://mitchellliquorwine.com/",
    image: "/work/mitchell.jpg",
    text: "Website for a liquor and wine store, with a product collection and an about page.",
    stack: "HTML, CSS, JavaScript, Bootstrap",
  },
];

export const principles = [
  {
    title: "I own it to the end",
    text: "I collected requirements directly from clients, designed the feature, built both sides and checked the logs in Azure after the release. Done means it works for the person using it.",
  },
  {
    title: "I fix the cause",
    text: "When switching POS providers kept damaging live data, I built a compatibility layer instead of repairing records again. The manual fixes stopped.",
  },
  {
    title: "I test before others have to",
    text: "I checked each user story against its requirements before release, and wrote unit tests for the Angular side with Jasmine and Karma.",
  },
  {
    title: "I help the team move",
    text: "I mentored three developers, onboarded new ones and was the second technical contact after the team lead. I also wrote docs for the components we shared.",
  },
  {
    title: "I say what is true",
    text: "If I don't know something, I say so early. On this site you can see what I use daily and what I have only used in small projects.",
  },
  {
    title: "I keep learning",
    text: "I moved to Berlin and am learning German, now at B1. I build small products of my own to try new tools.",
  },
];

export const jobs = [
  {
    title: "Software Engineer (Full-Stack)",
    org: "Veloxcore Pvt Ltd, Ahmedabad, India",
    date: "July 2023 – April 2026",
    points: [
      "Co-built Scheduler from first commit to production use by about 30 companies and 700+ stores.",
      "Built the AI voice assistant, the sales forecasting engine and the Infor and Micros POS integrations.",
      "Set up an Angular Nx workspace for three applications with shared libraries.",
      "Mentored three developers through code reviews, task planning and help with complex modules.",
      "Released through Azure DevOps CI/CD to Azure App Services.",
    ],
  },
  {
    title: "Software Engineering Intern",
    org: "Veloxcore Pvt Ltd, Ahmedabad, India",
    date: "January 2023 – July 2023",
    points: [
      "Internship project: a full-stack e-commerce application with product management, cart and checkout.",
      "Built the REST APIs in ASP.NET and the responsive Angular frontend, with EF Core and SQL Server.",
    ],
  },
  {
    title: "Entrepreneurship and Startup Lead",
    org: "IDE Club, Government Engineering College, Gandhinagar",
    date: "June 2021 – June 2022",
    points: ["Ran workshops for 100+ students and organised events with industry experts and faculty."],
  },
  {
    title: "B.E. in Computer Engineering",
    org: "Government Engineering College, Gandhinagar",
    date: "May 2019 – June 2023",
    points: ["CGPA 8.22 out of 10."],
  },
];

export const skills = [
  {
    title: "Daily work at Veloxcore",
    items: ["Angular", "TypeScript", "RxJS", "C#", "ASP.NET Core", "EF Core", "SQL Server", "REST APIs", "SignalR", "Azure", "Azure DevOps", "Nx"],
  },
  {
    title: "Used in real projects",
    items: ["Node.js", "Express", "OpenAI API", "Azure Functions", "Azure Service Bus", "Elasticsearch", "OAuth 2.0 and JWT", "Tailwind CSS", "Jasmine and Karma"],
  },
  {
    title: "Small projects and basics",
    items: ["React", "Next.js", "Python"],
  },
];

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "German", level: "Learning (B1)" },
  { name: "Hindi", level: "Native" },
];
