const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../config/db");

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const router = express.Router();


// =====================================================
// STORE OWNER - DASHBOARD
// =====================================================

router.get(
    "/dashboard",
    authMiddleware,
    roleMiddleware("store_owner"),
    (req, res) => {

        const sql = `
            SELECT
                s.id,
                s.name,
                s.email,
                s.address,
                ROUND(AVG(r.rating), 2) AS averageRating,
                COUNT(r.id) AS totalRatings
            FROM stores s
            LEFT JOIN ratings r
                ON s.id = r.store_id
            WHERE s.owner_id = ?
            GROUP BY
                s.id,
                s.name,
                s.email,
                s.address
        `;

        db.query(
            sql,
            [req.user.id],
            (err, results) => {

                if (err) {

                    console.log(
                        "OWNER DASHBOARD ERROR:",
                        err
                    );

                    return res.status(500).json({
                        message:
                            "Error fetching store information"
                    });
                }

                if (results.length === 0) {

                    return res.status(404).json({
                        message:
                            "No store found for this owner"
                    });
                }

                res.json({
                    store: results[0]
                });

            }
        );

    }
);


// =====================================================
// STORE OWNER - VIEW RATINGS
// =====================================================

router.get(
    "/ratings",
    authMiddleware,
    roleMiddleware("store_owner"),
    (req, res) => {

        const sql = `
            SELECT
                r.id,
                r.rating,
                u.id AS userId,
                u.name AS userName,
                u.email AS userEmail
            FROM ratings r
            JOIN stores s
                ON r.store_id = s.id
            JOIN users u
                ON r.user_id = u.id
            WHERE s.owner_id = ?
            ORDER BY r.id DESC
        `;

        db.query(
            sql,
            [req.user.id],
            (err, results) => {

                if (err) {

                    console.log(
                        "OWNER RATINGS ERROR:",
                        err
                    );

                    return res.status(500).json({
                        message:
                            "Error fetching ratings"
                    });
                }

                res.json({
                    count: results.length,
                    ratings: results
                });

            }
        );

    }
);


// =====================================================
// STORE OWNER - UPDATE PASSWORD
// =====================================================

router.put(
    "/password",
    authMiddleware,
    roleMiddleware("store_owner"),
    async (req, res) => {

        try {

            const {
                currentPassword,
                newPassword
            } = req.body;


            // ===============================
            // VALIDATION
            // ===============================

            if (
                !currentPassword ||
                !newPassword
            ) {

                return res.status(400).json({
                    message:
                        "Current password and new password are required"
                });

            }


            // ===============================
            // PASSWORD VALIDATION
            // ===============================

            const passwordRegex =
                /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;


            if (
                !passwordRegex.test(newPassword)
            ) {

                return res.status(400).json({
                    message:
                        "Password must be 8-16 characters and contain at least one uppercase letter and one special character"
                });

            }


            // ===============================
            // GET CURRENT PASSWORD
            // ===============================

            db.query(
                "SELECT password FROM users WHERE id = ?",
                [req.user.id],
                async (err, results) => {

                    if (err) {

                        return res.status(500).json({
                            message:
                                "Database error"
                        });

                    }


                    if (results.length === 0) {

                        return res.status(404).json({
                            message:
                                "Owner not found"
                        });

                    }


                    // ===============================
                    // CHECK PASSWORD
                    // ===============================

                    const isCorrect =
                        await bcrypt.compare(
                            currentPassword,
                            results[0].password
                        );


                    if (!isCorrect) {

                        return res.status(401).json({
                            message:
                                "Current password is incorrect"
                        });

                    }


                    // ===============================
                    // HASH NEW PASSWORD
                    // ===============================

                    const hashedPassword =
                        await bcrypt.hash(
                            newPassword,
                            10
                        );


                    // ===============================
                    // UPDATE PASSWORD
                    // ===============================

                    db.query(
                        `
                        UPDATE users
                        SET password = ?
                        WHERE id = ?
                        `,
                        [
                            hashedPassword,
                            req.user.id
                        ],
                        (err) => {

                            if (err) {

                                return res.status(500).json({
                                    message:
                                        "Failed to update password"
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
                "OWNER PASSWORD ERROR:",
                error
            );

            res.status(500).json({
                message:
                    "Server error"
            });

        }

    }
);


module.exports = router;