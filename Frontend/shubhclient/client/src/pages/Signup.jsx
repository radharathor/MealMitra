import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    address: "",
    city: "",
    pincode: "",
    role: "CUSTOMER",
    licenceNo: "",
    kitchenName: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const dataToSend = {
        ...form,
        location: form.address,
      };

      await axios.post("http://localhost:9999/api/auth/register", dataToSend);

      alert("Account Created 🎉 Welcome to MealMitra!");
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Oops! Something went wrong 😬 Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-2 py-35">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 animate-fade">

        <h2 className="text-3xl font-extrabold text-center text-gray-900">
          Let’s Get You Onboard 🚀
        </h2>
        <p className="text-center text-gray-500 text-sm mb-6">
          Good food, good mood 😋
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded-lg text-sm mb-4 text-center">
            {error}
          </div>
        )}

        <form
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          onSubmit={handleSubmit}
        >
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-gray-500 uppercase ml-1">
              I want to join as
            </label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="input-style bg-slate-50 font-semibold"
            >
              <option value="CUSTOMER">Customer 🍽️</option>
              <option value="HOMEMAKER">Homemaker (Chef 👩‍🍳)</option>
              <option value="DELIVERY">Delivery Partner 🛵</option>
            </select>
          </div>

          <input
            name="name"
            placeholder="Full Name"
            className="input-style"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone Number"
            className="input-style"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            className="input-style"
            value={form.email}
            onChange={handleChange}
            required
          />

          {/* 🐵 FUNNY PASSWORD FIELD */}
          <div className="relative">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password (monkey is watching 🙈)"
              className="input-style pr-10"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/3 -translate-y-1/2 text-2xl cursor-pointer select-none"
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "🙉" : "🙈"}
            </button>

            <p className="text-xs text-gray-400 ml-1 mt-1">
              Click the monkey to peek 👀
            </p>
          </div>

          {/* HOMEMAKER */}
          {form.role === "HOMEMAKER" && (
            <>
              <div className="md:col-span-2 border-t border-orange-200 pt-3">
                <p className="text-xs font-bold text-orange-600 uppercase">
                  Kitchen Details 🍳
                </p>
              </div>
              <input
                name="kitchenName"
                placeholder="Kitchen Name"
                className="input-style md:col-span-2"
                value={form.kitchenName}
                onChange={handleChange}
                required
              />
              <input
                name="address"
                placeholder="Kitchen Address"
                className="input-style md:col-span-2"
                value={form.address}
                onChange={handleChange}
                required
              />
            </>
          )}

          {/* DELIVERY */}
          {form.role === "DELIVERY" && (
            <>
              <div className="md:col-span-2 border-t border-blue-200 pt-3">
                <p className="text-xs font-bold text-blue-600 uppercase">
                  Licence Verification 🛂
                </p>
              </div>
              <input
                name="licenceNo"
                placeholder="Driving Licence Number"
                className="input-style md:col-span-2"
                value={form.licenceNo}
                onChange={handleChange}
                required
              />
            </>
          )}

          {/* CUSTOMER */}
          {form.role === "CUSTOMER" && (
            <input
              name="address"
              placeholder="Home Address"
              className="input-style md:col-span-2"
              value={form.address}
              onChange={handleChange}
              required
            />
          )}

          <input
            name="city"
            placeholder="City"
            className="input-style"
            value={form.city}
            onChange={handleChange}
            required
          />
          <input
            name="pincode"
            placeholder="Pincode"
            className="input-style"
            value={form.pincode}
            onChange={handleChange}
            required
          />

          <div className="md:col-span-2 mt-6">
            <button type="submit" disabled={loading} className="btn-primary">
              {loading
                ? "Cooking your account... 👨‍🍳🔥"
                : "Start My Food Journey 🍱"}
            </button>
          </div>
        </form>

        <p className="text-center text-gray-500 mt-6 text-sm">
          Already part of the food gang?{" "}
          <span
            className="text-orange-500 cursor-pointer hover:underline font-bold"
            onClick={() => navigate("/login")}
          >
            Login here 🔑
          </span>
        </p>
      </div>

      <style jsx>{`
        @keyframes fade {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade {
          animation: fade 0.4s ease-out;
        }

        .input-style {
          width: 100%;
          padding: 12px 14px;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          outline: none;
          transition: 0.2s;
          font-size: 0.95rem;
          background: #f8fafc;
        }

        .input-style:focus {
          border-color: #f97316;
          box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.2);
          background: #ffffff;
        }

        .btn-primary {
          width: 100%;
          background: #f97316;
          color: white;
          padding: 14px;
          border-radius: 14px;
          font-weight: 800;
          transition: 0.3s;
          cursor: pointer;
          border: none;
          font-size: 1rem;
        }

        .btn-primary:hover {
          background: #ea580c;
          box-shadow: 0 10px 30px rgba(249, 115, 22, 0.35);
          transform: translateY(-1px);
        }

        .btn-primary:disabled {
          background: #fdba74;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}

export default Signup;
