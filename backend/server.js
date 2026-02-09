const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test Database Connection
db.getConnection()
    .then(connection => {
        console.log('Database connected successfully');
        connection.release();
    })
    .catch(err => {
        console.error('Database connection failed:', err);
    });

// Routes Placeholder
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Import Routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const prasaranaRoutes = require('./routes/prasaranaRoutes');
const peminjamanRoutes = require('./routes/peminjamanRoutes');
const pengumumanRoutes = require('./routes/pengumumanRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const walikelasRoutes = require('./routes/walikelasRoutes');

// Use Routes
// Use Routes
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/prasarana', prasaranaRoutes);
app.use('/peminjaman', peminjamanRoutes);
app.use('/pengumuman', pengumumanRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/walikelas', walikelasRoutes);

// Serve static folder for uploads
app.use('/uploads', express.static('uploads'));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
