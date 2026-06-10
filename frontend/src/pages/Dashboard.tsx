import { useEffect, useMemo, useState } from "react";
import {
  Code2,
  Server,
  PenTool,
  GitBranch,
  Database,
  Globe,
  Users,
  FolderKanban,
  ListTodo,
  Link2,
  Wallet,
} from "lucide-react";

import StatCard from "../components/StatCard";
import { getUsers } from "../api/userApi";
import { getProjects } from "../api/projectApi";
import { getTasks } from "../api/taskApi";
import { getAssignments } from "../api/assignmentApi";
import { getBudgets } from "../api/budgetApi";
import type { User } from "../types/user";
import type { Project } from "../types/project";
import type { Task } from "../types/task";
import type { Assignment } from "../types/assignment";
import type { Budget } from "../types/budget";

const expertiseCards = [
  {
    title: "Frontend",
    value: "React + TypeScript",
    description: "Build responsive interfaces with reusable components.",
    icon: Code2,
  },
  {
    title: "Backend",
    value: "FastAPI Services",
    description: "Create secure APIs with clear business logic.",
    icon: Server,
  },
  {
    title: "Website Design",
    value: "Modern UI Systems",
    description: "Craft polished experiences with consistent design language.",
    icon: PenTool,
  },
  {
    title: "Version Control",
    value: "Git Workflows",
    description: "Ship features safely with branch-based collaboration.",
    icon: GitBranch,
  },
  {
    title: "Database Management",
    value: "MongoDB",
    description: "Model reliable collections with efficient querying.",
    icon: Database,
  },
  {
    title: "Web Servers & APIs",
    value: "Auth + Routing",
    description: "Design scalable API architecture with robust access control.",
    icon: Globe,
  },
];

const Dashboard = () => {
  const [counts, setCounts] = useState({
    users: 0,
    projects: 0,
    tasks: 0,
    assignments: 0,
    budgets: 0,
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [users, projects, tasks, assignments, budgets] = await Promise.all([
          getUsers(),
          getProjects(),
          getTasks(),
          getAssignments(),
          getBudgets(),
        ]);

        setCounts({
          users: (users as User[]).length,
          projects: (projects as Project[]).length,
          tasks: (tasks as Task[]).length,
          assignments: (assignments as Assignment[]).length,
          budgets: (budgets as Budget[]).length,
        });
      } catch {
        setCounts({ users: 0, projects: 0, tasks: 0, assignments: 0, budgets: 0 });
      }
    };

    loadData();
  }, []);

  const quickStats = useMemo(
    () => [
      { title: "Users", value: String(counts.users), description: "Active team members", icon: Users },
      { title: "Projects", value: String(counts.projects), description: "Tracked workstreams", icon: FolderKanban },
      { title: "Tasks", value: String(counts.tasks), description: "Current tracked tasks", icon: ListTodo },
      { title: "Assignments", value: String(counts.assignments), description: "People allocations", icon: Link2 },
      { title: "Budgets", value: String(counts.budgets), description: "Managed project budgets", icon: Wallet },
    ],
    [counts]
  );

  return (
    <section className="page-grid">
      <div className="section-header">
        <h2 className="section-title">Snapshot Metrics</h2>
        <span className="badge">Live Overview</span>
      </div>

      <div className="stats-grid">
        {quickStats.map((card) => (
          <StatCard
            key={card.title}
            title={card.title}
            value={card.value}
            description={card.description}
            icon={card.icon}
          />
        ))}
      </div>

      <div className="section-header">
        <h2 className="section-title">Core Expertise</h2>
        <span className="badge">Engineering Focus</span>
      </div>

      <div className="expertise-grid">
        {expertiseCards.map((card) => (
          <article key={card.title} className="card expertise-card">
            <card.icon className="expertise-icon" size={22} />
            <h3 className="expertise-title">{card.title}</h3>
            <p className="muted">{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Dashboard;
