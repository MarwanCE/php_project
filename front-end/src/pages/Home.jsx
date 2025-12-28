// import Header from "../components/Header";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import Sidebar from "../components/Sidebar";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { Children, useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [filier, setFilier] = useState("");

  const { state } = useLocation();
  const { id } = state;

  axios
    .post("http://127.0.0.1:8000/api/find", { id: id })
    .then((user) => {
      // console.log(user.data.user);
      // console.log(user.data.filier);
      setName(user.data.user.name);
      setLname(user.data.user.lastName);
      setEmail(user.data.user.email);
      setFilier(user.data.filier);
    })
    .catch((err) => {
      console.log(err.response.data);
    });

  return (
    <>
      <Sidebar />
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
        exit={{ x: 200, opacity: 0 }}
      >
        <main className="w-5/6 h-screen ml-55 flex items-center bg-[url('./assets/info_pic.jpeg')] bg-no-repeat bg-right bg-size-[auto_600px]">
          <div className="ml-12">
            <motion.h1
              className="text-6xl mb-3 font-bold"
              initial={{ x: -500, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              Welcome Student
            </motion.h1>
            <Para label="Name" value={name} delay={0.4} />
            <Para label="Last Name" value={lname} delay={0.6} />
            <Para label="Email" value={email} delay={0.8} />
            <Para label="Filiere" value={filier} delay={1} />
          </div>
        </main>
      </motion.div>
    </>
  );
}

const Para = ({ label, value, delay }) => {
  return (
    <motion.p
      className="text-4xl mb-3"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay, duration: 0.5 }}
    >
      <span className="font-bold">{label}: </span> {value}
    </motion.p>
  );
};

// test@gmail
