const express = require('express');
const app = express();
require('dotenv').config();
const cors = require('cors');
const bodyParser = require('body-parser');

// Connect to DB
require('./Config/dB/db.js');

// Middleware
const corsOptions = {
  origin: ['http://localhost:5173','http://localhost:5174','http://localhost:5175',"https://proj-seven-black.vercel.app","https://proj-admin.vercel.app","https://proj-doctor.vercel.app"],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD'],
  credentials: true,
};
app.use(cors(corsOptions));
app.use(bodyParser.json());

// Routes
app.use('/', require('./Routes/authRoutes.js'));
app.use('/', require('./Routes/formRoutes.js'));
app.use('/', require('./Routes/contactRoutes.js'));
app.use('/', require('./Routes/emergencyRoutes.js'));
app.use('/', require('./Routes/adminRoute.js'));
app.use('/', require('./Routes/emailRoute.js'));
app.use('/', require('./Routes/doctorRoute.js'));
app.use('/', require('./Routes/paymetRoute.js'));

// Home route
app.get('/', (req, res) => {
  res.send('Hello from frontpage');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');


  // fff
  // ff
});
