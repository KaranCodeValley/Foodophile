import { USER_API_END_POINT } from '@/utils/constant';
import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate for redirecting
import { toast } from 'sonner';
import store from "@/redux/store"
import { useDispatch } from 'react-redux';
import { setUser } from '@/redux/authSlice';
const Login = () => {
  
  const [input, setInput] = useState({
      email: "",
      password: "",
    })
    const dispatch = useDispatch();
    const navigate = useNavigate();
  
    const changeEventHandler = (e) =>{
      setInput({...input, [e.target.name]: e.target.value})
    }
  
    const submitHandler = async (e) => {
      e.preventDefault();
      try {
        const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        });
        if (res.data.success) {
          dispatch(setUser(res.data.user))
          navigate("/");
          toast.success(res.data.message);
        }
      } catch (error) {
        console.log(error);
        toast.error(error.response.data.message)
      }
    };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-zinc-900 text-white">
        <form onSubmit={submitHandler} className="bg-zinc-800 p-10 rounded shadow-md w-96">
          <h2 className="text-2xl text-white mb-4">Login</h2>
          <div className="mb-4">
            <label className="block text-gray-300" htmlFor="email">Email</label>
            <input
              className="w-full p-2 border border-zinc-600 rounded text-white focus:outline-none focus:ring focus:ring-blue-500"
              type="email"
              id="email"
              name="email"
              value={input.email}
              onChange={changeEventHandler}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-300" htmlFor="password">Password</label>
            <input
              className="w-full p-2 border border-zinc-600 rounded text-white focus:outline-none focus:ring focus:ring-blue-500"
              type="password"
              id="password"
              name="password"
              value={input.password}
              onChange={changeEventHandler}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#fc424c] hover:bg-[#FB2C36] text-white py-2 rounded"
          >
            Login
          </button>
          <p className="mt-4 text-gray-300 text-center">
            If you are new, <Link to="/register" className="text-blue-500 hover:underline">sign up here</Link>.
          </p>
        </form>
      </div>
    </>
  );
};

export default Login;
