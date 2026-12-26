import React from "react";

export function WorkExperience({ jobs }) {
  return (
    <section className="experience" aria-label="Work experience">
      <h2>Experience</h2>
      {jobs.map(({ company, location, roles }) => (
        <article key={company}>
          <div className="employer">
            <h3>{company}</h3>
            <span>{location}</span>
          </div>
          {roles.map(({ position, duration, highlights }) => (
            <div className="position" key={duration} role="group" aria-label={position}>
              <p className="role">
                <strong>{position}</strong>
                <span>{duration}</span>
              </p>
              <ul>
                {highlights.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </article>
      ))}
    </section>
  );
}
