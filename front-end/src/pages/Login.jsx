// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "motion/react";
import { Link /*useNavigate*/ } from "react-router-dom";

import axios from "axios";
import { useState } from "react";

export default function Login() {
  // const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  // const [exiting, setExiting] = useState(false);

  const Send = async (e) => {
    e.preventDefault();
    setErr("");

    const check = {
      email: email,
      password: pass,
    };

    try {
      const d = await axios.post("http://127.0.0.1:8000/api/login", check);
      // navigate("/");
      window.location.href = d.data.redirect;
    } catch {
      setErr("check your password or email");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-500">
      <motion.form
        onSubmit={Send}
        className="bg-white h-3/4 w-1/4 rounded-l-lg grid place-content-center gap-y-2.5"
        initial={{ x: 170, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 170, opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* <label htmlFor="user">Username: </label>
          <input className="border rounded" type="text" name="user" />*/}
        <h1 className="font-bold text-5xl">Sign In</h1>
        <label htmlFor="email">Email: </label>
        <input
          className="border rounded"
          type="text"
          name="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <label htmlFor="pass">Password: </label>
        <input
          className="border rounded"
          type="password"
          name="pass"
          value={pass}
          onChange={(e) => {
            setPass(e.target.value);
          }}
        />
        <AnimatePresence>
          {err && (
            <motion.p
              className="text-red-500 font-bold max-w-55 text-center"
              initial={{ opacity: 0 }}
              animate={{ rotate: [0, -5, 5, -5, 0], opacity: 1 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.3 }}
            >
              {err}
            </motion.p>
          )}
        </AnimatePresence>
        <div className="flex justify-between mt-3">
          <button
            type="submit"
            className="cursor-pointer bg-gray-600 text-white w-25 text-center p-1 rounded"
          >
            Sign
          </button>
          <Link
            className="bg-gray-600 text-white w-25 text-center p-1 rounded"
            to={"/Register"}
          >
            Register
          </Link>
        </div>
      </motion.form>
      <motion.div
        className="h-3/4 w-1/4 rounded-r-lg z-10 bg-cover bg-center text-center"
        style={{
          backgroundImage: `url(https://i.pinimg.com/736x/09/9c/5b/099c5b064747335ed0daa56cd21d59ed.jpg)`,
        }}
        initial={{ x: -170 }}
        animate={{ x: 0 }}
        exit={{ x: -170 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h1
          className="font-bold text-4xl mt-10 mb-2"
          initial={{ x: -70, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -70, opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          Welcome
        </motion.h1>
        <motion.h2
          initial={{ x: -70, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -70, opacity: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Wanna LogIn?
        </motion.h2>
        <motion.h3
          initial={{ x: -70, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -70, opacity: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          Or Register 
        </motion.h3>
      </motion.div>
    </div>
  );
}
