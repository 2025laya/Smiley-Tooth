const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const doctorRoutes = require('./routes/doctor.routes');


dotenv.config();


connectDB();

const app = express();

app.use(express.json());
app.use(cors());



app.get('/', (req, res) => {
  res.send('Dental Clinic API is running successfully... :)');
});


app.use('/api/auth',authRoutes);
app.use('/api/doctors', doctorRoutes);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in development mode on port ${PORT}`);
});