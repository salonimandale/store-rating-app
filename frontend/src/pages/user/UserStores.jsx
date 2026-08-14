import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function UserStores() {

    const [stores, setStores] = useState([]);
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("name");
    const [order, setOrder] = useState("ASC");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();


    // =====================================
    // FETCH STORES
    // =====================================

    useEffect(() => {
        fetchStores();
    }, [sortBy, order]);


    const fetchStores = async () => {

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://localhost:5000/api/user/stores?sortBy=${sortBy}&order=${order}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to fetch stores"
                );
            }

            setStores(data.stores || []);

        } catch (error) {

            console.error(error);
            setError(error.message);

        } finally {

            setLoading(false);

        }
    };


    // =====================================
    // SEARCH
    // =====================================

    const filteredStores = stores.filter((store) =>
        store.name
            .toLowerCase()
            .includes(search.toLowerCase())
    );


    // =====================================
    // STARS
    // =====================================

    const renderStars = (rating) => {

        const value = Number(rating) || 0;

        return (
            <div className="store-stars">

                {[1, 2, 3, 4, 5].map((star) => (

                    <span
                        key={star}
                        className={
                            star <= value
                                ? "store-star active"
                                : "store-star"
                        }
                    >
                        ★
                    </span>

                ))}

            </div>
        );
    };


    // =====================================
    // LOGOUT
    // =====================================

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };


    return (

        <div className="user-dashboard">

            {/* ================================= */}
            {/* HEADER */}
            {/* ================================= */}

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
                        U
                    </div>

                    <button
                        className="logout-btn"
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

            </header>


            {/* ================================= */}
            {/* MAIN */}
            {/* ================================= */}

            <main className="user-main">

                <div className="stores-page-header">

                    <div>

                        <p className="small-heading">
                            STORE DIRECTORY
                        </p>

                        <h1>
                            Discover Stores 🏪
                        </h1>

                        <p>
                            Find stores, check ratings and
                            share your experience.
                        </p>

                    </div>


                    <button
                        className="back-dashboard-btn"
                        onClick={() =>
                            navigate("/user/dashboard")
                        }
                    >
                        ← Dashboard
                    </button>

                </div>


                {/* ================================= */}
                {/* SEARCH + SORT */}
                {/* ================================= */}

                <div className="store-controls">

                    <div className="store-search-box">

                        <span>🔍</span>

                        <input
                            type="text"
                            placeholder="Search stores..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>


                    <select
                        value={sortBy}
                        onChange={(e) =>
                            setSortBy(e.target.value)
                        }
                    >
                        <option value="name">
                            Sort by Name
                        </option>

                        <option value="rating">
                            Sort by Rating
                        </option>
                    </select>


                    <button
                        className="sort-order-btn"
                        onClick={() =>
                            setOrder(
                                order === "ASC"
                                    ? "DESC"
                                    : "ASC"
                            )
                        }
                    >
                        {order === "ASC"
                            ? "↑"
                            : "↓"}
                    </button>

                </div>


                {/* ================================= */}
                {/* LOADING */}
                {/* ================================= */}

                {loading && (

                    <div className="store-message">
                        Loading stores...
                    </div>

                )}


                {/* ================================= */}
                {/* ERROR */}
                {/* ================================= */}

                {error && (

                    <div className="store-error">
                        {error}
                    </div>

                )}


                {/* ================================= */}
                {/* NO STORES */}
                {/* ================================= */}

                {!loading &&
                    !error &&
                    filteredStores.length === 0 && (

                        <div className="store-message">

                            <div className="empty-store-icon">
                                🏪
                            </div>

                            <h2>
                                No Stores Found
                            </h2>

                            <p>
                                Try a different search.
                            </p>

                        </div>

                    )}


                {/* ================================= */}
                {/* STORE CARDS */}
                {/* ================================= */}

                {!loading &&
                    !error &&
                    filteredStores.length > 0 && (

                        <div className="stores-grid">

                            {filteredStores.map((store) => (

                                <div
                                    className="store-card"
                                    key={store.id}
                                >

                                    <div className="store-card-top">

                                        <div className="store-icon">
                                            🏪
                                        </div>

                                        <span className="store-id">
                                            #{store.id}
                                        </span>

                                    </div>


                                    <h2>
                                        {store.name}
                                    </h2>


                                    <p className="store-address">
                                        📍 {store.address}
                                    </p>


                                    {/* OVERALL RATING */}

                                    <div className="store-rating-section">

                                        {renderStars(
                                            store.overallRating
                                        )}

                                        <strong>
                                            {store.overallRating !== null
                                                ? store.overallRating
                                                : "—"}
                                        </strong>

                                    </div>


                                    <p className="rating-count">

                                        {store.ratingCount || 0}
                                        {" "}
                                        rating
                                        {store.ratingCount === 1
                                            ? ""
                                            : "s"}

                                    </p>


                                    {/* USER RATING */}

                                    <div className="your-rating">

                                        <span>
                                            Your Rating
                                        </span>


                                        {store.userRating ? (

                                            <strong className="rated-user">

                                                ⭐{" "}
                                                {store.userRating}/5

                                            </strong>

                                        ) : (

                                            <span className="not-rated">
                                                Not rated
                                            </span>

                                        )}

                                    </div>


                                    {/* BUTTON */}

                                    <button
                                        className="rate-store-btn"
                                        onClick={() =>
                                            navigate(
                                                `/user/stores/${store.id}/rate`
                                            )
                                        }
                                    >

                                        {store.userRating
                                            ? "✏️ Modify Rating"
                                            : "⭐ Rate Store"}

                                        {" →"}

                                    </button>

                                </div>

                            ))}

                        </div>

                    )}

            </main>

        </div>
    );
}

export default UserStores;