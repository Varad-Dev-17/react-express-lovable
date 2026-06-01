import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { getUsers, deleteUser } from "../services/userService";
import Spinner from "../components/Spinner";
import Alert from "../components/Alert";
import DeleteModal from "../components/DeleteModal";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getUsers();
      setUsers(Array.isArray(res.data) ? res.data : res.data.users || []);
    } catch (err) {
      setError(err.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async () => {
    if (!target) return;
    setDeleting(true);
    try {
      await deleteUser(target.id);
      setUsers((u) => u.filter((x) => x.id !== target.id));
      setSuccess(`User "${target.name}" deleted`);
      setTarget(null);
    } catch (err) {
      setError(err.message || "Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h1 className="h3 mb-1">Users</h1>
          <p className="text-muted mb-0">Manage all registered users</p>
        </div>
        <Link to="/add" className="btn btn-primary">
          + Add User
        </Link>
      </div>

      <Alert type="success" message={success} onClose={() => setSuccess("")} />
      <Alert type="danger" message={error} onClose={() => setError("")} />

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          {loading ? (
            <Spinner label="Loading users..." />
          ) : users.length === 0 ? (
            <div className="text-center py-5">
              <div className="empty-illustration mb-3">👥</div>
              <h5>No users yet</h5>
              <p className="text-muted">Get started by adding your first user.</p>
              <Link to="/add" className="btn btn-primary">
                + Add User
              </Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <tr key={u.id}>
                      <td className="text-muted">{i + 1}</td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <span className="avatar">{u.name?.[0]?.toUpperCase()}</span>
                          <span className="fw-medium">{u.name}</span>
                        </div>
                      </td>
                      <td>{u.email}</td>
                      <td className="text-muted">{u.address}</td>
                      <td className="text-end">
                        <Link
                          to="/edit/$id"
                          params={{ id: String(u.id) }}
                          className="btn btn-sm btn-outline-primary me-2"
                        >
                          Edit
                        </Link>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => setTarget(u)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <DeleteModal
        show={!!target}
        user={target}
        onCancel={() => setTarget(null)}
        onConfirm={handleDelete}
        deleting={deleting}
      />
    </div>
  );
}
