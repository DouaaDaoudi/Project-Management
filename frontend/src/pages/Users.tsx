import { useEffect, useState } from "react";

import { getUsers } from "../api/userApi";
import type { User } from "../types/user";

const Users = () => {
	const [users, setUsers] = useState<User[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const loadUsers = async () => {
			try {
				const data = await getUsers();
				setUsers(data);
			} finally {
				setLoading(false);
			}
		};

		loadUsers();
	}, []);

	return (
		<section className="page-grid">
			<div className="section-header">
				<h2 className="section-title">Users</h2>
				<span className="badge">{users.length} total</span>
			</div>

			<div className="card entity-card table-wrap">
				{loading ? (
					<p className="muted">Loading users...</p>
				) : (
					<table className="table">
						<thead>
							<tr>
								<th>Name</th>
								<th>Email</th>
								<th>Role</th>
							</tr>
						</thead>
						<tbody>
							{users.map((user) => (
								<tr key={user.id}>
									<td>{user.full_name}</td>
									<td>{user.email}</td>
									<td>{user.role}</td>
								</tr>
							))}
						</tbody>
					</table>
				)}
			</div>
		</section>
	);
};

export default Users;
