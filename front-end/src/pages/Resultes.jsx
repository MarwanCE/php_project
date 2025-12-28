// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import Sidebar from "../components/Sidebar";
import axios from "axios";
import { useState } from "react";

export default function Resultes() {
  const [result, setResult] = useState("");

  const check = async (id) => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/result", {
        id: id,
      });
      setResult(res.data.remarque);
    } catch (err) {
      console.log(err.response);
    }
  };

  return (
    <>
      <Sidebar />
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
        exit={{ x: 200, opacity: 0 }}
      >
        <main className="w-5/6 h-screen ml-55 flex items-center bg-[url('./assets/resultes.jpeg')] bg-no-repeat bg-right bg-size-[auto_600px]">
          <div className="ml-12">
            <motion.h1
              className="text-6xl mb-3 font-bold"
              initial={{ x: -500, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              Resultes
            </motion.h1>
            <div className="mb-3">
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.9, y: 3 }}
                onClick={() => check(1)}
                className="mr-2 bg-gray-600 p-2 text-white rounded hover:cursor-pointer"
              >
                encadrant
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.9, y: 3 }}
                onClick={() => check(2)}
                className="mr-2 bg-gray-600 p-2 text-white rounded hover:cursor-pointer"
              >
                rapporteur
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.9, y: 3 }}
                onClick={() => check(3)}
                className="mr-2 bg-gray-600 p-2 text-white rounded hover:cursor-pointer"
              >
                examinateur
              </motion.button>
            </div>
            <p>results here:</p>
            {result && (
              <motion.p
                key={result}
                className="mt-1.5 w-1/2 text-green-600"
                initial={{ y: 25, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 25, opacity: 0 }}
              >
                {result}
              </motion.p>
            )}
          </div>
        </main>
      </motion.div>
    </>
  );
}
