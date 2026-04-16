const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dns = require('dns').promises; 
dns.setServers(['8.8.8.8', '1.1.1.1']);

require('dotenv').config();


const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/students', require('./routes/studentRoutes'));
app.use('/api/teachers', require('./routes/teacherRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));
app.use('/api/attendance', require('./routes/attendanceRoutes'));
app.use('/api/results', require('./routes/resultRoutes'));
app.use("/api/attendance", require("./routes/attendanceRoutes"));
app.use("/api/results", require("./routes/resultRoutes"));

app.get('/', (req,res)=>res.send('API Running'));

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log('Mongo Connected'))
.catch(console.error);

app.listen(process.env.PORT, ()=>console.log('Server on', process.env.PORT));