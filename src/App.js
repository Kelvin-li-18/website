import React from "react";
import Container from "./components/Container";
import Header from "./components/Header";
import Section from "./components/Section";
import PublicationCard from "./components/PublicationCard";
import { siteData } from "./data/siteData";

export default function App() {
  const { profile, socialLinks, publications, teaching, academicService } = siteData;
  return (
    <main>
      <Container>
        <Header profile={profile} socialLinks={socialLinks} />
        <Section title="Selected Research">
          <div className="research-list">
            {publications.map((publication) => <PublicationCard key={publication.id} publication={publication} />)}
          </div>
        </Section>
        <Section title="Teaching & Academic Service">
          <div className="service-list">
            {teaching.map((position) => (
              <div key={position.id}>
                <p>
                  <strong>{position.role}</strong>,{" "}
                  <a href={position.href} target="_blank" rel="noopener noreferrer">{position.course}</a>
                </p>
                <p className="service-detail">
                  {position.institution} · {position.term}. Instructors:{" "}
                  {position.instructors.map((instructor, index) => (
                    <React.Fragment key={instructor.href}>
                      {index > 0 && " and "}
                      <a href={instructor.href} target="_blank" rel="noopener noreferrer">{instructor.name}</a>
                    </React.Fragment>
                  ))}
                  .
                </p>
              </div>
            ))}
            {academicService.map((service) => (
              <p key={service.role}>
                <strong>{service.role}</strong>,{" "}
                {service.venues.map((venue) => `${venue.name} ${venue.year}`).join(", ")}
              </p>
            ))}
          </div>
        </Section>
      </Container>
    </main>
  );
}
