import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import OpportunityDetails from "./pages/OpportunityDetails";
import ApplyForm from "./pages/ApplyForm";

import AdminDashboard from "./pages/AdminDashboard";
import AddOpportunity from "./pages/AddOpportunity";
import ManageOpportunities from "./pages/ManageOpportunities";
import EditOpportunity from "./pages/EditOpportunity";
import Applications from "./pages/Applications";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/opportunity/:id" element={<OpportunityDetails />} />

        <Route path="/apply/:id" element={<ApplyForm />} />

        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="/admin/add" element={<AddOpportunity />} />

        <Route path="/admin/manage" element={<ManageOpportunities />} />

        <Route path="/admin/edit/:id" element={<EditOpportunity />} />

        <Route
          path="/admin/applications"
          element={<Applications />}
        />

      </Routes>

      <Footer />

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />

    </BrowserRouter>
  );
}

export default App;