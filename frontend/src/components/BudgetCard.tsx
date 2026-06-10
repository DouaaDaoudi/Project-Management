import { Budget } from "../types/budget";

interface BudgetCardProps {
  budget: Budget;
}

const BudgetCard = ({ budget }: BudgetCardProps) => {
  return (
    <article className="card entity-card">
      <div className="section-header">
        <h3 className="entity-title">Project {budget.project_id.slice(0, 8)}</h3>
        <span className="badge">Budget</span>
      </div>
      <p className="entity-meta">Initial: ${budget.initial_budget.toLocaleString()}</p>
      <p className="entity-meta">Spent: ${budget.spent_budget.toLocaleString()}</p>
      <p className="entity-meta">Remaining: ${budget.remaining_budget.toLocaleString()}</p>
    </article>
  );
};

export default BudgetCard;
