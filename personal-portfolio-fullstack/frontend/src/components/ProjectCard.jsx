import React from "react";

export default function ProjectCard({title,desc,link}){
  return (
    <div style={{border:'1px solid #ddd', padding:12, borderRadius:8, marginBottom:12}}>
      <h3>{title}</h3>
      <p>{desc}</p>
      {link && <a href={link} target='_blank' rel='noreferrer'>View</a>}
    </div>
  );
}
