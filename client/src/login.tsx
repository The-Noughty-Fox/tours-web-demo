import { useState } from "react";
import { useNavigate } from "react-router";

import { type Session, setSession } from "./session";

export default function Login() {
  let navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Handle login logic here

    try {
      setLoading(true);

      const response = await fetch(
        `https://swine-enjoyed-martin.ngrok-free.app/users/sign-in`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      if (!response.ok) {
        throw new Error("Login failed");
      }

      setSession((await response.json()) as Session);
      navigate("/tours"); // Navigate to the dashboard after successful login
      // Redirect or update UI based on successful login
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "An unknown error occurred"
      );
      console.error("Login failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh"
      }}
    >
      <p style={{ marginBottom: "1rem", fontSize: "1.2rem" }}>
        Sign in to your account
      </p>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column" }}
      >
        <input
          value={formData.email}
          onChange={e => setFormData({ ...formData, email: e.target.value })}
          style={{
            marginBottom: "1rem",
            border: "1px solid #ccc",
            padding: "0.5rem"
          }}
          type="text"
          placeholder="Email"
        />
        <input
          value={formData.password}
          onChange={e => setFormData({ ...formData, password: e.target.value })}
          style={{
            marginBottom: "1rem",
            border: "1px solid #ccc",
            padding: "0.5rem"
          }}
          type="password"
          placeholder="Password"
        />
        <button
          style={{
            border: "1px solid #ccc",
            padding: "0.5rem",
            cursor: "pointer"
          }}
          type="submit"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  );
}
