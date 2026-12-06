import React from "react";

export const siteData = {
  profile: {
    name: "Kelvin Li",
    photo: "/images/profile.jpg",
    description: (
      <>
        I am a 5th-Year M.S. student in EECS at UC Berkeley, where I previously
        studied EECS and Mathematics as an undergraduate. I am advised by{" "}
        <a href="https://people.eecs.berkeley.edu/~trevor/" target="_blank" rel="noopener noreferrer">Prof. Trevor Darrell</a>{" "}
        and work closely with{" "}
        <a href="https://roeiherz.github.io/" target="_blank" rel="noopener noreferrer">Roei Herzig</a>.
      </>
    ),
    researchStatement: (
      <>
        I study how agents form representations of their environments and reason
        over them to make decisions and act toward their goals. My research asks
        how we can design <em>learning objectives</em> that help agents discover
        useful <em>representations</em> for reasoning and action, and how those
        representations can, in turn, guide what agents learn next.
      </>
    ),
    researchAreas:
      "My work spans latent and visual reasoning, world models, agent memory, and robotics.",
  },
  socialLinks: [
    { label: "Email", href: "mailto:kelvin.li.jm@gmail.com" },
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=2sCyIbYAAAAJ&hl=en&oi=sra" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/kelvin-li-jm/" },
    { label: "X", href: "https://x.com/kelvinli01" },
  ],
  publications: [
    {
      id: "rally-2026",
      title: "RALLY: Structuring Robotic Harnesses Through Adversarial and Collaborative Play",
      venue: "Preprint 2026",
      authors: [
        { name: "Hanjun Yoo", equal: true },
        { name: "Kelvin Li", equal: true },
        { name: "Kian Hosseinkhani", equal: true },
        { name: "Kaito Suzuki" }, { name: "Youngwoon Lee" },
        { name: "Ke Li" }, { name: "Trevor Darrell" }, { name: "Roei Herzig" },
      ],
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2611.37676" },
        { label: "Project", href: "https://rally-robot.github.io/" },
      ],
      description:
        "RALLY structures robotic self-improvement through adversarial and collaborative play. An agent inspects a robot’s policy code and execution feedback to propose challenging environments and practice tasks that improve robustness and generalization.",
      image: "/images/rally-moving-target.jpg",
      video: "/images/rally-moving-target",
      imageAlt: "Before and after RALLY, a robot tries to place a can in a box that moves during the task.",
    },
    {
      id: "dc-bench-2026",
      title: "DC-Bench: Does Agent Memory Keep What Decisions Depend On?",
      venue: "Preprint 2026",
      authors: [
        { name: "Leon Oks", equal: true }, { name: "Kelvin Li", equal: true },
        { name: "Wei Lin" }, { name: "Dhruv Pendharkar" },
        { name: "Leonid Karlinsky" }, { name: "Trevor Darrell" }, { name: "Roei Herzig" },
      ],
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2612.01503" },
        { label: "Project", href: "https://dc-bench-memory.github.io/" },
      ],
      description:
        "Counterfactual histories test whether agent memory preserves information necessary for correct decisions, and whether agents respond appropriately when that information changes.",
      image: "/images/dc_bench.svg",
      imageAlt: "Two histories share the same current screen but require different next actions",
    },
    {
      id: "dwm-emnlp-2026",
      title: "Discriminative World Models for Web Agents",
      venue: "EMNLP 2026 (Findings)",
      conference: "emnlp",
      authors: [
        { name: "Kelvin Li", equal: true }, { name: "Dhruv Pendharkar", equal: true },
        { name: "Anish Pahilajani" }, { name: "Chuyi Shang" }, { name: "Leon Oks" },
        { name: "Leonid Karlinsky" }, { name: "Rogerio Feris" },
        { name: "Trevor Darrell" }, { name: "Roei Herzig" },
      ],
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2609.02885" },
        { label: "Project", href: "https://dhruvpendharkar.github.io/dwm/" },
      ],
      description:
        "World models learn representations that distinguish the consequences of competing actions, helping agents compare alternatives and make better decisions.",
      image: "/images/dwm_teaser.png",
    },
    {
      id: "livr-cvpr-2026",
      title: "Latent Implicit Visual Reasoning",
      venue: "CVPR 2026",
      conference: "cvpr",
      authors: [
        { name: "Kelvin Li", equal: true }, { name: "Chuyi Shang", equal: true },
        { name: "Leonid Karlinsky" }, { name: "Rogerio Feris" },
        { name: "Trevor Darrell" }, { name: "Roei Herzig" },
      ],
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2512.21218" },
        { label: "Project", href: "https://www.chuyishang.com/livr/" },
      ],
      description:
        "LIVR explores how multimodal models can learn to form and reason over abstract visual representations on their own, rather than relying on explicit human-designed intermediate visual reasoning steps.",
      image: "/images/livr_teaser.png",
    },
  ],
  teaching: [
    {
      id: "cs180-fall-2026", role: "Graduate Teaching Assistant",
      course: "CS 180: Computer Vision and Computational Photography",
      href: "https://cal-cs180.github.io/fa26/", institution: "UC Berkeley", term: "Fall 2026",
      instructors: [
        { name: "Alexei A. Efros", href: "https://people.eecs.berkeley.edu/~efros/" },
        { name: "Ren Ng", href: "https://www2.eecs.berkeley.edu/Faculty/Homepages/yirenng.html" },
      ],
    },
  ],
  academicService: [
    { role: "Reviewer", venues: [{ name: "ECCV", year: "2026" }, { name: "ICLR", year: "2027" }] },
  ],
};
