import axios from "axios";
import Sidebar from "../components/Sidebar";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import { useState } from "react";
import { useLocation } from "react-router-dom";

export default function Upload() {
  const [rapport, setRapport] = useState();
  const [stage, setStage] = useState();
  const [err, setErr] = useState();
  const [succ, setSucc] = useState();

  const { state } = useLocation();
  const { id } = state;

  const handleUpload = async () => {
    if (!stage || !rapport) {
      setErr("");
      setErr("Please select both files!");
      return;
    }

    const formData = new FormData();
    formData.append("stage", stage);
    formData.append("rapport", rapport);
    formData.append("id", id);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/upload",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setErr("");
      console.log(res.data);
      setSucc("Files uploaded successfully!");
    } catch (err) {
      console.log(err.response);
    }
  };

  // .then((user) => {
  //   // console.log(user.data.user);
  //   // console.log(user.data.filier);
  // })
  // .catch((err) => {
  //   console.log(err.response.data);
  // });

  return (
    <>
      <Sidebar />
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
        exit={{ x: 200, opacity: 0 }}
      >
        <main className="w-5/6 h-screen ml-55 flex items-center bg-[url('./assets/upload_pic.jpeg')] bg-no-repeat bg-right bg-size-[auto_600px]">
          <div className="ml-12">
            <motion.h1
              className="text-6xl mb-3 font-bold"
              initial={{ x: -500, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              Uploads
            </motion.h1>
            <motion.label
              className="font-bold text-2xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              Stage File:
            </motion.label>
            <br />
            <motion.input
              type="file"
              className="border-b hover:cursor-pointer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              onChange={(e) => {
                setStage(e.target.files[0]);
              }}
            />
            <br />
            <br />
            <motion.label
              className="font-bold text-2xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              Rapport File:
            </motion.label>
            <br />
            <motion.input
              type="file"
              className="border-b hover:cursor-pointer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              onChange={(e) => {
                setRapport(e.target.files[0]);
              }}
            />{" "}
            <br />
            {err && (
              <motion.p
                key={err}
                className="text-red-500 mt-1.5"
                initial={{ y: 25, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                {err}
              </motion.p>
            )}
            {succ && (
              <motion.p
                className="text-green-500 mt-1.5"
                initial={{ y: 25, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                {succ}
              </motion.p>
            )}
            <button
              className="mt-4 p-2 bg-gray-600 text-white rounded  hover:cursor-pointer"
              onClick={handleUpload}
            >
              Upload
            </button>
          </div>
        </main>
      </motion.div>
    </>
  );
}
