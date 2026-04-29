import React from 'react';
import Section from './components/Section';

const videoSrc =
  'https://peru-koala-693771.hostingersite.com/wp-content/uploads/2026/04/perfume_full.mp4';

function Button({ children }) {
  return <button className="luxury-btn">{children}</button>;
}

export default function App() {
  return (
    <main className="app">
      <div className="video-stage" aria-hidden="true">
        <video
          className="campaign-video"
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="ambient-glow" />
      </div>

      <div className="story-rail">
        <Section
          id="hero"
          heading="ROYAL"
          subheading="The shape of desire after dark."
          body="A fragrance campaign built around glass, light, shadow, and nocturnal intensity."
          className="hero"
          actions={
            <>
              <Button>Discover the scent</Button>
              <Button>Watch the campaign</Button>
            </>
          }
        />

        <Section
          id="presence"
          align="right"
          heading="A signature that enters before you speak"
          body="Royal opens with luminous tension and settles into a deep, magnetic trail. It is composed for evenings that feel cinematic and unforgettable."
        />

        <Section
          id="notes"
          heading="Built in layers"
          body="Bright energy rises first, then gives way to a richer heart and a warm, lingering base."
        >
          <div className="notes-grid">
            <article>
              <h3>Opening</h3>
              <p>bergamot, black plum, violet leaf</p>
            </article>
            <article>
              <h3>Heart</h3>
              <p>iris, smoked rose, saffron</p>
            </article>
            <article>
              <h3>Base</h3>
              <p>amber, cedarwood, vanilla noir</p>
            </article>
          </div>
        </Section>

        <Section
          id="atmosphere"
          align="right"
          heading="More than scent"
          body="Royal is an atmosphere suspended between velvet light and shadow. It transforms the act of wearing fragrance into a ritual of presence."
        />

        <Section
          id="object"
          heading="Designed like an icon"
          body="The bottle should feel architectural, reflective, and sculptural — sharp in silhouette, luminous in detail, and elevated like an object of desire."
        >
          <div className="artifact-frame">
            <div className="artifact-bottle" aria-hidden="true" />
            <p className="artifact-label">Limited campaign object study · Nº 01</p>
          </div>
        </Section>

        <Section
          id="final"
          align="right"
          heading="Enter the world of Royal"
          body="Explore the campaign, discover the composition, and experience a fragrance designed like a film."
          actions={
            <>
              <Button>Explore collection</Button>
              <Button>Shop now</Button>
            </>
          }
        />
      </div>
    </main>
  );
}
