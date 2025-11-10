import React from "react";
import ProjectCard from "../components/ProjectCard";

export default function Projects(){
  const projects = [
    { title: "Portfolio Website", desc: "This project (fullstack portfolio).", link: "" },
    { title: "Task Manager", desc: "Simple MERN task manager.", link: "" }
  ];
  return (
    <section>
      <h1>Projects</h1>
      {projects.map((p, i)=> <ProjectCard key={i} {...p} />)}
    </section>
  );
}
