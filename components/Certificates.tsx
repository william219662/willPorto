"use client";

import { certificates } from "@/data/portfolio";
import { Marquee, ViewAll } from "./Marquee";

type Cert = (typeof certificates)[number];

function Card({ c, clone }: { c: Cert; clone?: boolean }) {
  const isPdf = /\.pdf(?:$|[?#])/i.test(c.url);
  const content = (
    <>
      <div className="cert-art">
        {c.image ? (
          <img src={c.image} alt={c.title} draggable={false} />
        ) : isPdf ? (
          <iframe
            src={`${c.url}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            title={c.title}
            tabIndex={-1}
            loading="lazy"
          />
        ) : (
          <div className="seal">
            <span>{c.badge}</span>
          </div>
        )}
      </div>
      <div className="cert-body">
        <span className="cert-y">{c.year}</span>
        <h3 className="cert-t">{c.title}</h3>
        <span className="cert-i">{c.issuer}</span>
        {c.url && <span className="cert-v">View certificate ↗</span>}
      </div>
    </>
  );

  return c.url ? (
    <a href={c.url} target="_blank" rel="noopener noreferrer" className="cert" tabIndex={clone ? -1 : undefined}>
      {content}
    </a>
  ) : (
    <article className="cert">{content}</article>
  );
}

export default function Certificates() {
  return (
    <div>
      <Marquee count={certificates.length} render={(i, clone) => <Card c={certificates[i]} clone={clone} />} />
      <ViewAll title="Semua sertifikat">
        <div className="certs">
          {certificates.map((c) => <Card key={c.title} c={c} />)}
        </div>
      </ViewAll>
    </div>
  );
}