const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('.')); // serve static files

mongoose.connect('mongodb://localhost:27017/hospital', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const patientSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  contact: String,
  address: String,
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' }
});

const doctorSchema = new mongoose.Schema({
  name: String,
  specialty: String,
  schedule: String
});

const appointmentSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
  date: String,
  time: String,
  status: String
});

const Patient = mongoose.model('Patient', patientSchema);
const Doctor = mongoose.model('Doctor', doctorSchema);
const Appointment = mongoose.model('Appointment', appointmentSchema);

// Add dummy data
const dummyDoctors = [
  { name: 'Dr. John Smith', specialty: 'Cardiology', schedule: 'Mon-Fri 9am-5pm' },
  { name: 'Dr. Emily Johnson', specialty: 'Dermatology', schedule: 'Tue-Sat 10am-6pm' },
  { name: 'Dr. Michael Brown', specialty: 'Orthopedics', schedule: 'Mon-Thu 8am-4pm' }
];

Doctor.countDocuments().then(count => {
  if (count === 0) {
    Doctor.insertMany(dummyDoctors).then(() => console.log('Dummy doctors added')).catch(err => console.log(err));
  }
});

const dummyPatients = [
  { name: 'Alice Wilson', age: 30, gender: 'Female', contact: '123-456-7890', address: '123 Main St' },
  { name: 'Bob Davis', age: 45, gender: 'Male', contact: '987-654-3210', address: '456 Oak Ave' }
];

Patient.countDocuments().then(count => {
  if (count === 0) {
    Patient.insertMany(dummyPatients).then(() => console.log('Dummy patients added')).catch(err => console.log(err));
  }
});

// Routes
app.get('/api/patients', async (req, res) => {
  try {
    const patients = await Patient.find().populate('doctorId');
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/patients', async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/doctors', async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/doctors', async (req, res) => {
  try {
    const doctor = new Doctor(req.body);
    await doctor.save();
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/appointments', async (req, res) => {
  try {
    const appointments = await Appointment.find().populate('patientId').populate('doctorId');
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/appointments', async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});