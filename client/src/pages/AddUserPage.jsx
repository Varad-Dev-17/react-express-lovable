import { useState } from "react";
import { useNavigate, Link } from "@tanstack/react-router";
import UserForm from "../components/UserForm";
import Alert from "../components/Alert";
import { createUser } from "../services/userService";

export default function AddUserPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    setError("");
    try {
      await createUser(data);
      navigate({ to: "/" });
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to create user");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-4">
      <Link to="/" className="text-decoration-none small text-muted">
        ← Back to users
      </Link>
      <h1 className="h3 mt-2 mb-4">Add User</h1>
      <div className="row">
        <div className="col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <Alert type="danger" message={error} onClose={() => setError("")} />
              <UserForm onSubmit={handleSubmit} submitting={submitting} submitLabel="Create User" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
