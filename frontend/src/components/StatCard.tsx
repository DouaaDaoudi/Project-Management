import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
}

const StatCard = ({ title, value, description, icon: Icon }: StatCardProps) => {
  return (
    <article className="stat-card">
      <div className="stat-header">
        <span>{title}</span>
        <Icon size={18} />
      </div>
      <p className="stat-value">{value}</p>
      <span className="muted">{description}</span>
    </article>
  );
};

export default StatCard;
