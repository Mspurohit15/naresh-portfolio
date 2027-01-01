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
    "Full-stack software engineer in Berlin with 3+ years of experience in Angular, C#/ASP.NET Core and Azure. Built a scheduling product with a small team, used by about 30 companies and 700+ stores. Open to roles in Germany and across Europe.",
};

export const proof = [
  { value: "~30", label: "companies run their shifts on Scheduler, the product I built with my team" },
  { value: "700+", label: "stores planning staff with it" },
  { value: "300+", label: "stores switched POS provider through the layer I built, without data loss" },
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
  team?: string[]; // built together, not owned alone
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
      "I built this product with a small team, from the first commit to daily use by about 30 companies, and owned roughly half of its frontend and backend.",
    meta: [
      { label: "Role", value: "Full-stack engineer" },
      { label: "Company", value: "Veloxcore" },
      { label: "Used by", value: "~30 companies, 700+ stores" },
    ],
    problem: [
      "Retail managers have to plan shifts, labour hours and labour cost against sales that change every week. Several people edit the same plan, and the sales figures sit in a separate point-of-sale system.",
    ],
    team: [
      "Recurring shifts, employee availability, time off and shift trading",
      "The SQL Server tables behind schedules, employees and stores",
      "Architecture and product workflow decisions",
    ],
    owned: [
      "Roughly half of the Angular frontend and the C#/.NET backend, including about 50 REST APIs",
      "The sales forecasting engine that helps managers match staffing to demand",
      "The integration with the Infor and Micros point-of-sale systems",
      "A login conflict system for credential changes across linked accounts",
      "Shared UI components, their inputs and their usage docs",
      "Checking logs after releases and fixing production problems",
    ],
    decisions: [
      {
        title: "A layer between us and the POS provider",
        text: "Companies sometimes change their point-of-sale provider. I added a compatibility layer so they can switch without corrupting live scheduling data. More than 300 stores switched without data loss, and the manual fixes to production data ended.",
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
      "A side project with two other developers. I lead the technical design, write the requirements, design the UI and review the code. It is still in development.",
    meta: [
      { label: "Role", value: "Lead, team of three" },
      { label: "Since", value: "April 2025" },
      { label: "Status", value: "In development, not live yet" },
    ],
    problem: [
      "A hotel front desk works with reservations, guests, rooms, housekeeping and money at the same time. Each part has to agree with the others, and a balance that is slightly wrong is still wrong.",
    ],
    owned: [
      "Business requirements and the 200+ user stories made from them",
      "Guiding two developers and managing the work on an Azure DevOps board",
      "Reviewing and merging pull requests",
      "The UI design, including the dashboard",
      "The Angular project setup and the first reservation screens",
      "Backend APIs in Node.js and Express, including reports on occupancy, revenue and guest sources",
      "The design of the billing flow: payment records, invoices, balances and monthly and annual calculations",
    ],
    decisions: [
      {
        title: "Payment flow designed before code",
        text: "I designed how card terminal and cash payments should work with the Elavon gateway: authorise at booking, capture later. This is a design and is not built yet.",
      },
      {
        title: "Every transaction has a clear trail",
        text: "The design sets out how each payment is recorded and how it shows up in bookings, invoices and balances.",
      },
    ],
    result: [
      "Still in development and not used by hotels yet.",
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
    title: "Ownership",
    promise: "I take a feature from the first client talk to daily use.",
    text: "On Scheduler I collected requirements from clients, designed features, built both frontend and backend, and released them. I owned roughly half of the product's code.",
  },
  {
    title: "Responsibility",
    promise: "I look after the team's work, not only my own.",
    text: "I mentored three developers, reviewed their code and planned tasks with them. I was the second technical contact after the team lead.",
  },
  {
    title: "Accountability",
    promise: "My work is not done at the release.",
    text: "I checked the logs in Azure after releases and fixed production problems. When POS changes kept damaging live data, I removed the cause instead of repairing records again.",
  },
  {
    title: "Reliability",
    promise: "I test before customers have to.",
    text: "I checked each user story against its requirements before release and wrote unit tests for the Angular side with Jasmine and Karma.",
  },
  {
    title: "Honesty",
    promise: "I say early what I don't know.",
    text: "On this site you can see which tools I used daily, which I used in real projects and which I only know from small ones.",
  },
  {
    title: "Learning",
    promise: "I close gaps myself.",
    text: "I moved to Berlin and am learning German. I build small products of my own to try new tools, like the language app TriLingo.",
  },
];

export const jobs = [
  {
    title: "Software Engineer (Full-Stack)",
    org: "Veloxcore Pvt Ltd, Ahmedabad, India",
    date: "July 2023 – April 2026",
    points: [
      "Built Scheduler with the team, from first commit to production use by about 30 companies and 700+ stores.",
      "Built reports, C# APIs and database work for sales-and-labor. Together with Scheduler it supports 4,000+ stores.",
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
    title: "Basics",
    items: ["React", "Next.js", "Python"],
  },
];

export const hiringFacts = [
  { label: "Based in", value: "Berlin, Germany" },
  { label: "Where I can work", value: "Anywhere in Germany or elsewhere in Europe. Ready to relocate." },
  { label: "Roles", value: "Permanent full-stack, backend or Angular roles" },
  { label: "Work permit", value: "German work permit" },
  { label: "Start", value: "Immediately, no notice period" },
  { label: "Languages", value: "English (fluent), German (learning, B1), Hindi (native)" },
];
