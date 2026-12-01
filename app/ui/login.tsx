 "use client";
import { useState } from "react";
import { signIn } from "../actions";
export default function Login() {
 const [error,setError]=useState("");
 async function submit(formData:FormData){ const result=await signIn(formData); if(result?.error) setError(result.error); }
 return <main className="loginWrap"><section className="loginCard"><div className="mark">DS</div><p className="eyebrow">PRIVATE AUCTION TEAM PORTAL</p><h1>DealerScope</h1><p className="muted">Sign in with your authorized staff account.</p><form action={submit}><label>Email<input name="email" type="email" required autoComplete="username"/></label><label>Password<input name="password" type="password" required autoComplete="current-password"/></label><button className="primary">Sign in</button>{error && <p className="error">{error}</p>}</form><p className="tiny">Access is restricted to invited team members.</p></section></main>;
}
