import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";

function AdminStores() {

    const [stores, setStores] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [sortBy, setSortBy] = useState("name");
    const [order, setOrder] = useState("ASC");


    // ===============================
    // FETCH STORES
    // ===============================

    const fetchStores = async () => {

        try {

            setLoading(true);
            setError("");

            const token =
                localStorage.getItem("token");

            const params =
                new URLSearchParams();


            // SEARCH
            if (search.trim() !== "") {

                params.append(
                    "name",
                    search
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


            const response =
                await fetch(
                    `http://localhost:5000/api/admin/stores?${params.toString()}`,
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
                    "Failed to fetch stores"
                );

                return;
            }


            setStores(
                data.stores || []
            );


        } catch (error) {

            console.error(
                "Store fetch error:",
                error
            );

            setError(
                "Unable to connect to server"
            );

        } finally {

            setLoading(false);

        }

    };


    // ===============================
    // LOAD STORES
    // ===============================

    useEffect(() => {

        fetchStores();

    }, [sortBy, order]);


    // ===============================
    // SEARCH
    // ===============================

    const handleSearch = (e) => {

        e.preventDefault();

        fetchStores();

    };


    // ===============================
    // DELETE STORE
    // ===============================

    const handleDelete = async (storeId) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this store?"
            );


        if (!confirmDelete) {
            return;
        }


        try {

            const token =
                localStorage.getItem("token");


            const response =
                await fetch(
                    `http://localhost:5000/api/admin/stores/${storeId}`,
                    {
                        method: "DELETE",

                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                alert(
                    data.message ||
                    "Failed to delete store"
                );

                return;
            }


            alert(
                "Store deleted successfully!"
            );


            // Refresh store list
            fetchStores();


        } catch (error) {

            console.error(
                "Delete store error:",
                error
            );

            alert(
                "Unable to connect to server"
            );

        }

    };


    return (

        <div>

            <Navbar />


            <main className="admin-stores">


                {/* =========================
                    PAGE HEADER
                ========================= */}

                <div className="page-header">

                    <div>

                        <h1>
                            Store Management
                        </h1>

                        <p className="page-subtitle">
                            Manage and monitor all registered stores
                        </p>

                    </div>


                    {/* HEADER ACTIONS */}

                    <div className="page-header-actions">

                        <Link
                            to="/admin/stores/create"
                            className="create-page-btn"
                        >
                            + Create Store
                        </Link>


                        <div className="store-count">

                            <span>
                                Total Stores
                            </span>

                            <strong>
                                {stores.length}
                            </strong>

                        </div>

                    </div>

                </div>


                {/* =========================
                    CONTROLS
                ========================= */}

                <div className="store-controls">


                    {/* SEARCH */}

                    <form
                        className="search-form"
                        onSubmit={handleSearch}
                    >

                        <input
                            type="text"
                            placeholder="Search store by name..."
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                        />

                        <button type="submit">
                            Search
                        </button>

                    </form>


                    {/* SORT */}

                    <div className="sort-controls">

                        <label>
                            Sort By
                        </label>


                        <select
                            value={sortBy}
                            onChange={(e) =>
                                setSortBy(
                                    e.target.value
                                )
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

                            <option value="rating">
                                Rating
                            </option>

                        </select>


                        <select
                            value={order}
                            onChange={(e) =>
                                setOrder(
                                    e.target.value
                                )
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

                </div>


                {/* =========================
                    LOADING
                ========================= */}

                {loading && (

                    <div className="state-message">

                        Loading stores...

                    </div>

                )}


                {/* =========================
                    ERROR
                ========================= */}

                {!loading && error && (

                    <div className="error-message">

                        {error}

                    </div>

                )}


                {/* =========================
                    EMPTY
                ========================= */}

                {!loading &&
                    !error &&
                    stores.length === 0 && (

                        <div className="state-message">

                            No stores found.

                        </div>

                    )}


                {/* =========================
                    STORES TABLE
                ========================= */}

                {!loading &&
                    !error &&
                    stores.length > 0 && (

                        <div className="table-container">

                            <table className="admin-table">

                                <thead>

                                    <tr>

                                        <th>
                                            ID
                                        </th>

                                        <th>
                                            Store Name
                                        </th>

                                        <th>
                                            Email
                                        </th>

                                        <th>
                                            Address
                                        </th>

                                        <th>
                                            Rating
                                        </th>

                                        <th>
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {stores.map(
                                        (store) => (

                                            <tr
                                                key={
                                                    store.id
                                                }
                                            >

                                                <td>
                                                    {store.id}
                                                </td>


                                                <td className="store-name">

                                                    {store.name}

                                                </td>


                                                <td>
                                                    {store.email}
                                                </td>


                                                <td>
                                                    {store.address}
                                                </td>


                                                <td>

                                                    {store.rating !== null &&
                                                    store.rating !== undefined ? (

                                                        <span className="rating-badge">

                                                            ⭐{" "}
                                                            {store.rating}

                                                        </span>

                                                    ) : (

                                                        <span className="no-rating">

                                                            No ratings

                                                        </span>

                                                    )}

                                                </td>


                                                {/* =========================
                                                    ACTIONS
                                                ========================= */}

                                                <td className="action-buttons">

                                                    <Link
                                                        to={`/admin/stores/edit/${store.id}`}
                                                        className="edit-btn"
                                                    >
                                                        Edit
                                                    </Link>


                                                    <button
                                                        type="button"
                                                        className="delete-btn"
                                                        onClick={() =>
                                                            handleDelete(
                                                                store.id
                                                            )
                                                        }
                                                    >
                                                        Delete
                                                    </button>

                                                </td>

                                            </tr>

                                        )
                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

            </main>

        </div>

    );

}

export default AdminStores;