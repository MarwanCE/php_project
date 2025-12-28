import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import { useState } from "react";
import axios from "axios";

export default function Student() {
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const [err, setErr] = useState();

  const navigate = useNavigate();

  const Send = async (e) => {
    e.preventDefault();

    const check = {
      email: email,
      password: password,
    };

    try {
      const d = await axios.post("http://127.0.0.1:8000/api/logins", check);
      navigate("/", { state: { id: d.data.id } });
    } catch {
      setErr("Something Went Wrong!");
    }
  };

  return (
    <div>
      <Header />
      <motion.div
        className="grid place-content-center gap-9 h-screen bg-[url('./assets/student.png')] bg-no-repeat bg-top-right bg-size-[auto_600px]"
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        transition={{ duration: 0.4 }}
        exit={{ x: "-100%" }}
      >
        <div>
          <h1 className="text-2xl text-w">
            Welcome{" "}
            <span className="text-green-600 text-4xl text-w font-bold">
              Student
            </span>
          </h1>
          <p className="w-2/3">
            this page is a login page for{" "}
            <span className="text-green-600">students</span>
          </p>
        </div>
        <div className="w-2/3">
          <label className="text-gray-700 text-sm">Email:</label>
          <br />
          <input
            type="email"
            className="border-b border-gray-400 focus:border-blue-500 focus:outline-0 w-full"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
          <br />
          <br />
          <label className="text-gray-700 text-sm">Password:</label>
          <br />
          <input
            type="password"
            className="border-b border-gray-400 focus:border-blue-500 focus:outline-0 w-full"
            onChange={(e) => {
              setPass(e.target.value);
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
              <Link onClick={Send}>Login</Link>
            </motion.div>
            <motion.div
              className="bg-blue-400 p-1 min-w-25 rounded text-center text-white"
              initial={{ y: 25, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: { duration: 0.4, delay: 0.4 },
              }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.9, y: 2 }}
            >
              <Link to="/registerv2">Register</Link>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
