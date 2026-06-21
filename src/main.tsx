import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
// ==========================================
// PORTFOLIO PROJECTS CONFIGURATION
// ==========================================
// To add a new project, simply append a new object to the `projects` array below.
// Ensure your object follows this structure:
// {
//   title: "Your Project Name",
//   description: "A professional, detailed description of your project.",
//   category: "Web Development / UI Design / Mobile App",
//   image: "Path to thumbnail image (e.g. './your-screenshot.png')",
//   liveLink: "URL to deployed demo",
//   githubLink: "URL to source repository",
//   tags: ["React", "TypeScript", "Next.js"]
// }
export const projects = [
  {
    title: "Steller - Project Management Tool",
    description: "Steller is a cutting-edge project management tool built with React and Supabase, designed to streamline workflows and enhance team collaboration. Featuring a modern, intuitive interface and robust project tracking capabilities, Steller empowers teams to manage tasks, monitor progress, and achieve project milestones with efficiency and clarity. The platform combines seamless user experience with powerful functionality, making it an essential tool for modern project management.",
    category: "Web Development / UI Design",
    image: "/steller.png",
    liveLink: "https://steller-project-606kfsvnj-devanshpatel07s-projects.vercel.app/",
    githubLink: "https://github.com/DevanshPatel07/Steller-Project",
    tags: ["React", "Supabase", "Tailwind", "TypeScript"]
  },
  {
    title: "PS-CRM - Project Management Tool",
    description: "PS-CRM is a cutting-edge CRM and project management system built with Next.js and Supabase, designed to streamline client management and operational pipelines. Featuring real-time lead tracking, detailed client activity histories, customizable pipelines, and interactive milestones, it acts as a central hub for modern sales and account teams. Built with a focus on speed, data integrity, and high-performance server components.",
    category: "Web Development",
    image: "/ps_crm.png",
    liveLink: "https://ps-crm-sigma.vercel.app/",
    githubLink: "https://github.com/Devanshpatel07/PS-CRM",
    tags: ["Next.js", "Tailwind", "TypeScript"]
  },
  {
    title: "Zenith Studio",
    description: "When a citizen logs a complaint (e.g., a broken streetlight, illegal dumping, or a pothole), the system automatically categorizes and routes the ticket to the exact department responsible. This eliminates bureaucratic bottlenecks where issues sit in the wrong inbox for weeks.",
    category: "Web Development / UI Design",
    image: "/zenith.png",
    liveLink: "https://ps-crm-sigma.vercel.app/",
    githubLink: "https://github.com/Devanshpatel07/PS-CRM",
    tags: ["React", "Supabase", "Tailwind", "TypeScript"]
  }
];
