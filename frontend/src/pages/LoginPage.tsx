import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";

export const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please fill in email and password.");
      return;
    }

    localStorage.setItem("harmoniq_token", "temp-token");
    localStorage.setItem("harmoniq_user_name", "Naomi");
    navigate("/");
  };

  return (
    <main className="app-container section-space">
      <div className="card-surface mx-auto w-full max-w-xl p-8">
        <h1 className="text-4xl font-extrabold">Login</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-12 w-full rounded-xl border border-[hsl(var(--border))] bg-white px-4"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-12 w-full rounded-xl border border-[hsl(var(--border))] bg-white px-4"
          />
          {error ? (
            <p className="text-sm text-[hsl(var(--destructive))]">{error}</p>
          ) : null}
          <Button type="submit" className="w-full">
            Login
          </Button>
        </form>
        <p className="mt-4 text-sm text-[hsl(var(--muted-foreground))]">
          No account?{" "}
          <Link
            to="/register"
            className="font-bold underline underline-offset-4"
          >
            Register
          </Link>
        </p>
      </div>
    </main>
  );
};
