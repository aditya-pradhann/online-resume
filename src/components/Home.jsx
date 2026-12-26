import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { Header } from "./Header";
import { WorkExperience } from "./WorkExperience";
import { Download } from "./Download";
import resume from "../data/resume.json";
import "../styles/style.scss";

export default function Home() {
  const { name, experience, email, linkedin, portfolio, skills, education, summary } = resume;
  return (
    <main className="resume">
      <Header name={name} position={experience[0].roles[0].position} />
      <div className="columns">
        <section className="contact" aria-label="Contact">
          <h2>Contact</h2>
          <nav aria-label="Contact and résumé">
            <Download resume={resume} />
            <a href={"mailto:" + email}>
              <FontAwesomeIcon icon={faEnvelope} /> Email me
            </a>
            <a href={linkedin} target="_blank" rel="noreferrer">
              <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
            </a>
            <a href={portfolio} target="_blank" rel="noreferrer">
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} /> Portfolio
            </a>
          </nav>
          <p className="print-contact">{email} | {portfolio} | {linkedin}</p>
        </section>
        <div className="career">
          <section className="summary" aria-label="Summary">
            <h2>Summary</h2>
            <p>{summary}</p>
          </section>
          <WorkExperience jobs={experience} />
        </div>
        <div className="background">
          <section className="skills" aria-label="Skills">
            <h2>Skills</h2>
            <dl>
              {Object.entries(skills).map(([group, items]) => (
                <div key={group}>
                  <dt>{group}</dt>
                  <dd>{items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="education" aria-label="Education">
            <h2>Education</h2>
            <p><strong>{education.degree}</strong></p>
            <p>{education.school}</p>
            <p>{education.duration}</p>
          </section>
        </div>
      </div>
    </main>
  );
}
