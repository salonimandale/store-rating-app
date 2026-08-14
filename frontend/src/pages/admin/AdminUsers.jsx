import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";

function AdminUsers() {

    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [role, setRole] = useState("");

    const [sortBy, setSortBy] = useState("name");
    const [order, setOrder] = useState("ASC");

    const [deleteLoading, setDeleteLoading] = useState(null);


    const fetchUsers = async () => {

    try {

        setLoading(true);
        setError("");


        // ==========================================
        // GET TOKEN
        // ==========================================

        const token = localStorage.getItem("token");


        console.log(
            "ADMIN USERS TOKEN:",
            token
        );


        // ==========================================
        // TOKEN CHECK
        // ==========================================

        if (!token) {

            setError(
                "You are not logged in. Please login again."
            );

            return;

        }


        // ==========================================
        // CREATE QUERY PARAMETERS
        // ==========================================

        const params = new URLSearchParams();


        // SEARCH

        if (search.trim() !== "") {

            params.append(
                "name",
                search.trim()
            );

        }


        // ROLE FILTER

        if (role !== "") {

            params.append(
                "role",
                role
            );

        }


        // SORT

        params.append(
            "sortBy",
            sortBy
        );

        params.append(
            "order",
            order
        );


        // ==========================================
        // API REQUEST
        // ==========================================

        const response = await fetch(
            `http://localhost:5000/api/admin/users?${params.toString()}`,
            {
                method: "GET",

                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
        );


        // ==========================================
        // RESPONSE
        // ==========================================

        const data = await response.json();


        console.log(
            "ADMIN USERS RESPONSE:",
            data
        );


        // ==========================================
        // ERROR RESPONSE
        // ==========================================

        if (!response.ok) {

            setError(
                data.message ||
                "Failed to fetch users"
            );

            return;

        }


        // ==========================================
        // SUCCESS
        // ==========================================

        setUsers(
            data.users || []
        );


    }

    catch (error) {

        console.error(
            "User fetch error:",
            error
        );

        setError(
            "Unable to connect to server"
        );

    }

    finally {

        setLoading(false);

    }

};


    // =====================================================
    // LOAD USERS
    // =====================================================

    useEffect(() => {

        fetchUsers();

    }, [role, sortBy, order]);


    // =====================================================
    // SEARCH
    // =====================================================

    const handleSearch = (e) => {

        e.preventDefault();

        fetchUsers();

    };


    // =====================================================
    // DELETE USER
    // =====================================================

    const handleDeleteUser = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );


        if (!confirmDelete) {
            return;
        }


        try {

            setDeleteLoading(id);

            const token =
                localStorage.getItem("token");


            if (!token) {

                alert("You are not logged in.");

                return;
            }


            const response = await fetch(
                `http://localhost:5000/api/admin/users/${id}`,
                {
                    method: "DELETE",

                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );


            const data = await response.json();


            if (!response.ok) {

                alert(
                    data.message ||
                    "Failed to delete user"
                );

                return;
            }


            // Remove deleted user immediately
            setUsers((currentUsers) =>
                currentUsers.filter(
                    (user) => user.id !== id
                )
            );


            alert(
                "User deleted successfully!"
            );


        } catch (error) {

            console.error(
                "Delete user error:",
                error
            );


            alert(
                "Unable to connect to server."
            );

        } finally {

            setDeleteLoading(null);

        }

    };


    // =====================================================
    // CLEAR FILTERS
    // =====================================================

    const handleClearFilters = () => {

        setSearch("");
        setRole("");
        setSortBy("name");
        setOrder("ASC");

    };


    // =====================================================
    // JSX
    // =====================================================

    return (

        <div>

            <Navbar />


            <main className="admin-users">


                {/* =================================================
                    PAGE HEADER
                ================================================= */}

                <div className="page-header">

                    <div>

                        <h1>
                            User Management
                        </h1>

                        <p className="page-subtitle">
                            Manage and monitor all registered users
                        </p>

                    </div>


                    <div className="page-header-actions">


                        {/* CREATE USER */}

                        <Link
                            to="/admin/users/create"
                            className="create-page-btn"
                        >
                            + Create User
                        </Link>


                        {/* USER COUNT */}

                        <div className="user-count">

                            <span>
                                Total Users
                            </span>

                            <strong>
                                {users.length}
                            </strong>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    CONTROLS
                ================================================= */}

                <div className="user-controls">


                    {/* SEARCH */}

                    <form
                        className="search-form"
                        onSubmit={handleSearch}
                    >

                        <input
                            type="text"
                            placeholder="Search user by name..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                        <button type="submit">
                            Search
                        </button>

                    </form>


                    {/* ROLE FILTER */}

                    <div className="filter-control">

                        <label>
                            Role
                        </label>

                        <select
                            value={role}
                            onChange={(e) =>
                                setRole(e.target.value)
                            }
                        >

                            <option value="">
                                All Roles
                            </option>

                            <option value="user">
                                User
                            </option>

                            <option value="owner">
                                Owner
                            </option>

                            <option value="admin">
                                Admin
                            </option>

                        </select>

                    </div>


                    {/* SORT */}

                    <div className="sort-controls">

                        <label>
                            Sort By
                        </label>


                        <select
                            value={sortBy}
                            onChange={(e) =>
                                setSortBy(e.target.value)
                            }
                        >

                            <option value="name">
                                Name
                            </option>

                            <option value="email">
                                Email
                            </option>

                            <option value="address">
                                Address
                            </option>

                            <option value="role">
                                Role
                            </option>

                        </select>


                        <select
                            value={order}
                            onChange={(e) =>
                                setOrder(e.target.value)
                            }
                        >

                            <option value="ASC">
                                Ascending
                            </option>

                            <option value="DESC">
                                Descending
                            </option>

                        </select>

                    </div>


                    {/* CLEAR FILTERS */}

                    <button
                        type="button"
                        className="clear-filter-btn"
                        onClick={handleClearFilters}
                    >
                        Clear
                    </button>

                </div>


                {/* =================================================
                    LOADING
                ================================================= */}

                {loading && (

                    <div className="state-message">

                        Loading users...

                    </div>

                )}


                {/* =================================================
                    ERROR
                ================================================= */}

                {!loading && error && (

                    <div className="error-message">

                        {error}

                    </div>

                )}


                {/* =================================================
                    EMPTY
                ================================================= */}

                {!loading &&
                    !error &&
                    users.length === 0 && (

                        <div className="state-message">

                            No users found.

                        </div>

                    )}


                {/* =================================================
                    USERS TABLE
                ================================================= */}

                {!loading &&
                    !error &&
                    users.length > 0 && (

                        <div className="table-container">

                            <table className="admin-table">


                                {/* TABLE HEADER */}

                                <thead>

                                    <tr>

                                        <th>
                                            ID
                                        </th>

                                        <th>
                                            Name
                                        </th>

                                        <th>
                                            Email
                                        </th>

                                        <th>
                                            Address
                                        </th>

                                        <th>
                                            Role
                                        </th>

                                        <th>
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                {/* TABLE BODY */}

                                <tbody>

                                    {users.map((user) => (

                                        <tr key={user.id}>


                                            {/* ID */}

                                            <td>
                                                {user.id}
                                            </td>


                                            {/* NAME */}

                                            <td className="user-name">
                                                {user.name}
                                            </td>


                                            {/* EMAIL */}

                                            <td>
                                                {user.email}
                                            </td>


                                            {/* ADDRESS */}

                                            <td>
                                                {user.address}
                                            </td>


                                            {/* ROLE */}

                                            <td>

                                                <span
                                                    className={
                                                        `role-badge role-${user.role}`
                                                    }
                                                >
                                                    {user.role}
                                                </span>

                                            </td>


                                            {/* ACTIONS */}

                                            <td className="user-actions">


                                                {/* EDIT */}

                                                <Link
                                                    to={`/admin/users/edit/${user.id}`}
                                                    className="edit-btn"
                                                >
                                                    Edit
                                                </Link>


                                                {/* DELETE */}

                                                <button
                                                    className="delete-btn"
                                                    onClick={() =>
                                                        handleDeleteUser(
                                                            user.id
                                                        )
                                                    }
                                                    disabled={
                                                        deleteLoading === user.id
                                                    }
                                                >

                                                    {deleteLoading === user.id
                                                        ? "Deleting..."
                                                        : "Delete"}

                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

            </main>

        </div>

    );

}

export default AdminUsers;