import React from "react";

export default function LinkList({ links }) {
  return (
    <ul className="link-list">
      {links.map(({ label, href }, index) => (
        <li key={label}>
          {index > 0 && <span aria-hidden="true">/</span>}
          <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
        </li>
      ))}
    </ul>
  );
}
