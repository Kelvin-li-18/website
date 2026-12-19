import React, { useEffect, useState } from "react";
import LinkList from "./LinkList";

function VideoTeaser({ video, image, imageAlt }) {
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlay(!motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  if (!play) {
    return <img className="research-image" src={image} alt={imageAlt} />;
  }

  return (
    <video
      className="research-image"
      aria-label={imageAlt}
      width="640"
      height="360"
      muted
      autoPlay
      playsInline
      loop
      disablePictureInPicture
      poster={image}
    >
      <source src={video + ".mp4"} type="video/mp4" />
      <source src={video + ".webm"} type="video/webm" />
    </video>
  );
}

export default function PublicationCard({ publication }) {
  const { id, title, venue, conference, authors, links, description, image, imageAlt, video } = publication;
  const titleId = id + "-title";

  return (
    <article className="research-entry" aria-labelledby={titleId}>
      <div className="research-teaser">
        {video ? (
          <VideoTeaser video={video} image={image} imageAlt={imageAlt} />
        ) : (
          <img className="research-image" src={image} alt={imageAlt || title} loading="lazy" decoding="async" />
        )}
      </div>
      <div className="research-copy">
        <h3 id={titleId}>{title}</h3>
        <p className="research-authors">
          {authors.map((author, index) => (
            <React.Fragment key={author.name}>
              {index > 0 && ", "}
              <span className="author">
                {author.name === "Kelvin Li" ? <strong>{author.name}</strong> : author.name}
                {author.equal && <sup>*</sup>}
              </span>
            </React.Fragment>
          ))}
        </p>
        <div className="research-meta">
          <p className="research-venue" data-conference={conference}>
            <span>{venue}</span>
            {authors.some((author) => author.equal) && (
              <span className="equal-credit">{!conference && " · "}* Equal contribution</span>
            )}
          </p>
          <LinkList links={links} />
        </div>
        <p className="research-description">{description}</p>
      </div>
    </article>
  );
}
