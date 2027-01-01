import type { Metadata } from "next";
import { site } from "@/lib/content";

// Print source for public/Naresh_Purohit_CV.pdf (see README). No phone number, because the file is public.
export const metadata: Metadata = { title: "CV", robots: { index: false } };

const css = `
.cv{width:210mm;min-height:297mm;margin:0 auto;padding:11mm 15mm 9mm;background:#fff;color:#111;font:10.5pt/1.27 "Times New Roman",Georgia,serif}
.cv a{color:#1f4e9e}
.cv header{display:flex;justify-content:space-between;gap:8mm;align-items:center}
.cv header img{width:21mm;height:27mm;object-fit:cover}
.cv h1{font-size:21pt;font-weight:700;line-height:1.1;letter-spacing:0}
.cv .role{color:#1f4e9e;font-size:13pt;font-weight:700;margin:1mm 0}
.cv h2{color:#1f4e9e;font-size:12pt;font-weight:700;letter-spacing:0;border-bottom:.3mm solid #1f4e9e;margin:2.4mm 0 1mm}
.cv .row{display:flex;justify-content:space-between;gap:6mm}
.cv ul{list-style:disc;padding-left:4.5mm}
.cv li{margin-top:.3mm}
`;

const bullets = [
  "Built Scheduler, a workforce-scheduling SaaS, with the team from first commit to production use by ~30 companies and 700+ stores; owned roughly half of the Angular frontend and C#/.NET backend, including ~50 REST APIs.",
  "Developed an AI voice assistant on the OpenAI API that turns spoken instructions into shift create, edit and delete actions, with a summary the manager approves before anything is saved.",
  "Integrated Infor and Micros POS systems and added a compatibility layer that let 300+ stores switch providers without data loss, ending manual production-data fixes.",
  "Built a sales forecasting engine on past sales to match staffing with demand.",
  "Set up an Angular 14+ Nx workspace for three applications with shared libraries for reusable components.",
  "Released through Azure DevOps CI/CD to Azure App Services, checked logs after releases and fixed production problems.",
  "Mentored a team of 3 developers through code reviews, task planning and guidance on complex modules; second technical point of contact after the Team Lead.",
  "Gathered requirements directly with clients and tested each user story before release; 400+ user stories delivered.",
  "Internship project: full-stack e-commerce application with product management, cart and checkout.",
];

const skills = [
  ["Frontend", "Angular, TypeScript, JavaScript, RxJS, HTML5, CSS3, Tailwind CSS, Material UI, Nx, React.js (basics)"],
  ["Backend", "C#, ASP.NET Core, ASP.NET Web API, EF Core, LINQ, SignalR, Node.js/Express, REST APIs, OAuth 2.0, JWT"],
  ["Data and cloud", "SQL Server, MySQL, Elasticsearch, Azure (Functions, App Services, Service Bus), Azure DevOps"],
  ["AI and testing", "OpenAI API integration, prompt engineering, GitHub Copilot, Jasmine, Karma"],
];

export default function CV() {
  return (
    <main className="cv">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header>
        <div>
          <h1>{site.name}</h1>
          <p className="role">{site.role}</p>
          <p>Berlin, Germany · German work permit · Available immediately, no notice period</p>
          <p><a href={`mailto:${site.email}`}>{site.email}</a> · <a href={site.url}>purohit-naresh-xi.vercel.app</a></p>
          <p><a href={site.linkedin}>linkedin.com/in/nareshpurohit7890</a> · <a href={site.github}>github.com/Mspurohit15</a></p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/naresh.jpg" alt="Portrait of Naresh Purohit" />
      </header>

      <h2>Summary</h2>
      <p>
        Full-stack software engineer with 3+ years of experience in Angular, C#/ASP.NET Core and Azure. Built a scheduling
        product with the team, used by ~30 companies and 700+ stores, and takes features from client requirements to release and support.
      </p>

      <h2>Technical Skills</h2>
      {skills.map(([k, v]) => <p key={k}><b>{k}:</b> {v}</p>)}

      <h2>Professional Experience</h2>
      <div className="row"><b>Software Engineer (Full-Stack)</b><b>January 2023 – April 2026</b></div>
      <div className="row"><i>Veloxcore Pvt Ltd · joined as Software Engineering Intern (Jan – Jul 2023)</i><i>Ahmedabad, India</i></div>
      <ul>{bullets.map((b) => <li key={b}>{b}</li>)}</ul>

      <h2>Key Projects</h2>
      <div className="row"><b>HotelEase – Property Management System</b><b>April 2025 – present</b></div>
      <p><i>Side project with two other developers · Angular, Material UI, Tailwind CSS, Node.js, SQL Server</i></p>
      <ul>
        <li>Guide 2 developers on a property management system for US hotels, from requirements to technical design, with 200+ user stories.</li>
        <li>Build backend APIs and reports in Node.js, manage the Azure DevOps board, and review and merge pull requests.</li>
        <li>Designed the UI, the billing flow (invoices, balances, monthly and annual calculations) and the payment workflows for card terminals and cash with the Elavon gateway.</li>
      </ul>
      <p style={{ marginTop: "1mm" }}>
        <b>Live websites:</b> <a href="https://trilingolearning.vercel.app/">TriLingo</a> (AI language app, Next.js) ·{" "}
        <a href="https://desmetsuperdeluxe.com/">De Smet Super Deluxe Inn &amp; Suites</a> ·{" "}
        <a href="https://mitchellliquorwine.com/">Mitchell Liquor &amp; Wine</a>
      </p>

      <h2>Leadership and Community</h2>
      <div className="row"><b>Entrepreneurship and Startup Lead</b><b>June 2021 – June 2022</b></div>
      <p>IDE Club, Government Engineering College, Gandhinagar. Workshops for 100+ students and events with industry experts.</p>

      <h2>Education</h2>
      <div className="row"><b>B.E. in Computer Engineering (CGPA: 8.22/10.0)</b><b>May 2019 – June 2023</b></div>
      <p><i>Government Engineering College, Gandhinagar, India</i></p>

      <h2>Languages</h2>
      <p>English – Fluent · German – Learning (B1) · Hindi – Native</p>
    </main>
  );
}
