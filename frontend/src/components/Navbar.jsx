import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const storedUser = localStorage.getItem("user");

    const user = storedUser
        ? JSON.parse(storedUser)
        : null;

    const role = user?.role;


    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };


    return (
        <nav className="navbar">

            {/* LOGO */}

            <Link
                to={
                    role === "admin"
                        ? "/admin/dashboard"
                        : role === "owner" ||
                          role === "store_owner"
                            ? "/owner/dashboard"
                            : "/user/stores"
                }
                className="navbar-logo"
            >

                <span className="logo-icon">
                    ★
                </span>

                <span>
                    StoreRating
                </span>

            </Link>


            {/* NAVIGATION */}

            <div className="navbar-links">

                {/* =========================
                    ADMIN
                ========================= */}

                {role === "admin" && (
                    <>

                        <Link to="/admin/dashboard">
                            Dashboard
                        </Link>

                        <Link to="/admin/users">
                            Users
                        </Link>

                        <Link to="/admin/stores">
                            Stores
                        </Link>

                        <Link to="/admin/users/create">
                            Create User
                        </Link>

                        <Link to="/admin/stores/create">
                            Create Store
                        </Link>

                    </>
                )}


                {/* =========================
                    USER
                ========================= */}

                {role === "user" && (
                    <>

                        <Link to="/user/dashboard">
                            Dashboard
                        </Link>

                        <Link to="/user/stores">
                            Stores
                        </Link>

                    </>
                )}


                {/* =========================
                    OWNER
                ========================= */}

                {(role === "owner" ||
                  role === "store_owner") && (
                    <>

                        <Link to="/owner/dashboard">
                            Dashboard
                        </Link>

                        <Link to="/owner/ratings">
                            Ratings
                        </Link>

                    </>
                )}


                {/* LOGOUT */}

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </nav>
    );
}

export default Navbar;