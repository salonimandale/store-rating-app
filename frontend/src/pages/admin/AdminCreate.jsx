import { useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar";

function AdminCreate() {

    const location = useLocation();

    const isCreateUser =
        location.pathname === "/admin/users/create";

    const isCreateStore =
        location.pathname === "/admin/stores/create";


    // ===============================
    // USER FORM
    // ===============================

    const [userForm, setUserForm] = useState({
        name: "",
        email: "",
        password: "",
        address: "",
        role: "user"
    });

    const [userMessage, setUserMessage] = useState("");
    const [userError, setUserError] = useState("");


    // ===============================
    // STORE FORM
    // ===============================

    const [storeForm, setStoreForm] = useState({
        name: "",
        email: "",
        address: "",
        owner_id: ""
    });

    const [storeMessage, setStoreMessage] = useState("");
    const [storeError, setStoreError] = useState("");


    // ===============================
    // USER INPUT CHANGE
    // ===============================

    const handleUserChange = (e) => {

        setUserForm({
            ...userForm,
            [e.target.name]: e.target.value
        });

    };


    // ===============================
    // STORE INPUT CHANGE
    // ===============================

    const handleStoreChange = (e) => {

        setStoreForm({
            ...storeForm,
            [e.target.name]: e.target.value
        });

    };


    // ===============================
    // CREATE USER
    // ===============================

    const handleCreateUser = async (e) => {

        e.preventDefault();

        setUserMessage("");
        setUserError("");

        try {

            const token =
                localStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/api/admin/users",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },

                    body: JSON.stringify(userForm)
                }
            );


            const data =
                await response.json();


            if (!response.ok) {

                setUserError(
                    data.message ||
                    "Failed to create user"
                );

                return;
            }


            setUserMessage(
                "User created successfully!"
            );


            // Clear form

            setUserForm({
                name: "",
                email: "",
                password: "",
                address: "",
                role: "user"
            });


        } catch (error) {

            console.error(
                "Create user error:",
                error
            );

            setUserError(
                "Unable to connect to server"
            );

        }

    };


    // ===============================
    // CREATE STORE
    // ===============================

    const handleCreateStore = async (e) => {

        e.preventDefault();

        setStoreMessage("");
        setStoreError("");

        try {

            const token =
                localStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/api/admin/stores",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },

                    body: JSON.stringify(storeForm)
                }
            );


            const data =
                await response.json();


            if (!response.ok) {

                setStoreError(
                    data.message ||
                    "Failed to create store"
                );

                return;
            }


            setStoreMessage(
                "Store created successfully!"
            );


            // Clear form

            setStoreForm({
                name: "",
                email: "",
                address: "",
                owner_id: ""
            });


        } catch (error) {

            console.error(
                "Create store error:",
                error
            );

            setStoreError(
                "Unable to connect to server"
            );

        }

    };


    return (

        <div>

            <Navbar />


            <main className="admin-create">


                {/* =========================
                    PAGE HEADER
                ========================= */}

                <div className="page-header">

                    <div>

                        <h1>
                            {isCreateUser
                                ? "Create User"
                                : isCreateStore
                                    ? "Create Store"
                                    : "Create New"}
                        </h1>

                        <p className="page-subtitle">
                            {isCreateUser
                                ? "Add a new user or store owner"
                                : isCreateStore
                                    ? "Add a new store to the system"
                                    : "Create users and stores from the admin panel"}
                        </p>

                    </div>

                </div>


                {/* =========================
                    FORMS
                ========================= */}

                <div className="create-grid">


                    {/* =================================================
                        CREATE USER
                    ================================================= */}

                    {(isCreateUser ||
                        location.pathname === "/admin/create") && (

                        <div className="create-card">

                            <div className="create-card-header">

                                <div className="create-icon">
                                    👤
                                </div>

                                <div>

                                    <h2>
                                        Create User
                                    </h2>

                                    <p>
                                        Add a new user or store owner
                                    </p>

                                </div>

                            </div>


                            {/* USER SUCCESS */}

                            {userMessage && (

                                <div className="success-message">
                                    {userMessage}
                                </div>

                            )}


                            {/* USER ERROR */}

                            {userError && (

                                <div className="error-message">
                                    {userError}
                                </div>

                            )}


                            {/* USER FORM */}

                            <form
                                className="create-form"
                                onSubmit={handleCreateUser}
                            >

                                <label>
                                    Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter full name"
                                    value={userForm.name}
                                    onChange={handleUserChange}
                                    required
                                />


                                <label>
                                    Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter email"
                                    value={userForm.email}
                                    onChange={handleUserChange}
                                    required
                                />


                                <label>
                                    Password
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Enter password"
                                    value={userForm.password}
                                    onChange={handleUserChange}
                                    required
                                />


                                <label>
                                    Address
                                </label>

                                <textarea
                                    name="address"
                                    placeholder="Enter address"
                                    value={userForm.address}
                                    onChange={handleUserChange}
                                    required
                                />


                                <label>
                                    Role
                                </label>

                                <select
                                    name="role"
                                    value={userForm.role}
                                    onChange={handleUserChange}
                                    required
                                >

                                    <option value="user">
                                        User
                                    </option>

                                    <option value="owner">
                                        Store Owner
                                    </option>

                                    <option value="admin">
                                        Admin
                                    </option>

                                </select>


                                <button
                                    type="submit"
                                    className="create-btn"
                                >
                                    Create User
                                </button>

                            </form>

                        </div>

                    )}


                    {/* =================================================
                        CREATE STORE
                    ================================================= */}

                    {(isCreateStore ||
                        location.pathname === "/admin/create") && (

                        <div className="create-card">

                            <div className="create-card-header">

                                <div className="create-icon">
                                    🏪
                                </div>

                                <div>

                                    <h2>
                                        Create Store
                                    </h2>

                                    <p>
                                        Add a new store to the system
                                    </p>

                                </div>

                            </div>


                            {/* STORE SUCCESS */}

                            {storeMessage && (

                                <div className="success-message">
                                    {storeMessage}
                                </div>

                            )}


                            {/* STORE ERROR */}

                            {storeError && (

                                <div className="error-message">
                                    {storeError}
                                </div>

                            )}


                            {/* STORE FORM */}

                            <form
                                className="create-form"
                                onSubmit={handleCreateStore}
                            >

                                <label>
                                    Store Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter store name"
                                    value={storeForm.name}
                                    onChange={handleStoreChange}
                                    required
                                />


                                <label>
                                    Store Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter store email"
                                    value={storeForm.email}
                                    onChange={handleStoreChange}
                                    required
                                />


                                <label>
                                    Address
                                </label>

                                <textarea
                                    name="address"
                                    placeholder="Enter store address"
                                    value={storeForm.address}
                                    onChange={handleStoreChange}
                                    required
                                />


                                <label>
                                    Owner ID
                                </label>

                                <input
                                    type="number"
                                    name="owner_id"
                                    placeholder="Enter store owner ID"
                                    value={storeForm.owner_id}
                                    onChange={handleStoreChange}
                                    required
                                />


                                <button
                                    type="submit"
                                    className="create-btn"
                                >
                                    Create Store
                                </button>

                            </form>

                        </div>

                    )}

                </div>

            </main>

        </div>

    );

}

export default AdminCreate;