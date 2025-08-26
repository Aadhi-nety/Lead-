import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Leads from "./pages/Leads";
import LeadForm from "./pages/LeadForm";
import api from "./api"; // <- default export

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await api.getCurrentUser();
        setUser(currentUser);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/leads" /> : <Login setUser={setUser} />} />
        <Route path="/login" element={user ? <Navigate to="/leads" /> : <Login setUser={setUser} />} />
        <Route path="/register" element={user ? <Navigate to="/leads" /> : <Register setUser={setUser} />} />
        <Route path="/leads" element={user ? <Leads user={user} /> : <Navigate to="/login" />} />
        <Route path="/lead/:id" element={user ? <LeadForm user={user} /> : <Navigate to="/login" />} />
        <Route path="/lead" element={user ? <LeadForm user={user} /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
