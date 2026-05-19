import 'dotenv/config';
import express from 'express';
import connectDB from './lib/mongoDB_Atles.js';
import User from './models/userModel.js';

const app = express();

// Configuration
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

// Connect to Cloud DB
connectDB(process.env.DATABASE_URL);

// READ: Fetch all and show on page
app.get('/', async (req, res) => {
    try {
        const allUsers = await User.find().sort({ _id: -1 }); // Newest first
        res.render('index', { users: allUsers });
    } catch (err) {
        res.status(500).send("Error reading data");
    }
});

// CREATE: Save new record
app.post('/create', async (req, res) => {
    try {
        await User.create({
            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone || undefined
        });
        res.redirect('/');
    } catch (err) {
        res.status(400).send("Error: " + err.message);
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Vault active: http://localhost:${PORT}`));