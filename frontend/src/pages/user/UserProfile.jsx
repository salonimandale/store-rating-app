import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserProfile() {

    const navigate = useNavigate();

    const storedUser = JSON.parse(
        localStorage.getItem("user")
    );

    const [currentPassword, setCurrentPassword] =
        useState("");

    const [newPassword, setNewPassword] =
        useState("");

    const [confirmPassword, setConfirmPassword] =
        useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    const updatePassword = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");


        // Check new password
        if (newPassword !== confirmPassword) {

            setError(
                "New password and confirm password do not match."
            );

            return;
        }


        try {

            setLoading(true);

            const token =
                localStorage.getItem("token");


            const response = await fetch(
                "http://localhost:5000/api/user/password",
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization:
                            `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        currentPassword,
                        newPassword
                    })
                }
            );


            const data = await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Failed to update password"
                );
            }


            setMessage(
                "Password updated successfully!"
            );


            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");


        } catch (error) {

            setError(error.message);

        } finally {

            setLoading(false);

        }
    };


    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };


    return (

        <div className="user-dashboard">

            {/* ================= HEADER ================= */}

            <header className="user-header">

                <div className="brand">

                    <div className="brand-icon">
                        ★
                    </div>

                    <div>

                        <h2>RateHub</h2>

                        <span>
                            Store Rating Platform
                        </span>

                    </div>

                </div>


                <div className="user-header-right">

                    <div className="notification">
                        🔔
                    </div>

                    <div className="user-avatar">

                        {storedUser?.name
                            ?.charAt(0)
                            .toUpperCase() || "U"}

                    </div>

                    <button
                        className="logout-btn"
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

            </header>


            {/* ================= MAIN ================= */}

            <main className="profile-main">

                <button
                    className="back-rating-btn"
                    onClick={() =>
                        navigate("/user/dashboard")
                    }
                >
                    ← Back to Dashboard
                </button>


                <div className="profile-header">

                    <p className="small-heading">
                        ACCOUNT SETTINGS
                    </p>

                    <h1>
                        Profile & Security
                    </h1>

                    <p>
                        Manage your account information
                        and password.
                    </p>

                </div>


                {/* ================= PROFILE CARD ================= */}

                <div className="profile-grid">

                    <div className="profile-info-card">

                        <div className="large-avatar">

                            {storedUser?.name
                                ?.charAt(0)
                                .toUpperCase() || "U"}

                        </div>


                        <h2>
                            {storedUser?.name ||
                                "User"}
                        </h2>


                        <p>
                            {storedUser?.email ||
                                "No email available"}
                        </p>


                        <span className="role-badge">
                            USER
                        </span>


                        <div className="profile-info-row">

                            <span>
                                Address
                            </span>

                            <strong>
                                {storedUser?.address ||
                                    "Not available"}
                            </strong>

                        </div>

                    </div>


                    {/* ================= PASSWORD ================= */}

                    <div className="password-card">

                        <div className="password-card-header">

                            <div className="password-icon">
                                🔐
                            </div>

                            <div>

                                <h2>
                                    Change Password
                                </h2>

                                <p>
                                    Keep your account
                                    secure.
                                </p>

                            </div>

                        </div>


                        <form
                            onSubmit={updatePassword}
                        >

                            <label>
                                Current Password
                            </label>

                            <input
                                type="password"
                                value={currentPassword}
                                onChange={(e) =>
                                    setCurrentPassword(
                                        e.target.value
                                    )
                                }
                                placeholder="Enter current password"
                                required
                            />


                            <label>
                                New Password
                            </label>

                            <input
                                type="password"
                                value={newPassword}
                                onChange={(e) =>
                                    setNewPassword(
                                        e.target.value
                                    )
                                }
                                placeholder="Enter new password"
                                required
                            />


                            <label>
                                Confirm New Password
                            </label>

                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(
                                        e.target.value
                                    )
                                }
                                placeholder="Confirm new password"
                                required
                            />


                            <p className="password-hint">
                                Password must be 8–16
                                characters, contain at least
                                one uppercase letter and one
                                special character.
                            </p>


                            {error && (

                                <div className="profile-error">
                                    {error}
                                </div>

                            )}


                            {message && (

                                <div className="profile-success">
                                    ✓ {message}
                                </div>

                            )}


                            <button
                                type="submit"
                                className="update-password-btn"
                                disabled={loading}
                            >

                                {loading
                                    ? "Updating..."
                                    : "Update Password"}

                            </button>

                        </form>

                    </div>

                </div>

            </main>

        </div>
    );
}

export default UserProfile;