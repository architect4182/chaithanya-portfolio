"use client";

export default function AboutSection() {
  return (
    <section className="about-split" id="about">
      <header>
        <h2>
          The person behind <span>the code</span>
        </h2>
        <p>Chaithanya Pedhagali, Technology Engineer at NTT DATA</p>
      </header>
      <div>
        <article>
          <strong>4+</strong>
          <h3>Years of delivery</h3>
          <p>End-to-end ownership, from data pipelines to web and mobile.</p>
        </article>
        <article>
          <strong>20%</strong>
          <h3>Faster SQL</h3>
          <p>Every decision ties back to real numbers.</p>
        </article>
        <article>
          <strong>30%</strong>
          <h3>Shorter load times</h3>
          <p>Solid architecture first, polish second.</p>
        </article>
      </div>
    </section>
  );
}
