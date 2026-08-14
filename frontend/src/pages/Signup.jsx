import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

function Signup() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        address: "",
        role: "user"
    });

    const [confirmPassword, setConfirmPassword] =
        useState("");

    const [showPassword, setShowPassword] =
        useState(false);

    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);


    // ==========================================
    // HANDLE INPUT
    // ==========================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setError("");
    };


    // ==========================================
    // HANDLE SIGNUP
    // ==========================================

    const handleSignup = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");


        if (formData.password.length < 6) {

            setError(
                "Password must contain at least 6 characters."
            );

            return;
        }


        if (
            formData.password !== confirmPassword
        ) {

            setError(
                "Passwords do not match."
            );

            return;
        }


        setLoading(true);


        try {

            const response = await fetch(
                "http://localhost:5000/api/auth/signup",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(formData)
                }
            );


            const data = await response.json();

            console.log(
                "SIGNUP RESPONSE:",
                data
            );


            if (!response.ok) {

                setError(
                    data.message ||
                    "Unable to create account."
                );

                return;
            }


            setSuccess(
                "Account created successfully! Redirecting to login..."
            );


            setTimeout(() => {

                navigate("/login");

            }, 1500);

        }
        catch (error) {

            console.error(
                "SIGNUP ERROR:",
                error
            );

            setError(
                "Unable to connect to server. Make sure the backend is running on port 5000."
            );
        }
        finally {

            setLoading(false);
        }
    };


    return (

        <div className="signup-page">

            {/* ======================================
                LEFT SIDE
            ======================================= */}

            <div className="signup-left">

                <div className="signup-brand">

                    <div className="signup-logo">
                        ★
                    </div>

                    <h1>
                        Store<span>Rate</span>
                    </h1>

                    <h2>
                        Join the community.
                    </h2>

                    <p>
                        Create your account and become
                        part of a community that helps
                        people discover great stores.
                    </p>


                    <div className="signup-features">

                        <div className="signup-feature">
                            <span>★</span>
                            <p>
                                Share honest reviews
                            </p>
                        </div>

                        <div className="signup-feature">
                            <span>🏪</span>
                            <p>
                                Grow your store
                            </p>
                        </div>

                        <div className="signup-feature">
                            <span>✓</span>
                            <p>
                                Build trusted connections
                            </p>
                        </div>

                    </div>

                </div>

            </div>


            {/* ======================================
                RIGHT SIDE
            ======================================= */}

            <div className="signup-right">

                <div className="signup-box">

                    <div className="signup-mobile-logo">
                        ★ Store<span>Rate</span>
                    </div>


                    <div className="signup-heading">

                        <h2>
                            Create Account
                        </h2>

                        <p>
                            Join StoreRate today
                        </p>

                    </div>


                    {/* ERROR */}

                    {error && (

                        <div className="signup-error">

                            <span>!</span>

                            <p>
                                {error}
                            </p>

                        </div>

                    )}


                    {/* SUCCESS */}

                    {success && (

                        <div className="signup-success">

                            <span>✓</span>

                            <p>
                                {success}
                            </p>

                        </div>

                    )}


                    <form
                        className="signup-form"
                        onSubmit={handleSignup}
                    >

                        {/* NAME */}

                        <div className="signup-input-group">

                            <label htmlFor="signup-name">
                                Full Name
                            </label>

                            <div className="signup-input-wrapper">

                                <span>
                                    👤
                                </span>

                                <input
                                    id="signup-name"
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    required
                                />

                            </div>

                        </div>


                        {/* EMAIL */}

                        <div className="signup-input-group">

                            <label htmlFor="signup-email">
                                Email Address
                            </label>

                            <div className="signup-input-wrapper">

                                <span>
                                    ✉
                                </span>

                                <input
                                    id="signup-email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    autoComplete="email"
                                    required
                                />

                            </div>

                        </div>


                        {/* ADDRESS */}

                        <div className="signup-input-group">

                            <label htmlFor="signup-address">
                                Address
                            </label>

                            <div className="signup-input-wrapper">

                                <span>
                                    📍
                                </span>

                                <input
                                    id="signup-address"
                                    name="address"
                                    type="text"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Enter your address"
                                    autoComplete="street-address"
                                    required
                                />

                            </div>

                        </div>


                        {/* ROLE */}

                        <div className="signup-input-group">

                            <label>
                                Choose your account type
                            </label>


                            <div className="signup-role-options">

                                {/* USER */}

                                <label
                                    className={
                                        `signup-role-card ${
                                            formData.role === "user"
                                                ? "selected"
                                                : ""
                                        }`
                                    }
                                >

                                    <input
                                        type="radio"
                                        name="role"
                                        value="user"
                                        checked={
                                            formData.role === "user"
                                        }
                                        onChange={handleChange}
                                    />

                                    <div className="signup-role-icon">
                                        👤
                                    </div>

                                    <div className="signup-role-info">

                                        <strong>
                                            User
                                        </strong>

                                        <small>
                                            Rate & review stores
                                        </small>

                                    </div>

                                </label>


                                {/* STORE OWNER */}

                                <label
                                    className={
                                        `signup-role-card ${
                                            formData.role === "store_owner"
                                                ? "selected"
                                                : ""
                                        }`
                                    }
                                >

                                    <input
                                        type="radio"
                                        name="role"
                                        value="store_owner"
                                        checked={
                                            formData.role === "store_owner"
                                        }
                                        onChange={handleChange}
                                    />

                                    <div className="signup-role-icon">
                                        🏪
                                    </div>

                                    <div className="signup-role-info">

                                        <strong>
                                            Store Owner
                                        </strong>

                                        <small>
                                            Manage your store
                                        </small>

                                    </div>

                                </label>

                            </div>

                        </div>


                        {/* PASSWORD */}

                        <div className="signup-input-group">

                            <label htmlFor="signup-password">
                                Password
                            </label>

                            <div className="signup-input-wrapper">

                                <span>
                                    🔒
                                </span>

                                <input
                                    id="signup-password"
                                    name="password"
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Minimum 6 characters"
                                    autoComplete="new-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="signup-show-password"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                >
                                    {showPassword
                                        ? "Hide"
                                        : "Show"}
                                </button>

                            </div>

                        </div>


                        {/* CONFIRM PASSWORD */}

                        <div className="signup-input-group">

                            <label htmlFor="signup-confirm-password">
                                Confirm Password
                            </label>

                            <div className="signup-input-wrapper">

                                <span>
                                    🔒
                                </span>

                                <input
                                    id="signup-confirm-password"
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(
                                            e.target.value
                                        )
                                    }
                                    placeholder="Re-enter your password"
                                    autoComplete="new-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="signup-show-password"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword
                                        )
                                    }
                                >
                                    {showConfirmPassword
                                        ? "Hide"
                                        : "Show"}
                                </button>

                            </div>

                        </div>


                        {/* SIGNUP BUTTON */}

                        <button
                            type="submit"
                            className="signup-submit"
                            disabled={loading}
                        >

                            {loading ? (

                                <>
                                    <span className="signup-spinner"></span>
                                    Creating Account...
                                </>

                            ) : (

                                <>
                                    Create Account
                                    <span>→</span>
                                </>

                            )}

                        </button>

                    </form>


                    {/* LOGIN LINK */}

                    <div className="signup-login-link">

                        <span>
                            Already have an account?
                        </span>

                        <Link to="/login">
                            Sign In
                        </Link>

                    </div>


                    <p className="signup-footer">
                        © 2026 StoreRate. All rights reserved.
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Signup;