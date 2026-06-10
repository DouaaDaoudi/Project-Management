import { FormEvent, useEffect, useState } from "react";

import { createAssignment, getAssignments } from "../api/assignmentApi";
import type { Assignment } from "../types/assignment";

const Assignments = () => {
	const [assignments, setAssignments] = useState<Assignment[]>([]);
	const [loading, setLoading] = useState(true);
	const [form, setForm] = useState({
		project_id: "",
		employee_id: "",
		allocation_percentage: 100,
	});

	const loadAssignments = async () => {
		setLoading(true);
		try {
			const data = await getAssignments();
			setAssignments(data);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		loadAssignments();
	}, []);

	const onCreate = async (event: FormEvent) => {
		event.preventDefault();
		await createAssignment(form);
		setForm({ project_id: "", employee_id: "", allocation_percentage: 100 });
		await loadAssignments();
	};

	return (
		<section className="page-grid">
			<div className="section-header">
				<h2 className="section-title">Assignments</h2>
				<span className="badge">{assignments.length} allocations</span>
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
					placeholder="Employee ID"
					value={form.employee_id}
					onChange={(event) => setForm((prev) => ({ ...prev, employee_id: event.target.value }))}
					required
				/>
				<input
					className="input"
					type="number"
					min={1}
					max={200}
					value={form.allocation_percentage}
					onChange={(event) =>
						setForm((prev) => ({ ...prev, allocation_percentage: Number(event.target.value) }))
					}
				/>
				<button className="btn btn-primary" type="submit">
					Add Assignment
				</button>
			</form>

			<div className="card entity-card table-wrap">
				{loading ? (
					<p className="muted">Loading assignments...</p>
				) : (
					<table className="table">
						<thead>
							<tr>
								<th>Project ID</th>
								<th>Employee ID</th>
								<th>Allocation %</th>
							</tr>
						</thead>
						<tbody>
							{assignments.map((assignment) => (
								<tr key={assignment.id}>
									<td>{assignment.project_id}</td>
									<td>{assignment.employee_id}</td>
									<td>{assignment.allocation_percentage}%</td>
								</tr>
							))}
						</tbody>
					</table>
				)}
			</div>
		</section>
	);
};

export default Assignments;
