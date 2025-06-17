import { USER_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Register = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("password", input.password);
    try {
      const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };
  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-zinc-900 text-white">
        <form
          onSubmit={submitHandler}
          className="bg-zinc-800 p-10 rounded shadow-md w-96"
        >
          <h2 className="text-2xl text-white mb-4">Register</h2>
          <div className="mb-4">
            <label className="block text-gray-300" htmlFor="fullname">
              FullName
            </label>
            <input
              className="w-full p-2 border border-zinc-600 rounded text-white focus:outline-none focus:ring focus:ring-blue-500"
              type="text"
              id="fullname"
              value={input.fullname}
              name="fullname"
              onChange={changeEventHandler}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-300" htmlFor="email">
              Email
            </label>
            <input
              className="w-full p-2 border border-zinc-600 rounded text-white focus:outline-none focus:ring focus:ring-blue-500"
              type="email"
              id="email"
              value={input.email}
              name="email"
              onChange={changeEventHandler}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-300" htmlFor="password">
              Password
            </label>
            <input
              className="w-full p-2 border border-zinc-600 rounded text-white focus:outline-none focus:ring focus:ring-blue-500"
              type="password"
              id="password"
              value={input.password}
              name="password"
              onChange={changeEventHandler}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#fc424c] hover:bg-[#FB2C36] text-white py-2 rounded"
          >
            SignUp
          </button>
          <p className="mt-4 text-gray-300 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-500 hover:underline">
              Login here{" "}
            </Link>
            .
          </p>
        </form>
      </div>
    </>
  );
};

export default Register;
