import { FormEvent, useEffect, useState } from "react";

import TaskCard from "../components/TaskCard";
import { createTask, getTasks } from "../api/taskApi";
import type { Task } from "../types/task";

const Tasks = () => {
	const [tasks, setTasks] = useState<Task[]>([]);
	const [loading, setLoading] = useState(true);
	const [form, setForm] = useState({
		project_id: "",
		title: "",
		description: "",
		status: "not_started",
		deadline: "",
	});

	const loadTasks = async () => {
		setLoading(true);
		try {
			const data = await getTasks();
			setTasks(data);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		loadTasks();
	}, []);

	const onCreate = async (event: FormEvent) => {
		event.preventDefault();
		await createTask(form);
		setForm({ project_id: "", title: "", description: "", status: "not_started", deadline: "" });
		await loadTasks();
	};

	return (
		<section className="page-grid">
			<div className="section-header">
				<h2 className="section-title">Tasks</h2>
				<span className="badge">{tasks.length} open entries</span>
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
					placeholder="Task title"
					value={form.title}
					onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
					required
				/>
				<input
					className="input"
					placeholder="Description"
					value={form.description}
					onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
				/>
				<select
					className="select"
					value={form.status}
					onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value }))}
				>
					<option value="not_started">Not Started</option>
					<option value="in_progress">In Progress</option>
					<option value="completed">Completed</option>
				</select>
				<input
					className="input"
					type="date"
					value={form.deadline}
					onChange={(event) => setForm((prev) => ({ ...prev, deadline: event.target.value }))}
				/>
				<button className="btn btn-primary" type="submit">
					Add Task
				</button>
			</form>

			<div className="list-grid">
				{loading ? (
					<p className="muted">Loading tasks...</p>
				) : (
					tasks.map((task) => <TaskCard key={task.id} task={task} />)
				)}
			</div>
		</section>
	);
};

export default Tasks;
