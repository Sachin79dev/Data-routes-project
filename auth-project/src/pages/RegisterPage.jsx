import React, { useState, useContext } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { Auth } from "../context/AuthContext";
import { toast } from "react-toastify";

const RegisterPage = () => {
  const { setRegisteredUsers, registeredUsers, setLoggedInUser } = useContext(Auth);
  let nav = useNavigate();

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  let formSubmit = (data) => {
    let users = [...registeredUsers, data]
    setRegisteredUsers(users);
    setLoggedInUser(data)
    localStorage.setItem("LoggedInUser", JSON.stringify(data));
    localStorage.setItem('registeredUsers', JSON.stringify(users))
    toast.success("User Registered Successfully!");
    reset();
    nav("/main")
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Create Account 🚀
          </h1>
          <p className="text-slate-500 mt-2">Register to get started</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(formSubmit)} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Full Name
            </label>

            <input
              {...register("name", {
                required: "Name is Required",
              })}
              type="text"
              placeholder="Enter your full name"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>

            <input
              {...register("email", {
                required: "Email is Required",
              })}
              type="email"
              placeholder="Enter your email"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Password
            </label>

            <div className="relative">
              <input
                {...register("password", {
                  required: "Password is Required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                type="password"
                placeholder="Create a password"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 pr-16 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Create Account
          </button>
        </form>

        {/* Bottom */}
        <div className="mt-8 text-center text-slate-600">
          Already have an account?{" "}
          <button
            onClick={() => nav("/")}
            className="text-indigo-600 font-semibold hover:underline cursor-pointer"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
