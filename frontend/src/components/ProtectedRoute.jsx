import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {

    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    // Debugging
    console.log("Token:", token);
    console.log("User data:", userData);

    // User is not logged in
    if (!token || !userData) {
        return <Navigate to="/login" replace />;
    }

    let user;

    try {
        user = JSON.parse(userData);
    } catch (error) {
        console.error("Invalid user data in localStorage");

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        return <Navigate to="/login" replace />;
    }

    console.log("Logged-in user:", user);
    console.log("User role:", user.role);
    console.log("Allowed roles:", allowedRoles);

    // Check role
    if (
        allowedRoles &&
        !allowedRoles.includes(user.role)
    ) {
        return (
            <div style={{
                textAlign: "center",
                marginTop: "100px",
                fontSize: "24px",
                color: "red"
            }}>
                Access denied
            </div>
        );
    }

    return children;
}

export default ProtectedRoute;