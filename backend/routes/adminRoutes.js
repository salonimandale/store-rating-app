const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../config/db");

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const router = express.Router();


// =====================================================
// ADMIN DASHBOARD
// =====================================================

router.get(
    "/dashboard",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {

        const userQuery = `
            SELECT COUNT(*) AS total
            FROM users
        `;

        const normalUserQuery = `
            SELECT COUNT(*) AS total
            FROM users
            WHERE role = 'user'
        `;

        const ownerQuery = `
            SELECT COUNT(*) AS total
            FROM users
            WHERE role = 'owner'
        `;

        const storeQuery = `
            SELECT COUNT(*) AS total
            FROM stores
        `;

        const ratingQuery = `
            SELECT COUNT(*) AS total
            FROM ratings
        `;


        db.query(userQuery, (err, userResult) => {

            if (err) {
                console.log("TOTAL USERS ERROR:", err);

                return res.status(500).json({
                    message: "Error fetching users"
                });
            }


            db.query(
                normalUserQuery,
                (err, normalUserResult) => {

                    if (err) {
                        console.log(
                            "NORMAL USERS ERROR:",
                            err
                        );

                        return res.status(500).json({
                            message: "Error fetching normal users"
                        });
                    }


                    db.query(
                        ownerQuery,
                        (err, ownerResult) => {

                            if (err) {
                                console.log(
                                    "OWNER COUNT ERROR:",
                                    err
                                );

                                return res.status(500).json({
                                    message: "Error fetching owners"
                                });
                            }


                            db.query(
                                storeQuery,
                                (err, storeResult) => {

                                    if (err) {
                                        console.log(
                                            "STORE COUNT ERROR:",
                                            err
                                        );

                                        return res.status(500).json({
                                            message:
                                                "Error fetching stores"
                                        });
                                    }


                                    db.query(
                                        ratingQuery,
                                        (err, ratingResult) => {

                                            if (err) {
                                                console.log(
                                                    "RATING COUNT ERROR:",
                                                    err
                                                );

                                                return res.status(500).json({
                                                    message:
                                                        "Error fetching ratings"
                                                });
                                            }


                                            res.json({

                                                totalUsers:
                                                    userResult[0].total,

                                                normalUsers:
                                                    normalUserResult[0].total,

                                                storeOwners:
                                                    ownerResult[0].total,

                                                totalStores:
                                                    storeResult[0].total,

                                                totalRatings:
                                                    ratingResult[0].total

                                            });

                                        }
                                    );

                                }
                            );

                        }
                    );

                }
            );

        });

    }
);


// =====================================================
// ADMIN - CREATE USER
// =====================================================

router.post(
    "/users",
    authMiddleware,
    roleMiddleware("admin"),
    async (req, res) => {

        try {

            const {
                name,
                email,
                password,
                address,
                role
            } = req.body;


            if (
                !name ||
                !email ||
                !password ||
                !address ||
                !role
            ) {

                return res.status(400).json({
                    message: "All fields are required"
                });

            }


            if (
                !["user", "admin", "owner"].includes(role)
            ) {

                return res.status(400).json({
                    message: "Invalid role"
                });

            }


            db.query(
                "SELECT id FROM users WHERE email = ?",
                [email],
                async (err, results) => {

                    if (err) {

                        console.log(
                            "CHECK USER ERROR:",
                            err
                        );

                        return res.status(500).json({
                            message: "Database error"
                        });

                    }


                    if (results.length > 0) {

                        return res.status(400).json({
                            message: "Email already exists"
                        });

                    }


                    const hashedPassword =
                        await bcrypt.hash(password, 10);


                    const sql = `
                        INSERT INTO users
                        (name, email, password, address, role)
                        VALUES (?, ?, ?, ?, ?)
                    `;


                    db.query(
                        sql,
                        [
                            name,
                            email,
                            hashedPassword,
                            address,
                            role
                        ],
                        (err, result) => {

                            if (err) {

                                console.log(
                                    "CREATE USER ERROR:",
                                    err
                                );

                                return res.status(500).json({
                                    message:
                                        "Failed to create user",
                                    error:
                                        err.message
                                });

                            }


                            res.status(201).json({

                                message:
                                    "User created successfully",

                                userId:
                                    result.insertId

                            });

                        }
                    );

                }
            );

        } catch (error) {

            console.log(
                "CREATE USER SERVER ERROR:",
                error
            );

            res.status(500).json({
                message: "Server error",
                error: error.message
            });

        }

    }
);


