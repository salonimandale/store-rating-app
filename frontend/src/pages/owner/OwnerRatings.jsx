import { useEffect, useState } from "react";

function OwnerRatings() {
    const [ratings, setRatings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchRatings();
    }, []);

    const fetchRatings = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/api/owner/ratings",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch ratings");
            }

            setRatings(data.ratings || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const renderStars = (rating) => {
        return "★".repeat(rating) + "☆".repeat(5 - rating);
    };

    return (
        <div className="owner-page">

            <div className="page-header">
                <div>
                    <h1>Customer Ratings</h1>
                    <p>
                        See what customers are saying about your store.
                    </p>
                </div>

                <div className="rating-summary">
                    ⭐ {ratings.length} Reviews
                </div>
            </div>


            {loading && (
                <div className="loading">
                    Loading ratings...
                </div>
            )}


            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}


            {!loading && !error && ratings.length === 0 && (
                <div className="empty-state">
                    <div className="empty-icon">⭐</div>

                    <h2>No ratings yet</h2>

                    <p>
                        Your customer ratings will appear here.
                    </p>
                </div>
            )}


            {!loading && !error && ratings.length > 0 && (
                <div className="ratings-container">

                    {ratings.map((item) => (
                        <div
                            className="rating-card"
                            key={item.id}
                        >

                            <div className="customer-avatar">
                                {item.userName
                                    ? item.userName.charAt(0).toUpperCase()
                                    : "U"}
                            </div>


                            <div className="rating-content">

                                <div className="rating-top">

                                    <div>
                                        <h3>
                                            {item.userName}
                                        </h3>

                                        <p>
                                            {item.userEmail}
                                        </p>
                                    </div>

                                    <div className="stars">
                                        {renderStars(item.rating)}
                                    </div>

                                </div>


                                <div className="rating-value">
                                    {item.rating} / 5
                                </div>

                            </div>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default OwnerRatings;