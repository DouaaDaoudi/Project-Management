import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { loginUser } from "../api/authApi";
import { saveToken } from "../utils/auth";
import type { LoginData } from "../types/auth";

const Login = () => {
	const navigate = useNavigate();
	const [form, setForm] = useState<LoginData>({ email: "", password: "" });
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (event: FormEvent) => {
		event.preventDefault();
		setError("");
		setLoading(true);

		try {
			const response = await loginUser(form);
			saveToken(response.access_token);
			navigate("/dashboard");
		} catch {
			setError("Invalid email or password.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="auth-layout">
			<div className="card auth-card">
				<h1 className="auth-title">Welcome Back</h1>
				<p className="muted">Sign in to continue to your project workspace.</p>

				<form className="auth-form" onSubmit={handleSubmit}>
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

					{error && <p className="error">{error}</p>}

					<button className="btn btn-primary" type="submit" disabled={loading}>
						{loading ? "Signing in..." : "Sign In"}
					</button>

					<p className="muted">
						No account yet? <Link to="/register">Create one</Link>
					</p>
				</form>
			</div>
		</div>
	);
};

export default Login;
