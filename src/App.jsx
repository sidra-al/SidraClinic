
import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import About from "./sections/About";
import ContactPreview from "./sections/ContactPreview";
import DoctorsList from "./pages/DoctorsList";
import DoctorDetails from "./pages/DoctorDetails";
import AdminBookings from "./pages/AdminBookings";
import PatientSignup from "./pages/PatientSignup";
import PatientLogin from "./pages/PatientLogin";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-cairo text-black">
      <Navbar />
      <main className="flex-grow">
        <Routes>
         
          <Route
            path="/"
            element={
              <>
                <Hero />
              
                <Services />
                <About />
                <ContactPreview />
              </>
            }
          />

         
          <Route path="/doctors" element={<DoctorsList />} />

       
          <Route path="/doctors/:id" element={<DoctorDetails />} />

          
          <Route path="/admin/bookings" element={<AdminBookings />} />
          <Route path="/signup" element={<PatientSignup />} />
          <Route path="/login" element={<PatientLogin />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
