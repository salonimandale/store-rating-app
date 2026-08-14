import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {

    const [user, setUser] = useState(null);
    const navigate = useNavigate();


    // ===============================
    // LOAD USER
    // ===============================

    useEffect(() => {

        const storedUser =
            localStorage.getItem("user");

        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

    }, []);


    // ===============================
    // LOGOUT
    // ===============================

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };


    return (

        <div className="user-dashboard">


            {/* =====================================
                HEADER
            ===================================== */}

            <header className="user-header">


                {/* BRAND */}

                <div className="brand">

                    <div className="brand-icon">
                        ★
                    </div>

                    <div>

                        <h2>
                            RateHub
                        </h2>

                        <span>
                            Store Rating Platform
                        </span>

                    </div>

                </div>


                {/* HEADER RIGHT */}

                <div className="user-header-right">


                    {/* Profile Button */}

                    <button
                        className="profile-btn"
                        onClick={() =>
                            navigate("/user/profile")
                        }
                    >
                        👤 Profile
                    </button>


                    {/* Notification */}

                    <div className="notification">
                        🔔
                    </div>


                    {/* Avatar */}

                    <div className="user-avatar">

                        {user?.name
                            ? user.name
                                .charAt(0)
                                .toUpperCase()
                            : "U"}

                    </div>


                    {/* Logout */}

                    <button
                        className="logout-btn"
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

            </header>



            {/* =====================================
                MAIN CONTENT
            ===================================== */}

            <main className="user-main">


                {/* =====================================
                    WELCOME SECTION
                ===================================== */}

                <section className="welcome-section">


                    <div>

                        <p className="small-heading">
                            USER DASHBOARD
                        </p>


                        <h1>

                            Welcome back
                            {user?.name
                                ? `, ${user.name.split(" ")[0]}`
                                : ""}

                            ! 👋

                        </h1>


                        <p>
                            Discover stores, explore ratings,
                            and share your experience.
                        </p>

                    </div>


                    <button
                        className="browse-btn"
                        onClick={() =>
                            navigate("/user/stores")
                        }
                    >
                        Browse Stores →
                    </button>

                </section>



                {/* =====================================
                    STATISTICS
                ===================================== */}

                <section className="user-stats">


                    {/* AVAILABLE STORES */}

                    <div
                        className="user-stat-card"
                        onClick={() =>
                            navigate("/user/stores")
                        }
                    >

                        <div className="stat-icon purple">
                            🏪
                        </div>


                        <div>

                            <span>
                                Available Stores
                            </span>

                            <h2>
                                Explore
                            </h2>

                        </div>

                    </div>



                    {/* RATINGS */}

                    <div
                        className="user-stat-card"
                        onClick={() =>
                            navigate("/user/stores")
                        }
                    >

                        <div className="stat-icon yellow">
                            ⭐
                        </div>


                        <div>

                            <span>
                                Your Ratings
                            </span>

                            <h2>
                                Rate Stores
                            </h2>

                        </div>

                    </div>



                    {/* ACCOUNT */}

                    <div
                        className="user-stat-card"
                        onClick={() =>
                            navigate("/user/profile")
                        }
                    >

                        <div className="stat-icon green">
                            ✓
                        </div>


                        <div>

                            <span>
                                Your Account
                            </span>

                            <h2>
                                Active
                            </h2>

                        </div>

                    </div>

                </section>



                {/* =====================================
                    QUICK ACTIONS
                ===================================== */}

                <section className="quick-section">


                    <div className="section-title-row">

                        <div>

                            <p className="small-heading">
                                GET STARTED
                            </p>

                            <h2>
                                Quick Actions
                            </h2>

                        </div>

                    </div>



                    <div className="quick-grid">


                        {/* BROWSE STORES */}

                        <div
                            className="quick-card"
                            onClick={() =>
                                navigate("/user/stores")
                            }
                        >

                            <div className="quick-icon">
                                🏪
                            </div>


                            <div>

                                <h3>
                                    Browse Stores
                                </h3>

                                <p>
                                    Find stores and view
                                    their ratings.
                                </p>

                            </div>


                            <span>
                                →
                            </span>

                        </div>



                        {/* RATE STORE */}

                        <div
                            className="quick-card"
                            onClick={() =>
                                navigate("/user/stores")
                            }
                        >

                            <div className="quick-icon">
                                ⭐
                            </div>


                            <div>

                                <h3>
                                    Rate a Store
                                </h3>

                                <p>
                                    Share your experience
                                    by rating a store.
                                </p>

                            </div>


                            <span>
                                →
                            </span>

                        </div>



                        {/* PROFILE */}

                        <div
                            className="quick-card"
                            onClick={() =>
                                navigate("/user/profile")
                            }
                        >

                            <div className="quick-icon">
                                👤
                            </div>


                            <div>

                                <h3>
                                    My Profile
                                </h3>

                                <p>
                                    Manage your account
                                    and password.
                                </p>

                            </div>


                            <span>
                                →
                            </span>

                        </div>

                    </div>

                </section>



                {/* =====================================
                    INFORMATION CARD
                ===================================== */}

                <section className="user-info-banner">

                    <div className="info-banner-icon">
                        💡
                    </div>


                    <div>

                        <h3>
                            Make every rating count
                        </h3>

                        <p>
                            Your feedback helps other users
                            discover great stores and helps
                            businesses improve their service.
                        </p>

                    </div>


                    <button
                        onClick={() =>
                            navigate("/user/stores")
                        }
                    >
                        Explore Now →
                    </button>

                </section>


            </main>

        </div>
    );
}

export default UserDashboard;