// =====================================================
// ADMIN - GET ALL USERS
// SEARCH, FILTER & SORT
// =====================================================

router.get(
    "/users",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {

        const {
            name,
            email,
            address,
            role,
            sortBy = "name",
            order = "ASC"
        } = req.query;


        let sql = `
            SELECT
                id,
                name,
                email,
                address,
                role
            FROM users
            WHERE 1 = 1
        `;


        const values = [];


        // SEARCH NAME

        if (name) {

            sql += " AND name LIKE ?";

            values.push(`%${name}%`);

        }


        // SEARCH EMAIL

        if (email) {

            sql += " AND email LIKE ?";

            values.push(`%${email}%`);

        }


        // SEARCH ADDRESS

        if (address) {

            sql += " AND address LIKE ?";

            values.push(`%${address}%`);

        }


        // FILTER ROLE

        if (role) {

            if (
                !["user", "admin", "owner"].includes(role)
            ) {

                return res.status(400).json({
                    message: "Invalid role"
                });

            }

            sql += " AND role = ?";

            values.push(role);

        }


        // SORTING

        const allowedSortColumns = [
            "name",
            "email",
            "address",
            "role"
        ];


        const allowedOrders = [
            "ASC",
            "DESC"
        ];


        const finalSortBy =
            allowedSortColumns.includes(sortBy)
                ? sortBy
                : "name";


        const finalOrder =
            allowedOrders.includes(
                order.toUpperCase()
            )
                ? order.toUpperCase()
                : "ASC";


        sql += `
            ORDER BY ${finalSortBy} ${finalOrder}
        `;


        db.query(
            sql,
            values,
            (err, results) => {

                if (err) {

                    console.log(
                        "VIEW USERS ERROR:",
                        err
                    );

                    return res.status(500).json({
                        message:
                            "Error fetching users"
                    });

                }


                res.json({

                    count:
                        results.length,

                    users:
                        results

                });

            }
        );

    }
);


// =====================================================
// ADMIN - GET SINGLE USER
// =====================================================

router.get(
    "/users/:id",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {

        const { id } = req.params;


        const sql = `
            SELECT
                id,
                name,
                email,
                address,
                role
            FROM users
            WHERE id = ?
        `;


        db.query(
            sql,
            [id],
            (err, results) => {

                if (err) {

                    console.log(
                        "GET USER ERROR:",
                        err
                    );

                    return res.status(500).json({
                        message:
                            "Database error"
                    });

                }


                if (results.length === 0) {

                    return res.status(404).json({
                        message:
                            "User not found"
                    });

                }


                res.json({

                    user:
                        results[0]

                });

            }
        );

    }
);


// =====================================================
// ADMIN - UPDATE USER
// =====================================================

