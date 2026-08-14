import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";

function AdminEditStore() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
        owner_id: ""
    });

    const [owners, setOwners] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");


    // =========================================
    // FETCH STORE + OWNERS
    // =========================================

    useEffect(() => {

        const fetchData = async () => {

            try {

                setLoading(true);
                setError("");

                const token =
                    localStorage.getItem("token");


                // ===============================
                // FETCH STORE
                // ===============================

                const storeResponse = await fetch(
                    `http://localhost:5000/api/admin/stores/${id}`,
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );


                const storeData =
                    await storeResponse.json();


                if (!storeResponse.ok) {

                    setError(
                        storeData.message ||
                        "Failed to load store"
                    );

                    return;
                }


                const store =
                    storeData.store || storeData;


                setForm({
                    name: store.name || "",
                    email: store.email || "",
                    address: store.address || "",
                    owner_id: store.owner_id || ""
                });


                // ===============================
                // FETCH OWNERS
                // ===============================

                const ownerResponse = await fetch(
                    "http://localhost:5000/api/admin/users?role=owner",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );


                const ownerData =
                    await ownerResponse.json();


                if (ownerResponse.ok) {

                    setOwners(
                        ownerData.users || []
                    );

                }


            } catch (error) {

                console.error(
                    "Fetch store error:",
                    error
                );

                setError(
                    "Unable to connect to server"
                );

            } finally {

                setLoading(false);

            }

        };


        fetchData();

    }, [id]);


    // =========================================
    // HANDLE INPUT
    // =========================================

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };


    // =========================================
    // UPDATE STORE
    // =========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setSaving(true);
        setError("");
        setMessage("");


        try {

            const token =
                localStorage.getItem("token");


            const response = await fetch(
                `http://localhost:5000/api/admin/stores/${id}`,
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
                    "Failed to update store"
                );

                return;
            }


            setMessage(
                "Store updated successfully!"
            );


            setTimeout(() => {

                navigate("/admin/stores");

            }, 1000);


        } catch (error) {

            console.error(
                "Update store error:",
                error
            );

            setError(
                "Unable to connect to server"
            );

        } finally {

            setSaving(false);

        }

    };


    // =========================================
    // LOADING
    // =========================================

    if (loading) {

        return (
            <>
                <Navbar />

                <div className="loading">

                    <h2>
                        Loading store...
                    </h2>

                </div>
            </>
        );

    }


    // =========================================
    // PAGE
    // =========================================

    return (

        <div>

            <Navbar />

            <main className="admin-edit">

                <div className="edit-container">


                    {/* =========================
                        HEADER
                    ========================= */}

                    <div className="page-header">

                        <div>

                            <h1>
                                Edit Store
                            </h1>

                            <p className="page-subtitle">
                                Update store information
                            </p>

                        </div>

                    </div>


                    {/* =========================
                        ERROR
                    ========================= */}

                    {error && (

                        <div className="error-message">

                            {error}

                        </div>

                    )}


                    {/* =========================
                        SUCCESS
                    ========================= */}

                    {message && (

                        <div className="success-message">

                            {message}

                        </div>

                    )}


                    {/* =========================
                        FORM
                    ========================= */}

                    <div className="edit-card">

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
                                Email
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
                                Address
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


                            {/* =========================
                                BUTTONS
                            ========================= */}

                            <div className="edit-actions">

                                <button
                                    type="submit"
                                    className="create-btn"
                                    disabled={saving}
                                >

                                    {saving
                                        ? "Updating..."
                                        : "Update Store"}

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

export default AdminEditStore;