import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !name.trim() ||
      !email.trim() ||
      !password.trim() ||
      !repeatPassword.trim()
    ) {
      setError("Please complete all fields.");
      return;
    }

    if (password !== repeatPassword) {
      setError("Passwords do not match.");
      return;
    }

    localStorage.setItem("harmoniq_pending_name", name);
    navigate("/photo");
  };

  return (
    <main className="app-container section-space">
      <div className="card-surface mx-auto w-full max-w-xl p-8">
        <h1 className="text-4xl font-extrabold">Register</h1>
        <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
          Create your Harmoniq account.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="h-12 w-full rounded-xl border border-[hsl(var(--border))] bg-white px-4"
          />
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-12 w-full rounded-xl border border-[hsl(var(--border))] bg-white px-4"
          />
          <input
            type="password"
            placeholder="Create a strong password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-12 w-full rounded-xl border border-[hsl(var(--border))] bg-white px-4"
          />
          <input
            type="password"
            placeholder="Repeat your password"
            value={repeatPassword}
            onChange={(event) => setRepeatPassword(event.target.value)}
            className="h-12 w-full rounded-xl border border-[hsl(var(--border))] bg-white px-4"
          />
          {error ? (
            <p className="text-sm text-[hsl(var(--destructive))]">{error}</p>
          ) : null}
          <Button type="submit" className="w-full">
            Create account
          </Button>
        </form>
        <p className="mt-4 text-sm text-[hsl(var(--muted-foreground))]">
          Already have an account?{" "}
          <Link to="/login" className="font-bold underline underline-offset-4">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
};
