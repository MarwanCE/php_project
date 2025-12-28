import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import { useState } from "react";

export default function Student() {
  const [code, setCode] = useState();
  const [err, setErr] = useState();
  const navigate = useNavigate();

  const check = () => {
    if (code == "admin1234") {
      navigate("/");
    } else {
      setErr("wrong code!!");
    }
  };

  return (
    <>
      <Header />
      <motion.div
        className="grid place-content-center gap-9 h-screen bg-[url('./assets/admin_pic.jpg')] bg-no-repeat bg-right bg-size-[auto_600px]"
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        transition={{ duration: 0.4 }}
        exit={{ x: "-100%" }}
      >
        <div className="w-2/3">
          <h1>
            Welcome{" "}
            <span className="text-orange-700 text-4xl text-w font-bold">
              Admin
            </span>
          </h1>
          <p>
            this page is a login page for{" "}
            <span className="text-orange-700">Admins</span>
          </p>
        </div>
        <div className="w-2/3">
          <label className="text-gray-700 text-sm">Code:</label>
          <br />
          <input
            type="password"
            className="border-b border-gray-400 focus:border-blue-500 focus:outline-0 w-full"
            onChange={(e) => {
              setCode(e.target.value);
            }}
          />
          {err && (
            <motion.p
              className="text-red-500 mt-1.5"
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              {err}
            </motion.p>
          )}
          <br />
          <div className="mt-9 flex justify-around">
            <motion.div
              className="bg-blue-400 p-1 min-w-25 rounded text-center text-white"
              initial={{ y: 25, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: { duration: 0.4, delay: 0.4 },
              }}
              whileHover={{ scale: 1.07, y: -3 }}
              whileTap={{ scale: 0.9, y: 3 }}
            >
              <button onClick={check} className=" hover:cursor-pointer">
                Login
              </button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
