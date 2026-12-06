import React from "react";
import LinkList from "./LinkList";

export default function Header({ profile, socialLinks }) {
  return (
    <header className="profile-header">
      <div className="profile-summary">
        <img className="profile-photo" src={profile.photo} alt={profile.name} width="180" height="180" />
        <div className="profile-copy">
          <h1>{profile.name}</h1>
          <p className="profile-bio">{profile.description}</p>
          <nav className="profile-links" aria-label="Contact and profiles">
            <LinkList links={socialLinks} />
          </nav>
        </div>
      </div>
      <div className="research-statement">
        <p>{profile.researchStatement}</p>
        <p>{profile.researchAreas}</p>
      </div>
    </header>
  );
}
