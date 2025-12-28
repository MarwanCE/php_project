import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import axios from "axios";

export default function Student() {
  const [name, setName] = useState("");
  const [password, setPass] = useState("");
  const [err, setErr] = useState();

  const navigate = useNavigate();

  const Send = async (e) => {
    e.preventDefault();

    const check = {
      name: name,
      password: password,
    };

    try {
      await axios.post("http://127.0.0.1:8000/api/loginp", check);
      navigate("/");
    } catch {
      setErr("Check your password or name!");
    }
  };

  return (
    <>
      <Header />
      <motion.div
        className="grid place-content-center gap-9 h-screen bg-[url('./assets/professor_pic2.jpeg')] bg-no-repeat bg-right bg-size-[auto_500px]"
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        transition={{ duration: 0.4 }}
        exit={{ x: "-100%" }}
      >
        <div>
          <h1 className="text-2xl text-w">
            Welcome{" "}
            <span className="font-bold text-4xl text-amber-500">Professor</span>
          </h1>
          <p className="w-2/3">
            this page is a login page for{" "}
            <span className="text-amber-500">Professors</span>
          </p>
        </div>
        <div className="w-2/3">
          <label className="text-gray-700 text-sm">Name:</label>
          <br />
          <input
            type="email"
            className="border-b border-gray-400 focus:border-blue-500 focus:outline-0 w-full"
            onChange={(e) => {
              setName(e.target.value);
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
              <button onClick={Send}>Login</button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
