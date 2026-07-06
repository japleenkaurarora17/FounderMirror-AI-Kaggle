import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Auto-login if already authenticated
  useEffect(() => {
    if (localStorage.getItem("loggedIn")) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const login = () => {
    if (
      email === "demo@foundermirror.ai" &&
      password === "founder123"
    ) {
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("businessName", "FounderMirror Demo");
      navigate("/dashboard");
    } else {
      alert("Invalid demo credentials");
    }
  };

  const demoLogin = () => {
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("businessName", "FounderMirror Demo");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#0B1120] flex items-center justify-center text-white px-4">

      <div className="w-full max-w-md bg-[#111827] rounded-2xl shadow-2xl p-10 border border-slate-700">

        <h1 className="text-4xl font-bold text-center mb-2">
          FounderMirror AI
        </h1>

        <p className="text-center text-gray-400 mb-8">
          Your AI Co-Founder That Thinks With You
        </p>

        <input
          className="w-full p-3 rounded-lg bg-[#1F2937] border border-slate-700 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-3 rounded-lg bg-[#1F2937] border border-slate-700 mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-indigo-600 hover:bg-indigo-700 transition-all p-3 rounded-lg font-semibold mb-4"
        >
          Login
        </button>

        <button
          onClick={demoLogin}
          className="w-full border border-indigo-500 text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all p-3 rounded-lg font-semibold"
        >
          🚀 Try Demo
        </button>

        

      </div>

    </div>
  );
}