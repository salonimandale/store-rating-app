import { useEffect, useState } from "react";

function OwnerDashboard() {
    const [store, setStore] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("http://localhost:5000/api/owner/dashboard", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        })
            .then(async (response) => {
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Failed to load dashboard"
                    );
                }

                return data;
            })
            .then((data) => {
                setStore(data.store);
                setLoading(false);
            })
            .catch((error) => {
                console.error(error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
    };

    if (loading) {
        return (
            <div className="owner-loading-screen">
                <div className="owner-spinner"></div>
                <p>Loading your dashboard...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="owner-error-screen">
                <div className="owner-error-card">
                    <div className="error-icon">!</div>
                    <h2>Unable to load dashboard</h2>
                    <p>{error}</p>
                    <button onClick={() => window.location.reload()}>
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    const rating = store.averageRating
        ? Number(store.averageRating)
        : 0;

    const ratingPercentage = (rating / 5) * 100;

    return (
        <div className="owner-layout">

            {/* ================= SIDEBAR ================= */}

            <aside className="owner-sidebar">

                <div className="owner-brand">
                    <div className="brand-logo">
                        ★
                    </div>

                    <div>
                        <h2>Rate<span>Hub</span></h2>
                        <p>Store Management</p>
                    </div>
                </div>

                <nav className="owner-navigation">

                    <a
                        href="/owner/dashboard"
                        className="owner-nav-item active"
                    >
                        <span className="nav-icon">▦</span>
                        Dashboard
                    </a>

                    <a
                        href="/owner/ratings"
                        className="owner-nav-item"
                    >
                        <span className="nav-icon">★</span>
                        Customer Ratings
                    </a>

                </nav>

                <div className="sidebar-bottom">

                    <div className="owner-profile-small">
                        <div className="profile-avatar">
                            {store.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <strong>Store Owner</strong>
                            <span>Owner Account</span>
                        </div>
                    </div>

                    <button
                        className="sidebar-logout"
                        onClick={logout}
                    >
                        ↪ Logout
                    </button>

                </div>

            </aside>


            {/* ================= MAIN CONTENT ================= */}

            <main className="owner-main">

                {/* TOP HEADER */}

                <header className="owner-topbar">

                    <div>
                        <p className="breadcrumb">
                            Store Management / Dashboard
                        </p>

                        <h1>Good morning 👋</h1>

                        <p className="welcome-text">
                            Here's what's happening with your store today.
                        </p>
                    </div>

                    <div className="owner-top-actions">

                        <div className="notification">
                            🔔
                            <span></span>
                        </div>

                        <div className="top-avatar">
                            {store.name.charAt(0).toUpperCase()}
                        </div>

                    </div>

                </header>


                {/* ================= STORE HERO ================= */}

                <section className="store-hero">

                    <div className="store-hero-content">

                        <div className="store-avatar">
                            {store.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <span className="store-label">
                                YOUR STORE
                            </span>

                            <h2>{store.name}</h2>

                            <p>
                                📍 {store.address}
                            </p>

                            <p>
                                ✉ {store.email}
                            </p>
                        </div>

                    </div>

                    <div className="store-status">
                        <span className="status-dot"></span>
                        Active
                    </div>

                </section>


                {/* ================= STAT CARDS ================= */}

                <section className="owner-stat-grid">

                    <div className="owner-stat-card">

                        <div className="stat-icon purple">
                            ★
                        </div>

                        <div className="stat-info">
                            <span>Average Rating</span>

                            <strong>
                                {rating > 0
                                    ? rating.toFixed(1)
                                    : "—"}
                            </strong>

                            <small>
                                Out of 5.0
                            </small>
                        </div>

                    </div>


                    <div className="owner-stat-card">

                        <div className="stat-icon blue">
                            ♟
                        </div>

                        <div className="stat-info">
                            <span>Total Ratings</span>

                            <strong>
                                {store.totalRatings}
                            </strong>

                            <small>
                                Customer reviews
                            </small>
                        </div>

                    </div>


                    <div className="owner-stat-card">

                        <div className="stat-icon green">
                            ✓
                        </div>

                        <div className="stat-info">

                            <span>Store Status</span>

                            <strong className="active-text">
                                Active
                            </strong>

                            <small>
                                Store is operational
                            </small>

                        </div>

                    </div>

                </section>


                {/* ================= LOWER GRID ================= */}

                <section className="owner-content-grid">

                    {/* RATING CARD */}

                    <div className="rating-overview-card">

                        <div className="card-heading">

                            <div>
                                <h3>Rating Overview</h3>
                                <p>
                                    Your store's overall customer rating
                                </p>
                            </div>

                            <span className="rating-badge">
                                ★ {rating > 0 ? rating.toFixed(1) : "N/A"}
                            </span>

                        </div>


                        <div className="rating-main">

                            <div className="big-rating">
                                {rating > 0
                                    ? rating.toFixed(1)
                                    : "—"}

                                <div className="stars">
                                    {"★★★★★".split("").map(
                                        (star, index) => (
                                            <span
                                                key={index}
                                                className={
                                                    index < Math.round(rating)
                                                        ? "star filled"
                                                        : "star"
                                                }
                                            >
                                                ★
                                            </span>
                                        )
                                    )}
                                </div>

                                <p>
                                    Based on {store.totalRatings}{" "}
                                    customer ratings
                                </p>

                            </div>


                            <div className="rating-progress">

                                <div className="progress-label">
                                    <span>Overall score</span>
                                    <strong>
                                        {rating > 0
                                            ? `${rating.toFixed(1)} / 5`
                                            : "No ratings"}
                                    </strong>
                                </div>

                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{
                                            width: `${ratingPercentage}%`,
                                        }}
                                    ></div>
                                </div>

                                <p>
                                    Keep providing excellent service
                                    to improve your rating.
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* QUICK ACTIONS */}

                    <div className="quick-actions-card">

                        <div className="card-heading">

                            <div>
                                <h3>Quick Actions</h3>
                                <p>Manage your store</p>
                            </div>

                        </div>


                        <a
                            href="/owner/ratings"
                            className="quick-action"
                        >
                            <div className="quick-icon">
                                ★
                            </div>

                            <div>
                                <strong>View Ratings</strong>
                                <span>
                                    See customer feedback
                                </span>
                            </div>

                            <b>→</b>
                        </a>


                        <button
                            className="quick-action"
                            onClick={() => {
                                alert(
                                    "Password update will be added next."
                                );
                            }}
                        >
                            <div className="quick-icon">
                                🔒
                            </div>

                            <div>
                                <strong>Account Security</strong>
                                <span>
                                    Manage your password
                                </span>
                            </div>

                            <b>→</b>
                        </button>

                    </div>

                </section>


                {/* FOOTER */}

                <footer className="owner-footer">
                    <span>© 2026 RateHub</span>
                    <span>Store Rating Management System</span>
                </footer>

            </main>

        </div>
    );
}

export default OwnerDashboard;