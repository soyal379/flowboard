import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Dashboard from "../pages/Dashboard";

export default function MainLayout() {
  return (
    <>
      MainLayout
      <Sidebar />
      <Navbar />
      <Dashboard />
    </>
  );
}
