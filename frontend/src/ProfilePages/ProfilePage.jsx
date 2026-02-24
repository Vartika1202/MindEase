import { useState, useEffect, useContext } from "react";
import { Eye, EyeOff, Pencil } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import "./ProfilePage.css";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

function ProfilePage() {
  const { user, loading, isAuthenticated, logout } =
    useContext(AuthContext);

  // =============================
  // PROFILE STATES
  // =============================
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");

  // =============================
  // PASSWORD STATES
  // =============================
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // =============================
  // IMAGE STATE
  // =============================
  const [selectedFile, setSelectedFile] = useState(null);

  // Populate form when user loads
  useEffect(() => {
    if (user) {
      setUsername(user.username || "");
      setEmail(user.email || "");
      setDob(user.dob ? user.dob.split("T")[0] : "");
    }
  }, [user]);

  if (loading)
    return <div className="container py-5">Loading...</div>;

  if (!isAuthenticated)
    return (
      <div className="container py-5">
        Please log in to view your profile.
      </div>
    );

  // =============================
  // SAVE PROFILE
  // =============================
  const handleSave = async () => {
    try {
      const res = await fetch(`${API_BASE}/user/me`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ username, email, dob }),
      });

      if (!res.ok) throw new Error();

      alert("Profile updated successfully!");
    } catch {
      alert("Error updating profile");
    }
  };

  // =============================
  // CHANGE PASSWORD
  // =============================
  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword) {
      alert("Please fill both password fields");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/user/change-password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          old_password: oldPassword,
          new_password: newPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.detail);

      alert("Password updated successfully!");

      setOldPassword("");
      setNewPassword("");
    } catch (err) {
      alert(err.message || "Password change failed");
    }
  };

  // =============================
  // DELETE ACCOUNT
  // =============================
  const handleDeleteAccount = async () => {
    if (!window.confirm("Are you sure you want to delete your account?"))
      return;

    try {
      await fetch(`${API_BASE}/user/me`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      logout();
      window.location.href = "/";
    } catch {
      alert("Failed to delete account");
    }
  };

  // =============================
  // UPLOAD PHOTO
  // =============================
  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const res = await fetch(`${API_BASE}/user/upload-photo`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error();

      alert("Photo uploaded successfully!");

      // Simple refresh
      window.location.reload();
    } catch {
      alert("Upload failed");
    }
  };

  return (
    <div className="container profile-page py-5">
      <h2 className="text-center mb-5">Profile Settings</h2>

      <div className="row">
        {/* ================= AVATAR ================= */}
        <div className="col-md-4 d-flex flex-column align-items-center mb-4">
          <img
            src={
              user?.profile_pic
                ? `${API_BASE}${user.profile_pic}`
                : "/default-profile.png"
            }
            alt="Profile"
            className="profile-img mb-3"
          />

          <input
            type="file"
            accept="image/*"
            className="form-control mb-2"
            onChange={(e) =>
              setSelectedFile(e.target.files[0])
            }
          />

          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={handleUpload}
          >
            Upload Photo
          </button>
        </div>

        {/* ================= INFO ================= */}
        <div className="col-md-8">
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">
                Email Address
              </label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Date of Birth
              </label>
              <input
                type="date"
                className="form-control"
                value={dob}
                onChange={(e) =>
                  setDob(e.target.value)
                }
              />
            </div>
          </div>

          {/* ================= PASSWORD ================= */}
          <div className="mb-4">
            <label className="form-label">
              Change Password
            </label>

            <div className="mb-2 position-relative">
              <input
                type={
                  showOldPassword ? "text" : "password"
                }
                className="form-control"
                placeholder="Current Password"
                value={oldPassword}
                onChange={(e) =>
                  setOldPassword(e.target.value)
                }
              />
              <span
                className="password-toggle"
                onClick={() =>
                  setShowOldPassword(!showOldPassword)
                }
              >
                {showOldPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </span>
            </div>

            <div className="mb-2 position-relative">
              <input
                type={
                  showNewPassword ? "text" : "password"
                }
                className="form-control"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(e.target.value)
                }
              />
              <span
                className="password-toggle"
                onClick={() =>
                  setShowNewPassword(!showNewPassword)
                }
              >
                {showNewPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </span>
            </div>

            <button
              className="btn btn-outline-primary"
              onClick={handleChangePassword}
            >
              Update Password
            </button>
          </div>
        </div>
      </div>

      {/* ================= SAVE ================= */}
      <div className="text-center mb-3">
        <button
          className="btn btn-success px-4"
          onClick={handleSave}
        >
          Save Changes
        </button>
      </div>

      {/* ================= DELETE ================= */}
      <div className="text-center">
        <button
          className="btn btn-outline-danger px-4"
          onClick={handleDeleteAccount}
        >
          Delete Account
        </button>
      </div>
    </div>
  );
}

export default ProfilePage;