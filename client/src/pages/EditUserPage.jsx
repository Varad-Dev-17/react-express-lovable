import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "@tanstack/react-router";
import UserForm from "../components/UserForm";
import Alert from "../components/Alert";
import Spinner from "../components/Spinner";
import { getUserById, updateUser } from "../services/userService";

export default function EditUserPage() {
  const { id } = useParams({ from: "/edit/$id" });
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await getUserById(id);
        setUser(res.data.user || res.data);
      } catch (err) {
        setError(err.message || "Failed to load user");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    setError("");
    try {
      await updateUser(id, data);
      navigate({ to: "/" });
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to update user");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-4">
      <Link to="/" className="text-decoration-none small text-muted">
        ← Back to users
      </Link>
      <h1 className="h3 mt-2 mb-4">Edit User</h1>
      <div className="row">
        <div className="col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <Alert type="danger" message={error} onClose={() => setError("")} />
              {loading ? (
                <Spinner label="Loading user..." />
              ) : (
                <UserForm
                  initialValues={user}
                  onSubmit={handleSubmit}
                  submitting={submitting}
                  submitLabel="Update User"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
