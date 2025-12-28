import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import { useState } from "react";
import axios from "axios";

export default function Registerv2() {
  const [inputs, setInputs] = useState({
    fname: "",
    lname: "",
    email: "",
    pass: "",
    filier: "",
  });

  const [errors, setErrors] = useState({
    fname: "",
    lname: "",
    email: "",
    pass: "",
    filier: "",
  });

  const navigate = useNavigate();

  const inputChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setInputs((p) => {
      return { ...p, [name]: value };
    });

    if (name == "fname" && value.length < 3) {
      setErrors((e) => {
        return { ...e, fname: "first name most be more than 3 characters" };
      });
    } else if (name == "lname" && value.length < 3) {
      setErrors((e) => {
        return { ...e, lname: "last name most be more than 3 characters" };
      });
    } else if (name == "pass" && value.length < 8) {
      setErrors((e) => {
        return { ...e, pass: "password most be more than 8 characters" };
      });
    } else {
      setErrors((e) => {
        return { ...e, [name]: "" };
      });
    }
  };

  const Send = (e) => {
    e.preventDefault();

    const newUser = {
      name: inputs.fname,
      lastName: inputs.lname,
      email: inputs.email,
      password: inputs.pass,
      filier: inputs.filier,
      type: "etudiant",
    };

    axios
      .post("http://127.0.0.1:8000/api/register", newUser)
      .then(() => {
        navigate("/student");
      })
      .catch((err) => {
        console.log(err.message);
      });
  };
  return (
    <motion.div
      className="grid place-content-center h-screen w-full bg-[url('./assets/signup.jpg')] bg-no-repeat bg-right bg-size-[auto_600px]"
      initial={{ x: "-100%" }}
      animate={{ x: 0 }}
      transition={{ duration: 0.4 }}
      exit={{ x: "-100%" }}
    >
      <form
        onSubmit={Send}
        className="bg-white rounded-r-lg grid place-content-center gap-y-1.5"
        // initial={{ x: 170, opacity: 0 }}
        // animate={{ x: 0, opacity: 1 }}
        // exit={{ x: 170, opacity: 0 }}
        // transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h1 className="font-bold text-5xl self-start">Sign Up</h1>
        <label htmlFor="fname" className="text-gray-700 text-sm mt-2">
          FirstName:{" "}
        </label>
        <input
          className="border-b border-gray-400 focus:border-blue-500 focus:outline-0 w-full"
          type="text"
          name="fname"
          onChange={(e) => {
            inputChange(e);
          }}
        />
        {errors.fname && (
          <motion.p
            className="text-red-500 font-bold max-w-55 text-center"
            initial={{ opacity: 0 }}
            animate={{ rotate: [0, -5, 5, -5, 0], opacity: 1 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
          >
            {errors.fname}
          </motion.p>
        )}
        <label htmlFor="lname" className="text-gray-700 text-sm mt-2">
          LastName:{" "}
        </label>
        <input
          className="border-b border-gray-400 focus:border-blue-500 focus:outline-0 w-full"
          type="text"
          name="lname"
          onChange={(e) => {
            inputChange(e);
          }}
        />
        {errors.lname && (
          <motion.p
            className="text-red-500 font-bold max-w-55 text-center"
            initial={{ opacity: 0 }}
            animate={{ rotate: [0, -5, 5, -5, 0], opacity: 1 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.3 }}
          >
            {errors.lname}
          </motion.p>
        )}
        <label htmlFor="filier" className="text-gray-700 text-sm mt-2">
          Filiere:{" "}
        </label>
        <input
          className="border-b border-gray-400 focus:border-blue-500 focus:outline-0 w-full"
          type="text"
          name="filier"
          onChange={(e) => {
            inputChange(e);
          }}
        />
        <label htmlFor="email" className="text-gray-700 text-sm mt-2">
          Email:{" "}
        </label>
        <input
          className="border-b border-gray-400 focus:border-blue-500 focus:outline-0 w-full"
          type="email"
          name="email"
          onChange={(e) => {
            inputChange(e);
          }}
        />
        <label htmlFor="pass" className="text-gray-700 text-sm mt-2">
          Password:{" "}
        </label>
        <input
          className="border-b border-gray-400 focus:border-blue-500 focus:outline-0 w-full"
          type="password"
          name="pass"
          onChange={(e) => {
            inputChange(e);
          }}
        />
        {errors.pass && (
          <motion.p
            className="text-red-500 font-bold max-w-55 text-center"
            initial={{ opacity: 0 }}
            animate={{ rotate: [0, -5, 5, -5, 0], opacity: 1 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.3 }}
          >
            {errors.pass}
          </motion.p>
        )}
        <div className="flex justify-between mt-3">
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
            <Link to="/student">Login</Link>
          </motion.div>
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
            <Link onClick={Send}>Sign Up</Link>
          </motion.div>
        </div>
      </form>
    </motion.div>
  );
}
