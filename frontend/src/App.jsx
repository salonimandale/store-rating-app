import "./App.css";
import { BrowserRouter, Routes, Route,  Navigate  } from "react-router-dom";


import Login from "./pages/Login";
import Signup from "./pages/Signup";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminStores from "./pages/admin/AdminStores";
import AdminCreate from "./pages/admin/AdminCreate";
import AdminEditUser from "./pages/admin/AdminEditUser";
import AdminCreateStore from "./pages/admin/AdminCreateStore";
import AdminEditStore from "./pages/admin/AdminEditStore";

import UserDashboard from "./pages/user/UserDashboard";
import UserStores from "./pages/user/UserStores";
import RateStore from "./pages/user/RateStore";
import UserProfile from "./pages/user/UserProfile";

import OwnerDashboard from "./pages/owner/OwnerDashboard";
import OwnerRatings from "./pages/owner/OwnerRatings";

import ProtectedRoute from "./components/ProtectedRoute";


function App() {

    return (
        <BrowserRouter>

            <Routes>

                {/* ========================= */}
                {/* PUBLIC ROUTES */}
                {/* ========================= */}

                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />
                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/signup"
                    element={<Signup />}
                />

{/* ========================= */}
{/* ADMIN ROUTES */}
{/* ========================= */}

<Route
    path="/admin/dashboard"
    element={
        <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
        </ProtectedRoute>
    }
/>


<Route
    path="/admin/users"
    element={
        <ProtectedRoute allowedRoles={["admin"]}>
            <AdminUsers />
        </ProtectedRoute>
    }
/>


<Route
    path="/admin/stores"
    element={
        <ProtectedRoute allowedRoles={["admin"]}>
            <AdminStores />
        </ProtectedRoute>
    }
/>


{/* ========================= */}
{/* CREATE PAGE */}
{/* ========================= */}

<Route
    path="/admin/create"
    element={
        <ProtectedRoute allowedRoles={["admin"]}>
            <AdminCreate />
        </ProtectedRoute>
    }
/>


<Route
    path="/admin/users/create"
    element={
        <ProtectedRoute allowedRoles={["admin"]}>
            <AdminCreate />
        </ProtectedRoute>
    }
/>


{/* ========================= */}
{/* CREATE STORE */}
{/* ========================= */}

<Route
    path="/admin/stores/create"
    element={
        <ProtectedRoute allowedRoles={["admin"]}>
            <AdminCreateStore />
        </ProtectedRoute>
    }
/>


{/* ========================= */}
{/* EDIT USER */}
{/* ========================= */}

<Route
    path="/admin/users/edit/:id"
    element={
        <ProtectedRoute allowedRoles={["admin"]}>
            <AdminEditUser />
        </ProtectedRoute>
    }
/>

{/* ========================= */}
{/* EDIT STORE */}
{/* ========================= */}

<Route
    path="/admin/stores/edit/:id"
    element={
        <ProtectedRoute allowedRoles={["admin"]}>
            <AdminEditStore />
        </ProtectedRoute>
    }
/>

                {/* ========================= */}
                {/* USER ROUTES */}
                {/* ========================= */}

                <Route
                    path="/user/dashboard"
                    element={
                        <ProtectedRoute allowedRoles={["user"]}>
                            <UserDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/user/stores"
                    element={
                        <ProtectedRoute allowedRoles={["user"]}>
                            <UserStores />
                        </ProtectedRoute>
                    }
                />

                <Route
    path="/user/stores/:storeId/rate"
    element={
        <ProtectedRoute allowedRoles={["user"]}>
            <RateStore />
        </ProtectedRoute>
    }
/>

<Route
    path="/user/profile"
    element={
        <ProtectedRoute allowedRoles={["user"]}>
            <UserProfile />
        </ProtectedRoute>
    }
/>


                {/* ========================= */}
                {/* OWNER ROUTES */}
                {/* ========================= */}

              <Route
    path="/owner/dashboard"
    element={
        <ProtectedRoute allowedRoles={["store_owner"]}>
            <OwnerDashboard />
        </ProtectedRoute>
    }
/>

<Route
    path="/owner/ratings"
    element={
        <ProtectedRoute allowedRoles={["store_owner"]}>
            <OwnerRatings />
        </ProtectedRoute>
    }
/>
            </Routes>

        </BrowserRouter>
    );
}

export default App;