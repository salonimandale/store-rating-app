import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";

function AdminDashboard() {

    const [stats, setStats] = useState({
        totalUsers: 0,
        normalUsers: 0,
        storeOwners: 0,
        totalStores: 0,
        totalRatings: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const token =
                    localStorage.getItem("token");


                const response = await fetch(
                    "http://localhost:5000/api/admin/dashboard",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );


                const data =
                    await response.json();


                if (!response.ok) {

                    setError(
                        data.message ||
                        "Failed to load dashboard"
                    );

                    return;
                }


                setStats(data);


            } catch (error) {

                console.error(
                    "DASHBOARD ERROR:",
                    error
                );

                setError(
                    "Unable to connect to server"
                );

            } finally {

                setLoading(false);

            }

        };


        fetchDashboard();

    }, []);


    /* =========================
       LOADING
    ========================= */

    if (loading) {

        return (
            <>
                <Navbar />

                <div className="loading">

                    <h2>
                        Loading dashboard...
                    </h2>

                </div>
            </>
        );

    }


    /* =========================
       ERROR
    ========================= */

    if (error) {

        return (
            <>
                <Navbar />

                <div className="dashboard-container">

                    <div className="error-message">
                        {error}
                    </div>

                </div>
            </>
        );

    }


    return (
        <>

            <Navbar />


            <div className="dashboard-container">


                {/* ========================= */}
                {/* HEADER */}
                {/* ========================= */}

                <div className="dashboard-header">

                    <div>

                        <h1>
                            Admin Dashboard
                        </h1>

                        <p>
                            Welcome back, Admin 👋
                        </p>

                        <span>
                            Here's an overview of your
                            Store Rating platform.
                        </span>

                    </div>

                </div>


                {/* ========================= */}
                {/* STATISTICS */}
                {/* ========================= */}

                <div className="dashboard-cards">


                    {/* TOTAL USERS */}

                    <div className="dashboard-card">

                        <div className="card-icon">
                            👥
                        </div>

                        <h2>
                            Total Users
                        </h2>

                        <p>
                            {stats.totalUsers}
                        </p>

                        <span>
                            Registered users
                        </span>

                    </div>


                    {/* NORMAL USERS */}

                    <div className="dashboard-card">

                        <div className="card-icon">
                            👤
                        </div>

                        <h2>
                            Normal Users
                        </h2>

                        <p>
                            {stats.normalUsers}
                        </p>

                        <span>
                            Customer accounts
                        </span>

                    </div>


                    {/* STORE OWNERS */}

                    <div className="dashboard-card">

                        <div className="card-icon">
                            👔
                        </div>

                        <h2>
                            Store Owners
                        </h2>

                        <p>
                            {stats.storeOwners}
                        </p>

                        <span>
                            Store owner accounts
                        </span>

                    </div>


                    {/* STORES */}

                    <div className="dashboard-card">

                        <div className="card-icon">
                            🏪
                        </div>

                        <h2>
                            Total Stores
                        </h2>

                        <p>
                            {stats.totalStores}
                        </p>

                        <span>
                            Registered stores
                        </span>

                    </div>


                    {/* RATINGS */}

                    <div className="dashboard-card">

                        <div className="card-icon">
                            ⭐
                        </div>

                        <h2>
                            Total Ratings
                        </h2>

                        <p>
                            {stats.totalRatings}
                        </p>

                        <span>
                            Submitted ratings
                        </span>

                    </div>

                </div>


                {/* ========================= */}
                {/* QUICK ACTIONS */}
                {/* ========================= */}

                <div className="quick-actions">


                    <div className="section-title">

                        <h2>
                            Quick Actions
                        </h2>

                        <p>
                            Manage your platform
                        </p>

                    </div>


                    <div className="action-cards">


                        {/* ========================= */}
                        {/* MANAGE USERS */}
                        {/* ========================= */}

                        <Link
                            to="/admin/users"
                            className="action-card"
                        >

                            <div className="action-icon">
                                👥
                            </div>

                            <div>

                                <h3>
                                    Manage Users
                                </h3>

                                <p>
                                    View and manage all users
                                </p>

                            </div>

                            <span className="action-arrow">
                                →
                            </span>

                        </Link>


                        {/* ========================= */}
                        {/* MANAGE STORES */}
                        {/* ========================= */}

                        <Link
                            to="/admin/stores"
                            className="action-card"
                        >

                            <div className="action-icon">
                                🏪
                            </div>

                            <div>

                                <h3>
                                    Manage Stores
                                </h3>

                                <p>
                                    View and manage stores
                                </p>

                            </div>

                            <span className="action-arrow">
                                →
                            </span>

                        </Link>


                     {/* CREATE */}

<Link
    to="/admin/create"
    className="action-card"
>

    <div className="action-icon">
        ➕
    </div>

    <div>

        <h3>
            Create
        </h3>

        <p>
            Create users and stores
        </p>

    </div>

    <span className="action-arrow">
        →
    </span>

</Link>


                    </div>

                </div>

            </div>

        </>
    );
}


export default AdminDashboard;