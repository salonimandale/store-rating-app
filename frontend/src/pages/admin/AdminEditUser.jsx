import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";

function AdminEditUser() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
        role: "user"
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");


    // ===============================
    // FETCH USER
    // ===============================

    useEffect(() => {

        const fetchUser = async () => {

            try {

                const token =
                    localStorage.getItem("token");

                const response = await fetch(
                    `http://localhost:5000/api/admin/users/${id}`,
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
                        "Failed to load user"
                    );

                    return;
                }


                const user =
                    data.user || data;


                setForm({
                    name: user.name || "",
                    email: user.email || "",
                    address: user.address || "",
                    role: user.role || "user"
                });


            } catch (error) {

                console.error(
                    "Fetch user error:",
                    error
                );

                setError(
                    "Unable to connect to server"
                );

            } finally {

                setLoading(false);

            }

        };


        fetchUser();

    }, [id]);


    // ===============================
    // INPUT CHANGE
    // ===============================

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };


    // ===============================
    // UPDATE USER
    // ===============================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setSaving(true);
        setError("");
        setMessage("");


        try {

            const token =
                localStorage.getItem("token");


            const response = await fetch(
                `http://localhost:5000/api/admin/users/${id}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json",

                        Authorization:
                            `Bearer ${token}`
                    },

                    body: JSON.stringify(form)
                }
            );


            const data =
                await response.json();


            if (!response.ok) {

                setError(
                    data.message ||
                    "Failed to update user"
                );

                return;
            }


            setMessage(
                "User updated successfully!"
            );


            // Go back to users page
            setTimeout(() => {

                navigate("/admin/users");

            }, 1000);


        } catch (error) {

            console.error(
                "Update user error:",
                error
            );

            setError(
                "Unable to connect to server"
            );

        } finally {

            setSaving(false);

        }

    };


    // ===============================
    // LOADING
    // ===============================

    if (loading) {

        return (
            <>
                <Navbar />

                <div className="loading">

                    <h2>
                        Loading user...
                    </h2>

                </div>
            </>
        );

    }


    // ===============================
    // PAGE
    // ===============================

    return (

        <div>

            <Navbar />


            <main className="admin-edit">

                <div className="edit-container">


                    {/* HEADER */}

                    <div className="page-header">

                        <div>

                            <h1>
                                Edit User
                            </h1>

                            <p className="page-subtitle">
                                Update user information
                            </p>

                        </div>

                    </div>


                    {/* ERROR */}

                    {error && (

                        <div className="error-message">

                            {error}

                        </div>

                    )}


                    {/* SUCCESS */}

                    {message && (

                        <div className="success-message">

                            {message}

                        </div>

                    )}


                    {/* FORM */}

                    <div className="edit-card">

                        <form
                            className="create-form"
                            onSubmit={handleSubmit}
                        >


                            {/* NAME */}

                            <label>
                                Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter full name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />


                            {/* EMAIL */}

                            <label>
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />


                            {/* ADDRESS */}

                            <label>
                                Address
                            </label>

                            <textarea
                                name="address"
                                placeholder="Enter address"
                                value={form.address}
                                onChange={handleChange}
                                required
                            />


                            {/* ROLE */}

                            <label>
                                Role
                            </label>

                            <select
                                name="role"
                                value={form.role}
                                onChange={handleChange}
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


                            {/* BUTTONS */}

                            <div className="edit-actions">

                                <button
                                    type="submit"
                                    className="create-btn"
                                    disabled={saving}
                                >

                                    {saving
                                        ? "Updating..."
                                        : "Update User"}

                                </button>


                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={() =>
                                        navigate(
                                            "/admin/users"
                                        )
                                    }
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </main>

        </div>

    );

}

export default AdminEditUser;