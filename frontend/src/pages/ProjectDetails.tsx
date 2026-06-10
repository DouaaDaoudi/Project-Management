import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getProjectDetails } from "../api/projectApi";
import type { ProjectDetails } from "../types/project";

const ProjectDetailsPage = () => {
	const { id } = useParams();
	const [details, setDetails] = useState<ProjectDetails | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const loadDetails = async () => {
			if (!id) {
				setLoading(false);
				return;
			}

			try {
				const data = await getProjectDetails(id);
				setDetails(data);
			} finally {
				setLoading(false);
			}
		};

		loadDetails();
	}, [id]);

	if (loading) {
		return <p className="muted">Loading project details...</p>;
	}

	if (!details) {
		return <p className="muted">Project not found.</p>;
	}

	return (
		<section className="page-grid">
			<div className="card entity-card">
				<h2 className="section-title">{details.name}</h2>
				<p className="entity-meta">{details.description || "No description provided."}</p>
			</div>

			<div className="stats-grid">
				<article className="stat-card">
					<div className="stat-header">
						<span>Status</span>
					</div>
					<p className="stat-value">{details.status}</p>
				</article>
				<article className="stat-card">
					<div className="stat-header">
						<span>Tasks</span>
					</div>
					<p className="stat-value">{details.tasks_count}</p>
				</article>
				<article className="stat-card">
					<div className="stat-header">
						<span>Team Members</span>
					</div>
					<p className="stat-value">{details.team_members}</p>
				</article>
			</div>

			{details.budget && (
				<div className="card entity-card">
					<h3 className="entity-title">Budget Summary</h3>
					<p className="entity-meta">Initial: ${details.budget.initial_budget.toLocaleString()}</p>
					<p className="entity-meta">Spent: ${details.budget.spent_budget.toLocaleString()}</p>
					<p className="entity-meta">Remaining: ${details.budget.remaining_budget.toLocaleString()}</p>
				</div>
			)}
		</section>
	);
};

export default ProjectDetailsPage;
