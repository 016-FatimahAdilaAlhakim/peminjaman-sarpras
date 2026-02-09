const db = require('./config/db');
const bcrypt = require('bcrypt');

const seedAdmin = async () => {
    try {
        const username = 'admin';
        const password = 'admin123';
        const role = 'admin';
        const fullname = 'Administrator';

        // Check if admin exists
        const [existing] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        if (existing.length > 0) {
            console.log('Admin user already exists');
            process.exit();
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        await db.query('INSERT INTO users (username, password, role, fullname) VALUES (?, ?, ?, ?)',
            [username, hashedPassword, role, fullname]);

        console.log('Admin user created successfully');
        console.log('Username: admin');
        console.log('Password: admin123');
        process.exit();

    } catch (error) {
        console.error('Error seeding admin:', error);
        process.exit(1);
    }
};

seedAdmin();
