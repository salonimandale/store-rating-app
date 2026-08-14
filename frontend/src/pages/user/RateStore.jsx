import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function RateStore() {

    const { storeId } = useParams();
    const navigate = useNavigate();

    const [store, setStore] = useState(null);
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");


    // =====================================
    // FETCH STORE
    // =====================================

    useEffect(() => {
        fetchStore();
    }, [storeId]);


    const fetchStore = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/api/user/stores",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to fetch store"
                );
            }

            const selectedStore = data.stores.find(
                (item) =>
                    String(item.id) === String(storeId)
            );

            if (!selectedStore) {
                setError("Store not found");
                return;
            }

            setStore(selectedStore);

            // Existing rating
            if (selectedStore.userRating) {
                setRating(
                    Number(selectedStore.userRating)
                );
            }

        } catch (error) {

            console.error(error);
            setError(error.message);

        } finally {

            setLoading(false);

        }
    };


    // =====================================
    // SUBMIT / UPDATE RATING
    // =====================================

    const submitRating = async () => {

        if (rating < 1 || rating > 5) {
            setError("Please select a rating from 1 to 5");
            return;
        }

        setSubmitting(true);
        setError("");
        setMessage("");

        try {

            const token = localStorage.getItem("token");

            const hasExistingRating =
                store?.userRating !== null &&
                store?.userRating !== undefined;

            const method =
                hasExistingRating
                    ? "PUT"
                    : "POST";

            const response = await fetch(
                `http://localhost:5000/api/user/stores/${storeId}/rating`,
                {
                    method: method,

                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        rating: rating
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to submit rating"
                );
            }

            setMessage(data.message);

            // Wait briefly then return to stores
            setTimeout(() => {
                navigate("/user/stores");
            }, 1200);

        } catch (error) {

            console.error(error);
            setError(error.message);

        } finally {

            setSubmitting(false);

        }
    };


    // =====================================
    // LOADING
    // =====================================

    if (loading) {

        return (
            <div className="rating-page">

                <div className="rating-loading">
                    Loading store...
                </div>

            </div>
        );
    }


    // =====================================
    // ERROR
    // =====================================

    if (error && !store) {

        return (
            <div className="rating-page">

                <div className="rating-error">

                    <h2>Something went wrong</h2>

                    <p>{error}</p>

                    <button
                        onClick={() =>
                            navigate("/user/stores")
                        }
                    >
                        ← Back to Stores
                    </button>

                </div>

            </div>
        );
    }


    return (

        <div className="rating-page">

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

            </header>


            {/* ================================= */}
            {/* RATING CONTENT */}
            {/* ================================= */}

            <main className="rating-main">

                <button
                    className="back-rating-btn"
                    onClick={() =>
                        navigate("/user/stores")
                    }
                >
                    ← Back to Stores
                </button>


                <div className="rating-container">

                    <div className="rating-store-icon">
                        🏪
                    </div>

                    <p className="small-heading">
                        STORE RATING
                    </p>

                    <h1>
                        {store?.name}
                    </h1>

                    <p className="rating-address">
                        📍 {store?.address}
                    </p>


                    <div className="rating-divider"></div>


                    <h2>
                        {store?.userRating
                            ? "Update your rating"
                            : "How would you rate this store?"}
                    </h2>

                    <p className="rating-description">
                        Your feedback helps other customers
                        make better decisions.
                    </p>


                    {/* ================================= */}
                    {/* STARS */}
                    {/* ================================= */}

                    <div className="big-stars">

                        {[1, 2, 3, 4, 5].map((star) => (

                            <button
                                key={star}
                                className={
                                    star <=
                                    (hoverRating || rating)
                                        ? "big-star selected"
                                        : "big-star"
                                }
                                onClick={() =>
                                    setRating(star)
                                }
                                onMouseEnter={() =>
                                    setHoverRating(star)
                                }
                                onMouseLeave={() =>
                                    setHoverRating(0)
                                }
                            >
                                ★
                            </button>

                        ))}

                    </div>


                    <div className="selected-rating">

                        {rating === 0
                            ? "Select your rating"
                            : `${rating} out of 5 stars`}

                    </div>


                    {/* ================================= */}
                    {/* SUCCESS / ERROR */}
                    {/* ================================= */}

                    {message && (
                        <div className="rating-success">
                            ✓ {message}
                        </div>
                    )}

                    {error && (
                        <div className="rating-error-message">
                            {error}
                        </div>
                    )}


                    {/* ================================= */}
                    {/* SUBMIT */}
                    {/* ================================= */}

                    <button
                        className="submit-rating-btn"
                        onClick={submitRating}
                        disabled={
                            rating === 0 ||
                            submitting
                        }
                    >

                        {submitting
                            ? "Submitting..."
                            : store?.userRating
                                ? "Update Rating"
                                : "Submit Rating"}

                    </button>

                </div>

            </main>

        </div>
    );
}

export default RateStore;