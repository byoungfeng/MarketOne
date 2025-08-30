import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Cases from "@/pages/Cases";
import { Empty } from "@/components/Empty";
import Login from "@/pages/Login";
import { useState } from "react";
import { AuthContext } from '@/contexts/authContext';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, logout }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/cases" element={<Cases />} />
        <Route path="/login" element={<Login />} />
        <Route path="/blog" element={<div className="text-center text-xl">Blog Page - Coming Soon</div>} />
        <Route path="/other" element={<div className="text-center text-xl">Other Page - Coming Soon</div>} />
        {/* 404 catch-all route */}
        <Route path="*" element={<Empty />} />
      </Routes>
    </AuthContext.Provider>
  );
}