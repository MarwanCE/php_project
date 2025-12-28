// import { createBrowserRouter } from "react-router-dom";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import LoginV2 from "../pages/LoginV2";
import Admin from "../pages/Admin";
import Professor from "../pages/Professor";
import Student from "../pages/Student";
import Upload from "../pages/Upload";
import Resultes from "../pages/Resultes";
import Registerv2 from "../pages/RegisterV2";

export default function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/resultes" element={<Resultes />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/professor" element={<Professor />} />
        <Route path="/student" element={<Student />} />
        {/* <Route path="/login" element={<Login />} /> */}
        <Route path="/loginv2" element={<LoginV2 />} />
        {/* <Route path="/register" element={<Register />} /> */}
        <Route path="/registerv2" element={<Registerv2 />} />
      </Routes>
    </AnimatePresence>
  );
}

// export const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Home />,
//   },
//   {
//     path: "/login",
//     element: <Login />,
//   },
//   {
//     path: "/register",
//     element: <Register />,
//   },
//   {
//     path: "*",
//     element: <h1>Not Found</h1>,
//   },
// ]);
