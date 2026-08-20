"use client";
import { FormEvent, useState } from "react";

export default function ContactForm(){
  const [state,setState]=useState<"idle"|"sending"|"sent"|"error">("idle");
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); setState("sending");
    const form=e.currentTarget; const data=Object.fromEntries(new FormData(form));
    try{
      const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
      if(response.ok){form.reset();setState("sent")}else setState("error");
    }catch{setState("error")}
  }
  return <form className="quote-form" onSubmit={submit}>
    <div className="two"><label>Your name<input name="name" required autoComplete="name" /></label><label>Email address<input name="email" type="email" required autoComplete="email" /></label></div>
    <label>Business name <span>(optional)</span><input name="business" autoComplete="organization" /></label>
    <label>What can I help with?<select name="projectType" required defaultValue=""><option value="" disabled>Select a project type</option><option>Starter website</option><option>Business website</option><option>Website makeover</option><option>Custom web app</option><option>Logo or brand identity</option><option>Hosting</option></select></label>
    <label>Estimated budget<select name="budget" required defaultValue=""><option value="" disabled>Select a range</option><option>Under $600</option><option>$600–$1,200</option><option>$1,200–$3,000</option><option>$3,000–$7,000</option><option>$7,000+</option><option>Not sure yet</option></select></label>
    <label>Tell me a little about the project<textarea name="description" rows={5} required placeholder="What does your business do, and what would you like the website to accomplish?" /></label>
    <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <button className="quote-submit" disabled={state==="sending"}>{state==="sending"?"Sending…":"Send project details ↗"}</button>
    <p className="form-status" role="status">{state==="sent"&&"Thanks—your project details are in. I’ll follow up soon."}{state==="error"&&"Something went wrong. Please try again in a moment."}</p>
  </form>
}
