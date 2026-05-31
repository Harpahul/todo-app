require('dotenv').config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const morgan = require('morgan');
const authRoutes = require('./api/routes/auth.js');
const taskRoutes = require('./api/routes/task');
const cors = require("cors");

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("DB Connected"))
.catch(err => console.log(err));

app.get('/', (req, res) => {
    res.send("THIS IS MY NEW SERVER");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

console.log("AuthRoutes loaded:", authRoutes);