import { FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import ProjectCard from "../components/ProjectCard";
import { createProject, getProjects } from "../api/projectApi";
import type { Project } from "../types/project";

const Projects = () => {
	const navigate = useNavigate();
	const [projects, setProjects] = useState<Project[]>([]);
	const [form, setForm] = useState({ name: "", description: "", status: "not_started" });
	const [loading, setLoading] = useState(true);

	const loadProjects = async () => {
		setLoading(true);
		try {
			const data = await getProjects();
			setProjects(data);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		loadProjects();
	}, []);

	const onCreate = async (event: FormEvent) => {
		event.preventDefault();
		await createProject(form);
		setForm({ name: "", description: "", status: "not_started" });
		await loadProjects();
	};

	return (
		<section className="page-grid">
			<div className="section-header">
				<h2 className="section-title">Projects</h2>
				<span className="badge">{projects.length} tracked</span>
			</div>

			<form className="card entity-card auth-form" onSubmit={onCreate}>
				<input
					className="input"
					placeholder="Project name"
					value={form.name}
					onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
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
					<option value="at_risk">At Risk</option>
					<option value="completed">Completed</option>
				</select>
				<button className="btn btn-primary" type="submit">
					Add Project
				</button>
			</form>

			<div className="list-grid">
				{loading ? (
					<p className="muted">Loading projects...</p>
				) : (
					projects.map((project) => (
						<ProjectCard key={project.id} project={project} onOpen={(id) => navigate(`/projects/${id}`)} />
					))
				)}
			</div>
		</section>
	);
};

export default Projects;