router.put(
    "/users/:id",
    authMiddleware,
    roleMiddleware("admin"),
    async (req, res) => {

        try {

            const { id } = req.params;


            const {
                name,
                email,
                address,
                role,
                password
            } = req.body;


            if (
                !name ||
                !email ||
                !address ||
                !role
            ) {

                return res.status(400).json({
                    message:
                        "Name, email, address and role are required"
                });

            }


            if (
                !["user", "admin", "owner"].includes(role)
            ) {

                return res.status(400).json({
                    message:
                        "Invalid role"
                });

            }


            db.query(
                "SELECT id FROM users WHERE id = ?",
                [id],
                async (err, results) => {

                    if (err) {

                        console.log(
                            "CHECK USER ERROR:",
                            err
                        );

                        return res.status(500).json({
                            message:
                                "Database error"
                        });

                    }


                    if (results.length === 0) {

                        return res.status(404).json({
                            message:
                                "User not found"
                        });

                    }


                    db.query(
                        `
                        SELECT id
                        FROM users
                        WHERE email = ?
                        AND id != ?
                        `,
                        [email, id],
                        async (err, emailResults) => {

                            if (err) {

                                console.log(
                                    "EMAIL CHECK ERROR:",
                                    err
                                );

                                return res.status(500).json({
                                    message:
                                        "Database error"
                                });

                            }


                            if (
                                emailResults.length > 0
                            ) {

                                return res.status(400).json({
                                    message:
                                        "Email already exists"
                                });

                            }


                            // WITH PASSWORD

                            if (
                                password &&
                                password.trim() !== ""
                            ) {

                                const hashedPassword =
                                    await bcrypt.hash(
                                        password,
                                        10
                                    );


                                const sql = `
                                    UPDATE users
                                    SET
                                        name = ?,
                                        email = ?,
                                        address = ?,
                                        role = ?,
                                        password = ?
                                    WHERE id = ?
                                `;


                                db.query(
                                    sql,
                                    [
                                        name,
                                        email,
                                        address,
                                        role,
                                        hashedPassword,
                                        id
                                    ],
                                    (err) => {

                                        if (err) {

                                            console.log(
                                                "UPDATE USER ERROR:",
                                                err
                                            );

                                            return res.status(500).json({
                                                message:
                                                    "Failed to update user"
                                            });

                                        }


                                        res.json({
                                            message:
                                                "User updated successfully"
                                        });

                                    }
                                );

                            }


                            // WITHOUT PASSWORD

                            else {

                                const sql = `
                                    UPDATE users
                                    SET
                                        name = ?,
                                        email = ?,
                                        address = ?,
                                        role = ?
                                    WHERE id = ?
                                `;


                                db.query(
                                    sql,
                                    [
                                        name,
                                        email,
                                        address,
                                        role,
                                        id
                                    ],
                                    (err) => {

                                        if (err) {

                                            console.log(
                                                "UPDATE USER ERROR:",
                                                err
                                            );

                                            return res.status(500).json({
                                                message:
                                                    "Failed to update user"
                                            });

                                        }


                                        res.json({
                                            message:
                                                "User updated successfully"
                                        });

                                    }
                                );

                            }

                        }
                    );

                }
            );

        } catch (error) {

            console.log(
                "UPDATE USER SERVER ERROR:",
                error
            );

            res.status(500).json({
                message:
                    "Server error"
            });

        }

    }
);


// =====================================================
// ADMIN - DELETE USER
// =====================================================

router.delete(
    "/users/:id",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {

        const userId = req.params.id;


        // PREVENT SELF DELETE

        if (
            req.user &&
            String(req.user.id) === String(userId)
        ) {

            return res.status(400).json({
                message:
                    "You cannot delete your own account"
            });

        }


        db.query(
            "SELECT id FROM users WHERE id = ?",
            [userId],
            (err, userResult) => {

                if (err) {

                    console.log(
                        "CHECK DELETE USER ERROR:",
                        err
                    );

                    return res.status(500).json({
                        message:
                            "Database error"
                    });

                }


                if (userResult.length === 0) {

                    return res.status(404).json({
                        message:
                            "User not found"
                    });

                }


                db.query(
                    "DELETE FROM users WHERE id = ?",
                    [userId],
                    (err) => {

                        if (err) {

                            console.log(
                                "DELETE USER ERROR:",
                                err
                            );

                            return res.status(500).json({
                                message:
                                    "Failed to delete user",
                                error:
                                    err.message
                            });

                        }


                        res.json({

                            message:
                                "User deleted successfully"

                        });

                    }
                );

            }
        );

    }
);


// =====================================================
// ADMIN - CREATE STORE
// =====================================================

