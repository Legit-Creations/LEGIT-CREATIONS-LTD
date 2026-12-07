import type { Metadata } from "next";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Projects | Legit Creations",
  description:
    "Explore the latest digital design projects by King Marvis and Legit Creations.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | Legit Creations",
    description:
      "Explore the latest digital design projects by King Marvis and Legit Creations.",
    url: "/projects",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main className="page-wrapper">
      <Header />

      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Alata&display=swap"
      />

      <style jsx>{`
        .page-wrapper {
          --project-bg: #141313;
          --project-text: #fcfcfc;
          --project-muted: #a3a3a3;

          width: 100%;
          max-width: 100%;
          min-height: 100vh;
          margin: 0 auto;
          overflow-x: clip;

          background-color: var(--project-bg);
          color: var(--project-text);
          font-family: var(--font-inter), "Inter", sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .photo-card-wrap {
          position: relative;
          width: 100%;
          overflow: hidden;
        }

        .photo-card-wrap img {
          display: block;
          width: 100%;
          height: auto;
          object-fit: cover;
          object-position: center;
        }

        .intro-section {
          width: 100%;
          padding: 24px;
        }

        .intro-paragraph {
          width: 100%;
          font-size: clamp(11px, 2.3vw, 20px);
          font-weight: 400;
          line-height: 1.42;
          letter-spacing: -0.01em;
          color: var(--project-text);
          overflow-wrap: break-word;
        }

        .featured-section {
          width: 100%;
          padding: 0 16px 32px;
          text-align: center;
        }

        .featured-heading {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          max-width: 100%;
          margin: 0 0 24px;

          color: var(--project-text);
          font-family: "Alata", sans-serif;
          font-size: clamp(34px, 6.2vw, 56px);
          font-weight: 400;
          line-height: 1.12;
          letter-spacing: -0.025em;
        }

        .line-newest {
          position: relative;
          display: inline-block;
          padding-right: 48px;
          white-space: nowrap;
        }

        .year-tag {
          position: relative;
          top: 0.25em;
          margin-left: 4px;

          color: var(--project-muted);
          font-family: var(--font-inter), "Inter", sans-serif;
          font-size: clamp(9px, 1.6vw, 14px);
          font-weight: 400;
          letter-spacing: 0;
          vertical-align: baseline;
        }

        .line-project {
          position: relative;
          display: inline-block;
          margin-top: 2px;
          padding-left: 36px;
          white-space: nowrap;
        }

        .modern-tag {
          position: relative;
          top: -0.15em;
          margin-right: 10px;

          color: var(--project-muted);
          font-family: var(--font-inter), "Inter", sans-serif;
          font-size: clamp(9px, 1.6vw, 14px);
          font-weight: 400;
          letter-spacing: 0;
          vertical-align: baseline;
        }

        .subcopy {
          width: 100%;
          max-width: 250px;
          margin: 0 auto;

          color: var(--project-text);
          font-family: var(--font-inter), "Inter", sans-serif;
          font-size: clamp(9px, 1.75vw, 14.5px);
          font-weight: 500;
          line-height: 1.5;
          letter-spacing: 0;
          overflow-wrap: break-word;
        }

        @media (min-width: 600px) {
          .intro-section {
            padding: 28px;
          }

          .featured-section {
            padding-bottom: 40px;
          }
        }

        @media (min-width: 1024px) {
          .intro-section {
            padding: 32px;
          }

          .featured-section {
            padding-bottom: 48px;
          }
        }

        @media (max-width: 360px) {
          .intro-section {
            padding: 20px;
          }

          .featured-section {
            padding-right: 10px;
            padding-left: 10px;
          }

          .featured-heading {
            font-size: clamp(30px, 8.5vw, 34px);
          }

          .line-newest {
            padding-right: 32px;
          }

          .line-project {
            padding-left: 24px;
          }

          .modern-tag {
            margin-right: 6px;
          }

          .subcopy {
            max-width: 240px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .page-wrapper {
            scroll-behavior: auto;
          }
        }
      `}</style>

      <div className="photo-card-wrap">
        <img
          src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/project-banner.jpeg"
          alt="Hand holding a stylus over a drawing tablet next to a laptop"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <section className="intro-section">
        <p className="intro-paragraph">
          The design projects followed by King Marvis are developed across
          several design plans with an intelligent and custom-made approach
          from a developer.
        </p>
      </section>

      <section className="featured-section">
        <h1 className="featured-heading">
          <span className="line-newest">
            Our Newest<span className="year-tag">(2024)</span>
          </span>

          <span className="line-project">
            <span className="modern-tag">Modern</span>Project
          </span>
        </h1>

        <p className="subcopy">
          Sustainability is part of culture, creativity, technology. And
          entrepreneurship by King Marvis and cuts across all planning
          decisions, production and testing of a digital creation made with
          intelligence.
        </p>
      </section>
    </main>
  );
}
