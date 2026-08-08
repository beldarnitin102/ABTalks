import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, ShieldCheck, ArrowLeft, Loader2 } from "lucide-react";
import Logo from "../components/Logo.jsx";
import { api } from "../lib/api.js";

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState("email"); // email | otp
  const [email, setEmail] = useState("");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [resendIn, setResendIn] = useState(0);
  const inputsRef = useRef([]);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  async function handleSendOtp(e) {
    e?.preventDefault();
    setError("");
    if (!isValidEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setLoading(true);
    try {
      localStorage.setItem("abtalks_email", email.toLowerCase());
      const res = await api.sendOtp(email);
      setInfo(res.message || `Code sent to ${email}`);
      if (res.devCode) setInfo((m) => `${m} (dev mode code: ${res.devCode})`);
      setStep("otp");
      setResendIn(30);
      setTimeout(() => inputsRef.current[0]?.focus(), 50);
    } catch (err) {
      setError(err.message || "Couldn't send the code. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleDigitChange(i, val) {
    if (!/^\d?$/.test(val)) return;
    const next = [...code];
    next[i] = val;
    setCode(next);
    if (val && i < 5) inputsRef.current[i + 1]?.focus();
  }

  function handleKeyDown(i, e) {
    if (e.key === "Backspace" && !code[i] && i > 0) {
      inputsRef.current[i - 1]?.focus();
    }
  }

  async function handleVerify(e) {
    e?.preventDefault();
    setError("");
    const fullCode = code.join("");
    if (fullCode.length !== 6) {
      setError("Enter the full 6-digit code.");
      return;
    }
    setLoading(true);
    try {
      await api.verifyOtp(email, fullCode);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "That code didn't work. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-ink flex flex-col">
      <header className="px-5 py-4">
        <button
          onClick={() => (step === "otp" ? setStep("email") : navigate("/"))}
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> {step === "otp" ? "Change email" : "Back"}
        </button>
      </header>

      <div className="flex-1 flex flex-col justify-center px-6 pb-20 max-w-sm w-full mx-auto">
        <Logo className="mb-8" />

        {step === "email" && (
          <>
            <h1 className="font-display font-bold text-2xl text-ink2 mb-1.5">Sign in to ABTalks</h1>
            <p className="text-sm text-muted mb-7 leading-relaxed">
              No password. We'll email you a 6-digit code — it's free and takes about 20 seconds.
            </p>
            <form onSubmit={handleSendOtp} className="space-y-4">
              <label className="block">
                <span className="text-xs font-medium text-muted mb-1.5 block">College email or personal email</span>
                <div className="relative">
                  <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    autoFocus
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@college.edu"
                    className="w-full rounded-xl border border-surface-line bg-surface pl-10 pr-3.5 py-3.5 text-sm text-ink2 placeholder:text-muted focus:border-signal outline-none transition-colors"
                  />
                </div>
              </label>
              {error && <p className="text-xs text-danger">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-ember px-6 py-3.5 font-display font-semibold text-ink shadow-glow hover:bg-ember-soft transition-colors disabled:opacity-60"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {loading ? "Sending code…" : "Send verification code"}
              </button>
            </form>
            <p className="mt-5 text-[11px] text-muted leading-relaxed inline-flex items-start gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              We only use this to verify it's really you and to save your streak. No spam.
            </p>
          </>
        )}

        {step === "otp" && (
          <>
            <h1 className="font-display font-bold text-2xl text-ink2 mb-1.5">Enter the code</h1>
            <p className="text-sm text-muted mb-7 leading-relaxed">
              Sent to <span className="text-ink2 font-medium">{email}</span>. Valid for 5 minutes.
            </p>
            <form onSubmit={handleVerify}>
              <div className="flex gap-2 justify-between mb-4">
                {code.map((d, i) => (
                  <input
                    key={i}
                    ref={(el) => (inputsRef.current[i] = el)}
                    value={d}
                    onChange={(e) => handleDigitChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    inputMode="numeric"
                    maxLength={1}
                    className="w-11 h-13 md:w-12 md:h-14 aspect-square rounded-xl border border-surface-line bg-surface text-center font-mono text-xl text-ink2 focus:border-signal outline-none transition-colors"
                  />
                ))}
              </div>
              {info && !error && <p className="text-xs text-signal mb-3 leading-relaxed">{info}</p>}
              {error && <p className="text-xs text-danger mb-3">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-ember px-6 py-3.5 font-display font-semibold text-ink shadow-glow hover:bg-ember-soft transition-colors disabled:opacity-60"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {loading ? "Verifying…" : "Verify and continue"}
              </button>
            </form>
            <button
              onClick={resendIn > 0 ? undefined : handleSendOtp}
              className={`mt-4 text-xs font-medium mx-auto block ${resendIn > 0 ? "text-muted" : "text-signal hover:underline"}`}
            >
              {resendIn > 0 ? `Resend code in ${resendIn}s` : "Resend code"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
