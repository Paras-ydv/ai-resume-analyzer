import { resumes } from "constants/index";
import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";
import ResumeCard from "../components/ResumeCard";
import {useEffect, useState} from 'react'
import { useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "CVision" },
    { name: "description", content: "AI resume analyzer" },
  ];
}

export default function Home() {
    const {auth} = usePuterStore(); // coming from puter.ts from the usePuterStore part
    const navigate = useNavigate();  // Gives us a navigate function to programmatically move to another route.

    useEffect(() => {
      if(!auth.isAuthenticated) navigate('/auth?next=/');  // if user is authenticated then he will move to next page otherwise don't 
    }, [auth.isAuthenticated])
    
  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar/>
    <section className="main-section">
      <div className="page-heading py-16">
        <h1>Track Your Applications & Resume Ratings</h1>
        <h2>Review your submissions and check AI-powered feedback.</h2>
      </div>
      {resumes.length>0 && (
        <div className="resumes-section">
          {resumes.map((resume) => (
            <ResumeCard key={resume.id} resume={resume}/>
          ))}
        </div>
      )}
    </section>

  </main>
}
