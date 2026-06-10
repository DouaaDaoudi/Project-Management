import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { registerUser } from "../api/authApi";
import type { RegisterData } from "../types/auth";

const Register = () => {
	const navigate = useNavigate();
	const [form, setForm] = useState<RegisterData>({
		full_name: "",
		email: "",
		password: "",
		role: "employee",
	});
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (event: FormEvent) => {
		event.preventDefault();
		setError("");
		setLoading(true);

		try {
			await registerUser(form);
			navigate("/login");
		} catch {
			setError("Registration failed. Check details and try again.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="auth-layout">
			<div className="card auth-card">
				<h1 className="auth-title">Create Account</h1>
				<p className="muted">Set up your profile to join the project dashboard.</p>

				<form className="auth-form" onSubmit={handleSubmit}>
					<input
						className="input"
						placeholder="Full name"
						value={form.full_name}
						onChange={(event) => setForm((prev) => ({ ...prev, full_name: event.target.value }))}
						required
					/>
					<input
						className="input"
						placeholder="Email"
						type="email"
						value={form.email}
						onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
						required
					/>
					<input
						className="input"
						placeholder="Password"
						type="password"
						value={form.password}
						onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
						required
					/>
					<select
						className="select"
						value={form.role}
						onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value }))}
					>
						<option value="employee">Employee</option>
						<option value="project_manager">Project Manager</option>
						<option value="admin">Admin</option>
					</select>

					{error && <p className="error">{error}</p>}

					<button className="btn btn-primary" type="submit" disabled={loading}>
						{loading ? "Creating..." : "Create Account"}
					</button>

					<p className="muted">
						Already have an account? <Link to="/login">Sign in</Link>
					</p>
				</form>
			</div>
		</div>
	);
};

export default Register;
