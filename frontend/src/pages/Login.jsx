import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    // ==========================================
    // HANDLE LOGIN
    // ==========================================

    const handleLogin = async (e) => {

        e.preventDefault();

        setError("");

        if (!email.trim() || !password) {
            setError("Please enter email and password");
            return;
        }

        setLoading(true);

        try {

            localStorage.removeItem("token");
            localStorage.removeItem("user");


            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email: email.trim(),
                        password: password
                    })
                }
            );


            const data = await response.json();

            console.log("LOGIN RESPONSE:", data);


            if (!response.ok) {

                setError(
                    data.message || "Invalid email or password"
                );

                return;
            }


            if (!data.token) {

                setError(
                    "Login failed: token was not received."
                );

                return;
            }


            if (!data.user) {

                setError(
                    "Login failed: user information was not received."
                );

                return;
            }


            localStorage.setItem(
                "token",
                data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );


            const role = data.user.role;

            console.log("USER ROLE:", role);


            // ==========================================
            // ROLE BASED REDIRECTION
            // ==========================================

            if (role === "admin") {

                navigate("/admin/dashboard");
                return;
            }


            if (role === "user") {

                navigate("/user/dashboard");
                return;
            }


            if (
                role === "owner" ||
                role === "store_owner"
            ) {

                navigate("/owner/dashboard");
                return;
            }


            localStorage.removeItem("token");
            localStorage.removeItem("user");

            setError(
                `Unknown user role: ${role}`
            );

        }
        catch (error) {

            console.error(
                "LOGIN ERROR:",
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

        <div className="login-page">

            {/* ======================================
                LEFT SIDE
            ======================================= */}

            <div className="login-left">

                <div className="login-brand">

                    <div className="login-logo">
                        ★
                    </div>

                    <h1>
                        Store<span>Rate</span>
                    </h1>

                    <h2>
                        Discover. Rate. Share.
                    </h2>

                    <p>
                        Find the best stores around you,
                        share your experience and help
                        others make better choices.
                    </p>


                    <div className="login-features">

                        <div className="login-feature">
                            <span>★</span>
                            <p>
                                Rate your favorite stores
                            </p>
                        </div>

                        <div className="login-feature">
                            <span>✓</span>
                            <p>
                                Discover trusted businesses
                            </p>
                        </div>

                        <div className="login-feature">
                            <span>♥</span>
                            <p>
                                Share your experience
                            </p>
                        </div>

                    </div>

                </div>

            </div>


            {/* ======================================
                RIGHT SIDE
            ======================================= */}

            <div className="login-right">

                <div className="login-box">

                    <div className="login-mobile-logo">
                        ★ Store<span>Rate</span>
                    </div>


                    <div className="login-heading">

                        <h2>
                            Welcome Back!
                        </h2>

                        <p>
                            Sign in to continue to StoreRate
                        </p>

                    </div>


                    {/* ERROR */}

                    {error && (

                        <div className="login-error">

                            <span>!</span>

                            <p>
                                {error}
                            </p>

                        </div>

                    )}


                    <form
                        className="login-form"
                        onSubmit={handleLogin}
                    >

                        {/* EMAIL */}

                        <div className="login-input-group">

                            <label htmlFor="login-email">
                                Email Address
                            </label>

                            <div className="login-input-wrapper">

                                <span>
                                    ✉
                                </span>

                                <input
                                    id="login-email"
                                    type="email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    placeholder="Enter your email"
                                    autoComplete="email"
                                    required
                                />

                            </div>

                        </div>


                        {/* PASSWORD */}

                        <div className="login-input-group">

                            <label htmlFor="login-password">
                                Password
                            </label>

                            <div className="login-input-wrapper">

                                <span>
                                    🔒
                                </span>

                                <input
                                    id="login-password"
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="login-show-password"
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


                        {/* LOGIN BUTTON */}

                        <button
                            type="submit"
                            className="login-submit"
                            disabled={loading}
                        >

                            {loading ? (
                                <>
                                    <span className="login-spinner"></span>
                                    Logging in...
                                </>
                            ) : (
                                <>
                                    Sign In
                                    <span>→</span>
                                </>
                            )}

                        </button>

                    </form>


                    {/* SIGNUP LINK */}

                    <div className="login-signup-link">

                        <span>
                            Don't have an account?
                        </span>

                        <Link to="/signup">
                            Create Account
                        </Link>

                    </div>


                    <p className="login-footer">
                        © 2026 StoreRate. All rights reserved.
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;