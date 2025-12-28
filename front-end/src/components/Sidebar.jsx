import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";

export default function Sidebar() {
  const { state } = useLocation();
  const { id } = state;

  return (
    <motion.div className="fixed top-0 left-0 w-1/6 h-screen border-gray-500 border-r shadow-md bg-white z-20">
      <div className="grid gap-1">
        <Navigat to="/" state={{ id }}>
          Home
        </Navigat>
        <Navigat to="/upload" state={{ id }}>
          Upload Files
        </Navigat>
        <Navigat to="/resultes" state={{ id }}>
          See Resultes
        </Navigat>
        <Navigat to="#" state={{ id }}>
          Consulte Info
        </Navigat>
        <Navigat to="/student" state={{ id }}>
          Exit
        </Navigat>
      </div>
    </motion.div>
  );
}

const Navigat = ({ to, state, children }) => {
  return (
    <Link
      className="p-2 m-2 rounded text-center bg-gray-600 text-white"
      to={to}
      state={state}
    >
      {children}
    </Link>
  );
};
