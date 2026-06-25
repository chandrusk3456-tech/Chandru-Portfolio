import React from "react";

export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Chandru R",
    "jobTitle": "MERN Stack Developer",
    "worksFor": {
      "@type": "Organization",
      "name": "Vee Healthtek"
    },
    "url": "https://pizza-palace-rose.vercel.app/",
    "sameAs": [
      "https://github.com/chandrusk3456-tech",
      "https://linkedin.com/in/chandru-ramachandran-589283204"
    ],
    "knowsAbout": [
      "MERN Stack",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Web Application Development",
      "JavaScript",
      "TypeScript",
      "REST APIs",
      "Generative AI"
    ],
    "image": "https://pizza-palace-rose.vercel.app/developer_avatar.jpg",
    "description": "Premium personal portfolio of Chandru R, a MERN Stack Developer with 4 years of experience currently at Vee Healthtek."
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
