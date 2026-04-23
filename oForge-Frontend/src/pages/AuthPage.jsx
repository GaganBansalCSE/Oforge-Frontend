import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Lock, Loader2, Eye, EyeOff, User, ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";


const loginSchema = z.object({
  email: z.string().email("Valid email required"),
  password: z.string().min(6, "Min 6 characters"),
});

const signupSchema = z.object({
  name: z.string().min(2, "Min 2 characters"),
  email: z.string().email("Valid email required"),
  password: z.string().min(6, "Min 6 characters"),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const TESTIMONIALS = [
  { quote: "Found my co-founder in 48 hours. We shipped v1 in three weeks.", author: "Aarav Mehta", meta: "IIT Bombay · Distributed Systems" },
  { quote: "The proposal system filters out the noise. Every reply was serious.", author: "Meera Iyer", meta: "BITS Pilani · Compilers" },
  { quote: "First time I actually finished a side project. Team accountability is real.", author: "Kabir Shah", meta: "IIIT Hyderabad · ML Infra" },
];

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [tIdx] = useState(() => Math.floor(Math.random() * TESTIMONIALS.length));

  const schema = isLogin ? loginSchema : signupSchema;
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    setError(""); setSuccess(""); setIsLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 1500));
      if (isLogin) {
        setSuccess("Welcome back. Redirecting to your feed...");
      } else {
        setSuccess("Account created. Check your email to verify.");
        reset();
        setTimeout(() => setIsLogin(true), 2000);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const switchMode = () => { setIsLogin(!isLogin); reset(); setError(""); setSuccess(""); };
  const t = TESTIMONIALS[tIdx];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;1,400;1,600&family=DM+Mono:wght@300;400;500&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .ar {
          display: flex;
          min-height: 100svh;
          background: #fff;
          font-family: 'DM Sans', sans-serif;
        }

        .al {
          flex: 0 0 58%;
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 3.5rem 4rem;
          border-right: 1px solid #e4e4e4;
          overflow: hidden;
          background: #fff;
        }

        .grid-bg {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(#e8e8e8 1px, transparent 1px),
            linear-gradient(90deg, #e8e8e8 1px, transparent 1px);
          background-size: 48px 48px;
          opacity: 0.5;
          pointer-events: none;
        }

        .al-brand {
          position: relative; z-index: 2;
          display: flex; align-items: center; gap: 10px;
        }

        .al-brand-mark {
          width: 28px; height: 28px;
          border: 1.5px solid #18181b;
          border-radius: 6px;
          display: flex; align-items: center; justify-content: center;
        }

        .al-brand-name {
          font-family: 'Lora', serif;
          font-size: 17px; font-weight: 600;
          color: #18181b; letter-spacing: -0.02em;
        }

        .al-hero { position: relative; z-index: 2; }

        .al-label {
          font-family: 'DM Mono', monospace;
          font-size: 10.5px; text-transform: uppercase;
          letter-spacing: 0.18em; color: #71717a;
          margin-bottom: 1.5rem;
        }

        .al-headline {
          font-family: 'Lora', serif;
          font-size: clamp(2.2rem, 3.5vw, 3.2rem);
          font-weight: 500; color: #18181b;
          line-height: 1.08; letter-spacing: -0.025em;
        }

        .al-headline em { font-style: italic; color: #16a34a; }

        .al-sub {
          margin-top: 1.75rem;
          font-size: 15px; color: #52525b;
          line-height: 1.7; max-width: 440px; font-weight: 300;
        }

        .al-stats {
          margin-top: 2.5rem;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border: 1px solid #e4e4e4;
          border-radius: 6px;
          overflow: hidden;
          max-width: 440px;
        }

        .al-stat {
          padding: 1.2rem 1.4rem;
          border-right: 1px solid #e4e4e4;
          background: #fff;
        }
        .al-stat:last-child { border-right: none; }

        .al-stat-n {
          font-family: 'Lora', serif;
          font-size: 1.9rem; font-weight: 500;
          color: #18181b; line-height: 1;
          letter-spacing: -0.03em;
        }

        .al-stat-l {
          font-family: 'DM Mono', monospace;
          font-size: 9.5px; text-transform: uppercase;
          letter-spacing: 0.15em; color: #a1a1aa; margin-top: 5px;
        }

        .al-testimonial {
          position: relative; z-index: 2;
          border-left: 2px solid #16a34a;
          padding: 1rem 0 1rem 1.25rem;
          max-width: 440px;
        }

        .al-tq {
          font-family: 'Lora', serif;
          font-style: italic; font-size: 16px;
          color: #18181b; line-height: 1.55;
        }

        .al-ta {
          margin-top: 10px;
          font-family: 'DM Mono', monospace;
          font-size: 10px; color: #71717a; letter-spacing: 0.05em;
        }

        /* RIGHT */
        .aright {
          flex: 0 0 42%;
          display: flex; align-items: center; justify-content: center;
          padding: 3.5rem 3rem;
          background: #fafafa;
          overflow-y: auto;
        }

        .abox { width: 100%; max-width: 355px; }

        .a-eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 10.5px; text-transform: uppercase;
          letter-spacing: 0.18em; color: #71717a; margin-bottom: 1rem;
        }

        .a-title {
          font-family: 'Lora', serif;
          font-size: 1.9rem; font-weight: 400;
          color: #18181b; line-height: 1.1;
          letter-spacing: -0.025em; margin-bottom: 6px;
        }

        .a-sub { font-size: 13px; color: #71717a; font-weight: 300; margin-bottom: 2rem; }

        .oauth-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 1.4rem; }

        .oauth-btn {
          display: flex; align-items: center; justify-content: center; gap: 7px;
          padding: 9px 12px;
          background: #fff; border: 1px solid #e4e4e4; border-radius: 6px;
          font-size: 12.5px; font-family: 'DM Sans', sans-serif;
          font-weight: 500; color: #18181b;
          cursor: pointer; transition: border-color 0.15s, background 0.15s;
        }
        .oauth-btn:hover { border-color: #18181b; background: #f4f4f5; }
        .oauth-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        .divider { display: flex; align-items: center; gap: 10px; margin: 0 0 1.4rem; }
        .div-line { flex: 1; height: 1px; background: #e4e4e4; }
        .div-txt {
          font-family: 'DM Mono', monospace;
          font-size: 10px; letter-spacing: 0.12em; color: #a1a1aa;
          text-transform: uppercase; white-space: nowrap;
        }

        .field { margin-bottom: 13px; }
        .f-label { display: block; font-size: 11.5px; font-weight: 500; color: #3f3f46; margin-bottom: 6px; }

        .f-wrap { position: relative; }

        .f-icon {
          position: absolute; left: 11px; top: 50%; transform: translateY(-50%);
          color: #a1a1aa; pointer-events: none; width: 14px; height: 14px;
        }

        .f-input {
          width: 100%;
          padding: 10px 12px 10px 34px;
          background: #fff; border: 1px solid #e4e4e4; border-radius: 6px;
          font-size: 13px; font-family: 'DM Sans', sans-serif; color: #18181b;
          outline: none; transition: border-color 0.15s;
        }
        .f-input::placeholder { color: #a1a1aa; }
        .f-input:focus { border-color: #18181b; }
        .f-input:disabled { opacity: 0.5; cursor: not-allowed; }

        .f-eye {
          position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
          background: none; border: none; cursor: pointer; color: #a1a1aa;
          display: flex; padding: 2px; transition: color 0.15s;
        }
        .f-eye:hover { color: #52525b; }

        .f-err { font-size: 11px; color: #dc2626; margin-top: 4px; }

        .forgot {
          display: block; text-align: right; font-size: 11.5px;
          color: #16a34a; background: none; border: none; cursor: pointer;
          margin-top: 3px; padding: 0; font-family: 'DM Sans', sans-serif;
          transition: color 0.15s;
        }
        .forgot:hover { color: #15803d; }

        .submit-btn {
          width: 100%; display: flex; align-items: center; justify-content: center; gap: 7px;
          padding: 11px 16px; margin-top: 1.1rem;
          background: #18181b; color: #fff;
          border: 1px solid #18181b; border-radius: 6px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px; font-weight: 500;
          cursor: pointer; transition: background 0.15s, border-color 0.15s;
        }
        .submit-btn:hover:not(:disabled) { background: #16a34a; border-color: #16a34a; }
        .submit-btn:disabled { opacity: 0.55; cursor: not-allowed; }

        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }

        .toggle-wrap { text-align: center; margin-top: 1.4rem; font-size: 12.5px; color: #71717a; }
        .toggle-btn {
          background: none; border: none; color: #18181b; font-weight: 500;
          cursor: pointer; font-size: 12.5px; font-family: 'DM Sans', sans-serif;
          text-decoration: underline; text-underline-offset: 2px; margin-left: 4px;
        }
        .toggle-btn:hover { color: #16a34a; }

        .alert { padding: 10px 13px; border-radius: 6px; font-size: 12px; margin-bottom: 1rem; line-height: 1.5; }
        .alert-err { background: #fef2f2; border: 1px solid #fecaca; color: #dc2626; }
        .alert-ok { background: #f0fdf4; border: 1px solid #bbf7d0; color: #15803d; }

        .terms { text-align: center; font-size: 11px; color: #a1a1aa; margin-top: 1.5rem; line-height: 1.6; }
        .terms a { color: #71717a; text-decoration: underline; text-underline-offset: 2px; }

        @media (max-width: 768px) {
          .ar { flex-direction: column; }
          .al { flex: 0 0 auto; padding: 2rem 1.5rem 2.5rem; border-right: none; border-bottom: 1px solid #e4e4e4; }
          .aright { flex: 0 0 auto; padding: 2rem 1.5rem; background: #fff; }
          .al-stats { max-width: 100%; }
          .abox { max-width: 100%; }
          .al-headline { font-size: 2rem; }
        }
      `}</style>

      <div className="ar">
        {/* LEFT */}
        <div className="al">
          <div className="grid-bg" />

          <div className="al-brand">
            <div className="al-brand-mark">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1L13 4.5V9.5L7 13L1 9.5V4.5L7 1Z" stroke="#18181b" strokeWidth="1.2" fill="none"/>
                <circle cx="7" cy="7" r="1.8" fill="#18181b"/>
              </svg>
            </div>
            <span className="al-brand-name">oForge</span>
          </div>

          <div className="al-hero">
            {/* <div className="al-label">01 — The platform</div> */}
            <h1 className="al-headline">
              Find the right <em>teammates</em>.<br />
              Build the projects<br />that matter.
            </h1>
            <p className="al-sub">
              A collaboration workspace for engineering students who want to ship non-trivial software together. Skill-matched feeds, proposal-gated teams, a learning hub. Free forever.
            </p>

            <div className="al-stats">
              {[{ n: "42", l: "Colleges" }, { n: "318", l: "Projects" }, { n: "2.4k", l: "Engineers" }].map((s) => (
                <div className="al-stat" key={s.l}>
                  <div className="al-stat-n">{s.n}</div>
                  <div className="al-stat-l">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="al-testimonial">
            <div className="al-tq">"{t.quote}"</div>
            <div className="al-ta">{t.author} &mdash; {t.meta}</div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="aright">
          <div className="abox">
            <div className="a-eyebrow">{isLogin ? "Sign in" : "Get started"}</div>
            <h2 className="a-title">{isLogin ? "Welcome back." : "Join oForge."}</h2>
            <p className="a-sub">{isLogin ? "Pick up where you left off." : "Free forever. No credit card needed."}</p>

            <div className="oauth-row">
              <button className="oauth-btn" disabled={isLoading} onClick={() => {}}>
                <svg width="14" height="14" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
              <button className="oauth-btn" disabled={isLoading} onClick={() => {}}>
                <FaGithub size={14} />
                GitHub
              </button>
            </div>

            <div className="divider">
              <div className="div-line" />
              <span className="div-txt">or with email</span>
              <div className="div-line" />
            </div>

            {error && <div className="alert alert-err">{error}</div>}
            {success && <div className="alert alert-ok">{success}</div>}

            <form onSubmit={handleSubmit(onSubmit)}>
              {/* {!isLogin && (
                <div className="field">
                  <label className="f-label">Full name</label>
                  <div className="f-wrap">
                    <User className="f-icon" />
                    <input type="text" placeholder="Aarav Mehta" disabled={isLoading} {...register("name")} className="f-input" />
                  </div>
                  {errors.name && <p className="f-err">{errors.name.message}</p>}
                </div>
              )} */}

              <div className="field">
                <label className="f-label">Email address</label>
                <div className="f-wrap">
                  <Mail className="f-icon" />
                  <input type="email" placeholder="you@college.edu" disabled={isLoading} {...register("email")} className="f-input" />
                </div>
                {errors.email && <p className="f-err">{errors.email.message}</p>}
              </div>

              <div className="field">
                <label className="f-label">Password</label>
                <div className="f-wrap">
                  <Lock className="f-icon" />
                  <input type={showPassword ? "text" : "password"} placeholder="••••••••" disabled={isLoading} {...register("password")} className="f-input" style={{ paddingRight: 36 }} />
                  <button type="button" className="f-eye" onClick={() => setShowPassword(!showPassword)} disabled={isLoading}>
                    {showPassword ? <EyeOff size={13} /> : <Eye size={13} />}
                  </button>
                </div>
                {errors.password && <p className="f-err">{errors.password.message}</p>}
              </div>

              {!isLogin && (
                <div className="field">
                  <label className="f-label">Confirm password</label>
                  <div className="f-wrap">
                    <Lock className="f-icon" />
                    <input type="password" placeholder="••••••••" disabled={isLoading} {...register("confirmPassword")} className="f-input" />
                  </div>
                  {errors.confirmPassword && <p className="f-err">{errors.confirmPassword.message}</p>}
                </div>
              )}

              {isLogin && (
                <button type="button" className="forgot" disabled={isLoading}>Forgot password?</button>
              )}

              <button type="submit" className="submit-btn" disabled={isLoading}>
                {isLoading
                  ? <><Loader2 size={14} className="spin" />{isLogin ? "Signing in..." : "Creating account..."}</>
                  : <>{isLogin ? "Sign in" : "Create account"} <ArrowRight size={14} /></>
                }
              </button>
            </form>

            <div className="toggle-wrap">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button className="toggle-btn" onClick={switchMode} disabled={isLoading}>
                {isLogin ? "Sign up" : "Sign in"}
              </button>
            </div>

            <p className="terms">
              By continuing you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}