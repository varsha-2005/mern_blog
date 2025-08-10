const express = require('express');
const app = express();
app.use(express.json());
require('dotenv').config();
const mongoose = require('mongoose');
const cors = require('cors');
app.use(cors());
const connectDB = require('./config/db');

const blogRoutes = require('./routes/blogRoutes');
const commentRoutes = require('./routes/commentRoutes');        
const userRoutes = require('./routes/userRoutes');

app.use('/api/blogs', blogRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT,() =>{
    connectDB();
    console.log(`Server is running on port ${PORT}`);
})