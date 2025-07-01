import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css"; // import Tailwind CSS here
declare module "swiper/css";
declare module "swiper/css/navigation";
declare module "swiper/css/pagination";
declare module "swiper/css/autoplay";
declare module "swiper/css/effect-fade";
import "./i18n";

function Login({ onLogin }: { onLogin: (email: string) => void }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === "r.onodera@nishimura.com") {
      setError("");
      onLogin(email.trim());
    } else {
      setError("Access denied. Invalid email.");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f0f4f8",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "3rem 4rem",
          borderRadius: "12px",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
          width: "320px",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "1.5rem", color: "#333", fontWeight: "700", fontSize: "1.75rem" }}>
          Welcome!
        </h2>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              padding: "0.75rem 1rem",
              fontSize: "1rem",
              borderRadius: "8px",
              border: "1.5px solid #ccc",
              transition: "border-color 0.3s ease",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#4f46e5")}
            onBlur={(e) => (e.target.style.borderColor = "#ccc")}
          />
          <button
            type="submit"
            style={{
              padding: "0.75rem 1rem",
              fontSize: "1.1rem",
              fontWeight: "600",
              color: "#fff",
              backgroundColor: "#4f46e5",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(79, 70, 229, 0.4)",
              transition: "background-color 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#4338ca";
              e.currentTarget.style.boxShadow = "0 6px 16px rgba(67, 56, 202, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#4f46e5";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(79, 70, 229, 0.4)";
            }}
          >
            Login
          </button>
        </form>
        {error && (
          <p
            style={{
              marginTop: "1rem",
              color: "#dc2626",
              fontWeight: "600",
              fontSize: "0.95rem",
            }}
          >
            {error}
          </p>
        )}
      </div>
    </div>

  );
}

const rootElement = document.getElementById("root")!;
const root = createRoot(rootElement);

function Root() {
  const [userEmail, setUserEmail] = useState<string | null>(null);

  return (
    <BrowserRouter>
      {!userEmail ? <Login onLogin={setUserEmail} /> : <App />}
    </BrowserRouter>
  );
}

root.render(<Root />);