router.post(
    "/stores",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {

        const {
            name,
            email,
            address,
            owner_id
        } = req.body;


        if (
            !name ||
            !email ||
            !address ||
            !owner_id
        ) {

            return res.status(400).json({
                message:
                    "All fields are required"
            });

        }


        const ownerQuery = `
            SELECT id
            FROM users
            WHERE id = ?
            AND role = 'owner'
        `;


        db.query(
            ownerQuery,
            [owner_id],
            (err, ownerResult) => {

                if (err) {

                    console.log(
                        "OWNER CHECK ERROR:",
                        err
                    );

                    return res.status(500).json({
                        message:
                            "Database error"
                    });

                }


                if (
                    ownerResult.length === 0
                ) {

                    return res.status(400).json({
                        message:
                            "Invalid store owner"
                    });

                }


                const sql = `
                    INSERT INTO stores
                    (name, email, address, owner_id)
                    VALUES (?, ?, ?, ?)
                `;


                db.query(
                    sql,
                    [
                        name,
                        email,
                        address,
                        owner_id
                    ],
                    (err, result) => {

                        if (err) {

                            console.log(
                                "CREATE STORE ERROR:",
                                err
                            );

                            return res.status(500).json({
                                message:
                                    "Failed to create store",
                                error:
                                    err.message
                            });

                        }


                        res.status(201).json({

                            message:
                                "Store created successfully",

                            storeId:
                                result.insertId

                        });

                    }
                );

            }
        );

    }
);


// =====================================================
// ADMIN - VIEW STORES
// SEARCH & SORT
// =====================================================

router.get(
    "/stores",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {

        const {
            name,
            email,
            address,
            sortBy = "name",
            order = "ASC"
        } = req.query;


        let sql = `
            SELECT
                s.id,
                s.name,
                s.email,
                s.address,
                ROUND(AVG(r.rating), 2) AS rating
            FROM stores s
            LEFT JOIN ratings r
                ON s.id = r.store_id
            WHERE 1 = 1
        `;


        const values = [];


        // SEARCH NAME

        if (name) {

            sql += " AND s.name LIKE ?";

            values.push(`%${name}%`);

        }


        // SEARCH EMAIL

        if (email) {

            sql += " AND s.email LIKE ?";

            values.push(`%${email}%`);

        }


        // SEARCH ADDRESS

        if (address) {

            sql += " AND s.address LIKE ?";

            values.push(`%${address}%`);

        }


        // GROUP

        sql += `
            GROUP BY
                s.id,
                s.name,
                s.email,
                s.address
        `;


        // SORT

        const allowedSortColumns = {

            name: "s.name",

            email: "s.email",

            address: "s.address",

            rating: "rating"

        };


        const allowedOrders = [
            "ASC",
            "DESC"
        ];


        const finalSortColumn =
            allowedSortColumns[sortBy]
                || "s.name";


        const finalOrder =
            allowedOrders.includes(
                order.toUpperCase()
            )
                ? order.toUpperCase()
                : "ASC";


        sql += `
            ORDER BY
                ${finalSortColumn}
                ${finalOrder}
        `;


        db.query(
            sql,
            values,
            (err, results) => {

                if (err) {

                    console.log(
                        "VIEW STORES ERROR:",
                        err
                    );

                    return res.status(500).json({
                        message:
                            "Error fetching stores"
                    });

                }


                res.json({

                    count:
                        results.length,

                    stores:
                        results

                });

            }
        );

    }
);


// =====================================================
// ADMIN - GET SINGLE STORE
// =====================================================

router.get(
    "/stores/:id",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {

        const { id } = req.params;


        const storeQuery = `
            SELECT
                s.id,
                s.name,
                s.email,
                s.address,
                s.owner_id,
                ROUND(AVG(r.rating), 2) AS rating
            FROM stores s
            LEFT JOIN ratings r
                ON s.id = r.store_id
            WHERE s.id = ?
            GROUP BY
                s.id,
                s.name,
                s.email,
                s.address,
                s.owner_id
        `;


        db.query(
            storeQuery,
            [id],
            (err, storeResult) => {

                if (err) {

                    console.log(
                        "GET STORE ERROR:",
                        err
                    );

                    return res.status(500).json({
                        message:
                            "Database error"
                    });

                }


                if (storeResult.length === 0) {

                    return res.status(404).json({
                        message:
                            "Store not found"
                    });

                }


                // GET ALL STORE OWNERS

                const ownerQuery = `
                    SELECT
                        id,
                        name,
                        email
                    FROM users
                    WHERE role = 'owner'
                    ORDER BY name ASC
                `;


                db.query(
                    ownerQuery,
                    (err, ownerResult) => {

                        if (err) {

                            console.log(
                                "GET STORE OWNERS ERROR:",
                                err
                            );

                            return res.status(500).json({
                                message:
                                    "Database error"
                            });

                        }


                        res.json({

                            store:
                                storeResult[0],

                            owners:
                                ownerResult

                        });

                    }
                );

            }
        );

    }
);


