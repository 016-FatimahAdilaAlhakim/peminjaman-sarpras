const db = require('./config/db');

const migrate = async () => {
    try {
        console.log('Altering peminjaman table...');
        // Modify columns to DATETIME
        await db.query(`
            ALTER TABLE peminjaman 
            MODIFY COLUMN start_date DATETIME NOT NULL,
            MODIFY COLUMN end_date DATETIME NOT NULL;
        `);
        console.log('Migration successful: start_date and end_date converted to DATETIME');
        process.exit();
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
};

migrate();
