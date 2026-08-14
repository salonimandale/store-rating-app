import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

function AdminCreateStore() {

    const navigate = useNavigate();

    const [owners, setOwners] = useState([]);

    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
        owner_id: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");


    // ===============================
    // FETCH STORE OWNERS
    // ===============================

    useEffect(() => {

        const fetchOwners = async () => {

            try {

                const token =
                    localStorage.getItem("token");

                const response = await fetch(
                    "http://localhost:5000/api/admin/users?role=owner&sortBy=name&order=ASC",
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
                        "Failed to fetch store owners"
                    );

                    return;
                }

                setOwners(data.users || []);

            } catch (error) {

                console.error(
                    "Fetch owners error:",
                    error
                );

                setError(
                    "Unable to connect to server"
                );

            } finally {

                setLoading(false);

            }

        };

        fetchOwners();

    }, []);


    // ===============================
    // HANDLE INPUT
    // ===============================

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };


    // ===============================
    // CREATE STORE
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
                "http://localhost:5000/api/admin/stores",
                {
                    method: "POST",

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
                    "Failed to create store"
                );

                return;
            }

            setMessage(
                "Store created successfully!"
            );

            setForm({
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

            setError(
                "Unable to connect to server"
            );

        } finally {

            setSaving(false);

        }

    };


    // ===============================
    // LOADING OWNERS
    // ===============================

    if (loading) {

        return (
            <>
                <Navbar />

                <div className="loading">

                    <h2>
                        Loading store owners...
                    </h2>

                </div>
            </>
        );

    }


    return (
        <div>

            <Navbar />

            <main className="admin-create">

                <div className="create-container">

                    {/* HEADER */}

                    <div className="page-header">

                        <div>

                            <h1>
                                Create Store
                            </h1>

                            <p className="page-subtitle">
                                Add a new store to the platform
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

                    <div className="create-card">

                        <form
                            className="create-form"
                            onSubmit={handleSubmit}
                        >

                            {/* STORE NAME */}

                            <label>
                                Store Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter store name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />


                            {/* EMAIL */}

                            <label>
                                Store Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter store email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />


                            {/* ADDRESS */}

                            <label>
                                Store Address
                            </label>

                            <textarea
                                name="address"
                                placeholder="Enter store address"
                                value={form.address}
                                onChange={handleChange}
                                required
                            />


                            {/* OWNER */}

                            <label>
                                Store Owner
                            </label>

                            <select
                                name="owner_id"
                                value={form.owner_id}
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Select Store Owner
                                </option>

                                {owners.map((owner) => (

                                    <option
                                        key={owner.id}
                                        value={owner.id}
                                    >
                                        {owner.name} - {owner.email}
                                    </option>

                                ))}

                            </select>


                            {/* BUTTONS */}

                            <div className="edit-actions">

                                <button
                                    type="submit"
                                    className="create-btn"
                                    disabled={saving}
                                >

                                    {saving
                                        ? "Creating..."
                                        : "Create Store"
                                    }

                                </button>


                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={() =>
                                        navigate(
                                            "/admin/stores"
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

export default AdminCreateStore;