// =====================================================
// ADMIN - UPDATE STORE
// =====================================================

router.put(
    "/stores/:id",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {

        const { id } = req.params;


        const {
            name,
            email,
            address,
            owner_id
        } = req.body;


        // REQUIRED FIELDS

        if (
            !name ||
            !email ||
            !address ||
            !owner_id
        ) {

            return res.status(400).json({
                message:
                    "Store name, email, address and owner are required"
            });

        }


        // CHECK STORE

        db.query(
            "SELECT id FROM stores WHERE id = ?",
            [id],
            (err, storeResult) => {

                if (err) {

                    console.log(
                        "CHECK STORE ERROR:",
                        err
                    );

                    return res.status(500).json({
                        message:
                            "Database error"
                    });

                }


                if (storeResult.length === 0) {

                    return res.status(404).json({
                        message:
                            "Store not found"
                    });

                }


                // CHECK OWNER

                const ownerQuery = `
                    SELECT id
                    FROM users
                    WHERE id = ?
                    AND role = 'owner'
                `;


                db.query(
                    ownerQuery,
                    [owner_id],
                    (err, ownerResult) => {

                        if (err) {

                            console.log(
                                "CHECK STORE OWNER ERROR:",
                                err
                            );

                            return res.status(500).json({
                                message:
                                    "Database error"
                            });

                        }


                        if (
                            ownerResult.length === 0
                        ) {

                            return res.status(400).json({
                                message:
                                    "Invalid store owner"
                            });

                        }


                        // UPDATE STORE

                        const updateQuery = `
                            UPDATE stores
                            SET
                                name = ?,
                                email = ?,
                                address = ?,
                                owner_id = ?
                            WHERE id = ?
                        `;


                        db.query(
                            updateQuery,
                            [
                                name,
                                email,
                                address,
                                owner_id,
                                id
                            ],
                            (err) => {

                                if (err) {

                                    console.log(
                                        "UPDATE STORE ERROR:",
                                        err
                                    );

                                    return res.status(500).json({
                                        message:
                                            "Failed to update store",
                                        error:
                                            err.message
                                    });

                                }


                                res.json({

                                    message:
                                        "Store updated successfully"

                                });

                            }
                        );

                    }
                );

            }
        );

    }
);


// =====================================================
// ADMIN - DELETE STORE
// =====================================================

router.delete(
    "/stores/:id",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {

        const storeId = req.params.id;


        // CHECK STORE

        db.query(
            "SELECT id FROM stores WHERE id = ?",
            [storeId],
            (err, result) => {

                if (err) {

                    console.log(
                        "CHECK DELETE STORE ERROR:",
                        err
                    );

                    return res.status(500).json({
                        message:
                            "Database error"
                    });

                }


                if (result.length === 0) {

                    return res.status(404).json({
                        message:
                            "Store not found"
                    });

                }


                // DELETE STORE

                db.query(
                    "DELETE FROM stores WHERE id = ?",
                    [storeId],
                    (err) => {

                        if (err) {

                            console.log(
                                "DELETE STORE ERROR:",
                                err
                            );

                            return res.status(500).json({
                                message:
                                    "Failed to delete store",
                                error:
                                    err.message
                            });

                        }


                        res.json({

                            message:
                                "Store deleted successfully"

                        });

                    }
                );

            }
        );

    }
);


module.exports = router;