// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "motion/react";
import { Link, useNavigate } from "react-router-dom";

import axios from "axios";
import { useState } from "react";

export default function Register() {
  // const [fname, setfName] = useState("");
  // const [lname, setlName] = useState("");
  // const [email, setEmail] = useState("");
  // const [pass, setPass] = useState("");
  // const [filier, setFilier] = useState("");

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
        navigate("/login");
      })
      .catch((err) => {
        console.log(err.message);
      });
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-500">
      <motion.div
        className="h-3/4 w-1/4 rounded-l-lg z-10 bg-cover bg-center text-center"
        style={{
          backgroundImage: `url(https://i.pinimg.com/736x/09/9c/5b/099c5b064747335ed0daa56cd21d59ed.jpg)`,
        }}
        initial={{ x: 170 }}
        animate={{ x: 0 }}
        exit={{ x: 170 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h1
          className="font-bold text-4xl mt-10 mb-2"
          initial={{ x: -70, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -70, opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          Register
        </motion.h1>
        <motion.h2
          initial={{ x: -70, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -70, opacity: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Wanna Register?
        </motion.h2>
        <motion.h3
          initial={{ x: -70, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -70, opacity: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <motion.span
            style={{ display: "inline-block", position: "relative" }}
            animate={{ x: [0, -5, 5, -5, 0] }}
            transition={{ repeat: Infinity }}
          >
            
          </motion.span>{" "}
          Or LogIn
        </motion.h3>
      </motion.div>
      <motion.form
        onSubmit={Send}
        className="bg-white h-3/4 w-1/4 rounded-r-lg grid place-content-center gap-y-1.5"
        initial={{ x: -170, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: -170, opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-bold text-5xl self-start">Sign Up</h1>
        <label htmlFor="fname">FirstName: </label>
        <input
          className="border rounded"
          type="text"
          name="fname"
          onChange={(e) => {
            inputChange(e);
          }}
        />
        <AnimatePresence>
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
        </AnimatePresence>
        <label htmlFor="lname">LastName: </label>
        <input
          className="border rounded"
          type="text"
          name="lname"
          onChange={(e) => {
            inputChange(e);
          }}
        />
        <AnimatePresence>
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
        </AnimatePresence>
        <label htmlFor="filier">Filiere: </label>
        <input
          className="border rounded"
          type="text"
          name="filier"
          onChange={(e) => {
            inputChange(e);
          }}
        />
        <label htmlFor="email">Email: </label>
        <input
          className="border rounded"
          type="email"
          name="email"
          onChange={(e) => {
            inputChange(e);
          }}
        />
        <label htmlFor="pass">Password: </label>
        <input
          className="border rounded"
          type="password"
          name="pass"
          onChange={(e) => {
            inputChange(e);
          }}
        />
        <AnimatePresence>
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
        </AnimatePresence>
        <div className="flex justify-between mt-3">
          <Link
            className="bg-gray-600 text-white w-25 text-center p-1 rounded"
            to={"/Login"}
          >
            Login
          </Link>
          <button
            type="submit"
            className="cursor-pointer bg-gray-600 text-white w-25 text-center p-1 rounded"
          >
            Sign Up
          </button>
        </div>
      </motion.form>
    </div>
  );
}
