import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";

export default function Header() {
  return (
    <>
      <nav className="grid grid-cols-3 place-content-center w-full border-gray-400 border-b h-15 shadow-md fixed top-0">
        <h1 className="ml-2">Welcome</h1>
        <div className="w-full flex justify-between">
          <Buttons to="/student">Student</Buttons>
          <Buttons to="/admin">Admin</Buttons>
          <Buttons to="/professor">Professor</Buttons>
        </div>
      </nav>
    </>
  );
}

const Buttons = ({ to, children }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.07, y: -3 }}
      whileTap={{ scale: 0.9, y: 3 }}
    >
      <Link to={to}>{children}</Link>
    </motion.div>
  );
};
