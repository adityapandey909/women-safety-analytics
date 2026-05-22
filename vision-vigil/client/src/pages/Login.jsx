import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

const Login = () => {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const [showPassword, setShowPassword] =
    useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e
  ) => {

    e.preventDefault();

    try {

      const res =
        await API.post(
          "/auth/login",
          formData
        );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(
          res.data.user
        )
      );

      alert("Login Successful");

      navigate("/");

    } catch (error) {

      alert(
        error.response.data.message
      );

    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617]">

      <div className="w-full max-w-md bg-[#0F172A] border border-white/10 rounded-3xl p-8">

        <h1 className="text-4xl font-bold">
          Login
        </h1>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full bg-[#020617] border border-white/10 rounded-xl p-4 outline-none"
          />

          <div className="relative">

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full bg-[#020617] border border-white/10 rounded-xl p-4 outline-none pr-14"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </button>

          </div>

          <button className="w-full bg-purple-600 hover:bg-purple-700 transition py-4 rounded-xl font-bold">
            Login
          </button>

        </form>

      </div>

    </div>
  );
};

export default Login;