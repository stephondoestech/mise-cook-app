import { Link } from '@tanstack/react-router';

export default function HomePage() {
  return (
    <section className="hero">
      <p className="eyebrow">Structure before heat</p>
      <h1>Cook calmly with ingredient-first recipes.</h1>
      <p className="lede">
        Mise Cook keeps imports reviewed, ingredients explicit, and pantry-aware matching ready so
        you always know what you can cook right now.
      </p>
      <div className="actions">
        <Link to="/" className="button primary">
          Explore flows
        </Link>
        <Link to="/" className="button ghost">
          View import plan
        </Link>
      </div>
      <div className="pillars">
        <div className="card">
          <h2>Ingredient-first</h2>
          <p>Steps reference ingredients; they never define them. Prep lists stay visible.</p>
        </div>
        <div className="card">
          <h2>Assistive imports</h2>
          <p>Every import is reviewable and correctable, with schema.org hints when available.</p>
        </div>
        <div className="card">
          <h2>Calm cooking</h2>
          <p>Guided mode favors one-hand use, large tap targets, and grounded substitutions.</p>
        </div>
      </div>
    </section>
  );
}
