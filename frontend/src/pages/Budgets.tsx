import { FormEvent, useEffect, useState } from "react";

import BudgetCard from "../components/BudgetCard";
import { createBudget, getBudgets } from "../api/budgetApi";
import type { Budget } from "../types/budget";

const Budgets = () => {
	const [budgets, setBudgets] = useState<Budget[]>([]);
	const [loading, setLoading] = useState(true);
	const [form, setForm] = useState({
		project_id: "",
		initial_budget: 0,
		spent_budget: 0,
	});

	const loadBudgets = async () => {
		setLoading(true);
		try {
			const data = await getBudgets();
			setBudgets(data);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		loadBudgets();
	}, []);

	const onCreate = async (event: FormEvent) => {
		event.preventDefault();
		await createBudget(form);
		setForm({ project_id: "", initial_budget: 0, spent_budget: 0 });
		await loadBudgets();
	};

	return (
		<section className="page-grid">
			<div className="section-header">
				<h2 className="section-title">Budgets</h2>
				<span className="badge">{budgets.length} budgets</span>
			</div>

			<form className="card entity-card auth-form" onSubmit={onCreate}>
				<input
					className="input"
					placeholder="Project ID"
					value={form.project_id}
					onChange={(event) => setForm((prev) => ({ ...prev, project_id: event.target.value }))}
					required
				/>
				<input
					className="input"
					type="number"
					placeholder="Initial budget"
					value={form.initial_budget}
					onChange={(event) => setForm((prev) => ({ ...prev, initial_budget: Number(event.target.value) }))}
					required
				/>
				<input
					className="input"
					type="number"
					placeholder="Spent budget"
					value={form.spent_budget}
					onChange={(event) => setForm((prev) => ({ ...prev, spent_budget: Number(event.target.value) }))}
					required
				/>
				<button className="btn btn-primary" type="submit">
					Add Budget
				</button>
			</form>

			<div className="list-grid">
				{loading ? (
					<p className="muted">Loading budgets...</p>
				) : (
					budgets.map((budget) => <BudgetCard key={budget.id} budget={budget} />)
				)}
			</div>
		</section>
	);
};

export default Budgets;
