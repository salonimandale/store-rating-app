const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../config/db");

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const router = express.Router();


// ===============================
// USER - VIEW ALL STORES
// SEARCH & SORT
// ===============================

router.get(
    "/stores",
    authMiddleware,
    roleMiddleware("user"),
    (req, res) => {

        const {
            name,
            address,
            sortBy = "name",
            order = "ASC"
        } = req.query;

        let sql = `
            SELECT
                s.id,
                s.name,
                s.address,
                ROUND(AVG(r.rating), 2) AS overallRating,
                MAX(ur.rating) AS userRating
            FROM stores s

            LEFT JOIN ratings r
                ON s.id = r.store_id

            LEFT JOIN ratings ur
                ON s.id = ur.store_id
                AND ur.user_id = ?

            WHERE 1 = 1
        `;

        const values = [req.user.id];


        // Search by store name
        if (name) {
            sql += " AND s.name LIKE ?";
            values.push(`%${name}%`);
        }


        // Search by address
        if (address) {
            sql += " AND s.address LIKE ?";
            values.push(`%${address}%`);
        }


        sql += `
            GROUP BY
                s.id,
                s.name,
                s.address
        `;


        // Allowed sorting columns
        const allowedSortColumns = {
            name: "s.name",
            address: "s.address",
            overallRating: "overallRating"
        };

        const allowedOrders = ["ASC", "DESC"];


        const finalSortColumn =
            allowedSortColumns[sortBy] || "s.name";

        const finalOrder =
            allowedOrders.includes(order.toUpperCase())
                ? order.toUpperCase()
                : "ASC";


        sql += `
            ORDER BY ${finalSortColumn} ${finalOrder}
        `;


        db.query(
            sql,
            values,
            (err, results) => {

                if (err) {

                    console.log("USER STORES ERROR:", err);

                    return res.status(500).json({
                        message: "Error fetching stores"
                    });
                }

                res.json({
                    count: results.length,
                    stores: results
                });

            }
        );
    }
);

// ===============================
// USER - SUBMIT RATING
// ===============================

router.post(
    "/stores/:storeId/rating",
    authMiddleware,
    roleMiddleware("user"),
    (req, res) => {

        const storeId = req.params.storeId;
        const { rating } = req.body;


        // Validate rating
        if (
            rating === undefined ||
            Number(rating) < 1 ||
            Number(rating) > 5
        ) {
            return res.status(400).json({
                message: "Rating must be between 1 and 5"
            });
        }


        // Check store exists
        db.query(
            "SELECT id FROM stores WHERE id = ?",
            [storeId],
            (err, storeResult) => {

                if (err) {
                    return res.status(500).json({
                        message: "Database error"
                    });
                }

                if (storeResult.length === 0) {
                    return res.status(404).json({
                        message: "Store not found"
                    });
                }


                // Check if user already rated
                db.query(
                    `SELECT id
                     FROM ratings
                     WHERE user_id = ?
                     AND store_id = ?`,
                    [req.user.id, storeId],
                    (err, ratingResult) => {

                        if (err) {
                            return res.status(500).json({
                                message: "Database error"
                            });
                        }


                        if (ratingResult.length > 0) {
                            return res.status(400).json({
                                message: "You have already rated this store"
                            });
                        }


                        // Insert rating
                        db.query(
                            `INSERT INTO ratings
                             (user_id, store_id, rating)
                             VALUES (?, ?, ?)`,
                            [
                                req.user.id,
                                storeId,
                                Number(rating)
                            ],
                            (err, result) => {

                                if (err) {
                                    console.log(
                                        "RATING INSERT ERROR:",
                                        err
                                    );

                                    return res.status(500).json({
                                        message: "Failed to submit rating"
                                    });
                                }


                                res.status(201).json({
                                    message: "Rating submitted successfully",
                                    ratingId: result.insertId
                                });

                            }
                        );

                    }
                );

            }
        );
    }
);


// ===============================
// USER - MODIFY RATING
// ===============================

router.put(
    "/stores/:storeId/rating",
    authMiddleware,
    roleMiddleware("user"),
    (req, res) => {

        const storeId = req.params.storeId;
        const { rating } = req.body;

        // Validate rating
        if (
            rating === undefined ||
            Number(rating) < 1 ||
            Number(rating) > 5
        ) {
            return res.status(400).json({
                message: "Rating must be between 1 and 5"
            });
        }

        // Check whether user has already rated
        const checkQuery = `
            SELECT id
            FROM ratings
            WHERE user_id = ?
            AND store_id = ?
        `;

        db.query(
            checkQuery,
            [req.user.id, storeId],
            (err, results) => {

                if (err) {
                    return res.status(500).json({
                        message: "Database error"
                    });
                }

                if (results.length === 0) {
                    return res.status(404).json({
                        message: "You have not rated this store yet"
                    });
                }

                // Update rating
                const updateQuery = `
                    UPDATE ratings
                    SET rating = ?
                    WHERE user_id = ?
                    AND store_id = ?
                `;

                db.query(
                    updateQuery,
                    [
                        Number(rating),
                        req.user.id,
                        storeId
                    ],
                    (err, result) => {

                        if (err) {
                            console.log(
                                "UPDATE RATING ERROR:",
                                err
                            );

                            return res.status(500).json({
                                message: "Failed to update rating"
                            });
                        }

                        res.json({
                            message: "Rating updated successfully"
                        });

                    }
                );
            }
        );
    }
);

// ===============================
// USER - UPDATE PASSWORD
// ===============================

router.put(
    "/password",
    authMiddleware,
    roleMiddleware("user"),
    async (req, res) => {

        try {

            const {
                currentPassword,
                newPassword
            } = req.body;

            if (!currentPassword || !newPassword) {
                return res.status(400).json({
                    message: "Current password and new password are required"
                });
            }

            // Password validation
            const passwordRegex =
                /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

            if (!passwordRegex.test(newPassword)) {
                return res.status(400).json({
                    message:
                        "Password must be 8-16 characters and contain at least one uppercase letter and one special character"
                });
            }

            // Get current password
            db.query(
                "SELECT password FROM users WHERE id = ?",
                [req.user.id],
                async (err, results) => {

                    if (err) {
                        return res.status(500).json({
                            message: "Database error"
                        });
                    }

                    if (results.length === 0) {
                        return res.status(404).json({
                            message: "User not found"
                        });
                    }

                    const user = results[0];

                    // Compare current password
                    const isCorrect =
                        await bcrypt.compare(
                            currentPassword,
                            user.password
                        );

                    if (!isCorrect) {
                        return res.status(401).json({
                            message: "Current password is incorrect"
                        });
                    }

                    // Hash new password
                    const hashedPassword =
                        await bcrypt.hash(newPassword, 10);

                    // Update password
                    db.query(
                        `UPDATE users
                         SET password = ?
                         WHERE id = ?`,
                        [
                            hashedPassword,
                            req.user.id
                        ],
                        (err) => {

                            if (err) {
                                return res.status(500).json({
                                    message: "Failed to update password"
                                });
                            }

                            res.json({
                                message:
                                    "Password updated successfully"
                            });
                        }
                    );
                }
            );

        } catch (error) {

            console.log(
                "PASSWORD UPDATE ERROR:",
                error
            );

            res.status(500).json({
                message: "Server error"
            });
        }
    }
);

module.exports = router;