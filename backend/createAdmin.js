const bcrypt = require("bcrypt");
const db = require("./config/db");

const createAdmin = async () => {
    const name = "System Administrator";
    const email = "admin@gmail.com";
    const password = "Admin@123";
    const address = "College Campus";

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = `
        INSERT INTO users
        (name, email, password, address, role)
        VALUES (?, ?, ?, ?, 'admin')
    `;

    db.query(
        sql,
        [name, email, hashedPassword, address],
        (err, result) => {

            if (err) {
                console.log("Error:", err);
            } else {
                console.log("Admin created successfully!");
                console.log("Email:", email);
                console.log("Password:", password);
            }

            db.end();
        }
    );
};

createAdmin();