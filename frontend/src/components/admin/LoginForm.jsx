import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { api, errMsg } from "@/lib/client-api";
import { Field, Spinner } from "./ui";
export function LoginForm({ dbReady }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [shake, setShake] = useState(0);
  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await api("/api/auth/login", { body: { email, password } });
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(errMsg(err));
      setShake((n) => n + 1);
      setBusy(false);
    }
  }
  return (
    <motion.div
      key={shake}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0, x: shake ? [0, -10, 10, -6, 6, 0] : 0 }}
      transition={{ duration: shake ? 0.4 : 0.5 }}
      className="w-full max-w-[400px] rounded-2xl border border-slate-200 bg-white p-8 shadow-xl"
    >
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-display text-lg font-bold text-white">
          M
        </span>
        <div>
          <h1 className="font-display text-xl font-bold leading-tight">Admin sign in</h1>
          <p className="text-sm text-slate-500">Mobixa portfolio</p>
        </div>
      </div>

      {!dbReady && (
        <p
          role="alert"
          className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"
        >
          The database is not configured. Set <code className="font-mono">MONGODB_URI</code> and run{" "}
          <code className="font-mono">npm run seed</code> first.
        </p>
      )}

      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <Field label="Email" htmlFor="email">
          <input
            id="email"
            type="email"
            autoComplete="username"
            required
            className="field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>
        <Field label="Password" htmlFor="password">
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            className="field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>
        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
            {error}
          </p>
        )}
        <button type="submit" className="btn-admin" disabled={busy || !dbReady}>
          {busy ? (
            <>
              <Spinner /> Signing in…
            </>
          ) : (
            "Sign in"
          )}
        </button>
      </form>
    </motion.div>
  );
}
