import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Search from "./pages/Search";
import PractitionerDetail from "./pages/PractitionerDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import Faq from "./pages/Faq";
import Contact from "./pages/Contact";
import PatientDashboard from "./pages/PatientDashboard";
import PatientAppointments from "./pages/PatientAppointments";
import PatientSettings from "./pages/PatientSettings";
import PatientMessages from "./pages/PatientMessages";
import PractitionerDashboard from "./pages/PractitionerDashboard";
import PractitionerSchedule from "./pages/PractitionerSchedule";
import PractitionerPatients from "./pages/PractitionerPatients";
import PractitionerSettings from "./pages/PractitionerSettings";
import PractitionerMessages from "./pages/PractitionerMessages";
import AdminDashboard from "./pages/AdminDashboard";
import AdminPractitioners from "./pages/AdminPractitioners";
import AdminPatients from "./pages/AdminPatients";
import AdminSettings from "./pages/AdminSettings";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>

      <Routes>
        <Route element={<Layout />}>
                <Route path="/" element={<Landing />} />
      <Route path="/search" element={<Search />} />
      <Route path="/practitioner/:id" element={<PractitionerDetail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/about" element={<About />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/patient/dashboard" element={<PatientDashboard />} />
      <Route path="/patient/appointments" element={<PatientAppointments />} />
      <Route path="/patient/settings" element={<PatientSettings />} />
      <Route path="/patient/messages" element={<PatientMessages />} />
      <Route path="/practitioner/dashboard" element={<PractitionerDashboard />} />
      <Route path="/practitioner/schedule" element={<PractitionerSchedule />} />
      <Route path="/practitioner/patients" element={<PractitionerPatients />} />
      <Route path="/practitioner/settings" element={<PractitionerSettings />} />
      <Route path="/practitioner/messages" element={<PractitionerMessages />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/practitioners" element={<AdminPractitioners />} />
      <Route path="/admin/patients" element={<AdminPatients />} />
      <Route path="/admin/settings" element={<AdminSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;