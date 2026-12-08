'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import useHideChrome from '../useHideChrome';

export default function SignInForm() {
  useHideChrome();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);

  // hide the marketing header / footer on this page
  useEffect(() => {
    document.body.classList.add('db-mode');
    return () => document.body.classList.remove('db-mode');
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !pw) return setErr('Enter your email and password.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setErr('Enter a valid email address.');
    setErr('');
    setBusy(true);
    // no real authentication yet: remember the email for the greeting, then go to the dashboard
    try { localStorage.setItem('wd_email', email.trim()); } catch {}
    router.push('/dashboard');
  };

  return (
    <div className="au">
      <div className="au-l">
        <Link href="/" className="au-back">← Back to home</Link>

        <form className="au-f" onSubmit={submit} noValidate>
          <span className="au-eye">Welcome back</span>
          <h2>Sign in</h2>
          <p>Pick up your projects where you left them.</p>

          <label className="au-lab">
            Email
            <input type="email" name="email" autoComplete="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>

          <label className="au-lab">
            Password
            <span className="au-pw">
              <input type={show ? 'text' : 'password'} name="password" autoComplete="current-password" placeholder="Your password" value={pw} onChange={(e) => setPw(e.target.value)} />
              <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button>
            </span>
          </label>

          {err && <div className="au-err" role="alert">{err}</div>}

          <button className="btn p au-go" type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}<span aria-hidden>↗</span></button>
        </form>
      </div>

      <div className="au-r" aria-hidden="true">
        <div className="au-bg" />
        <div className="au-win">
          <div className="au-bar"><i /><i /><i /><span>WhoseDev / privacy</span></div>
          <div className="au-body">
            <div className="au-ln">const client = createClient({'{'}</div>
            <div className="au-ln">{'  apiKey: '}<span className="fx-ph">&lt;API_KEY_1&gt;</span>,</div>
            <div className="au-ln">{'  owner: '}<span className="fx-ph">&lt;EMAIL_1&gt;</span></div>
            <div className="au-ln">{'});'}</div>
            <div className="au-ok">Privacy protected · masked locally</div>
          </div>
        </div>
        <p className="au-quote">AI that stays in your flow. The final decision stays with you.</p>
      </div>
    </div>
  );
}