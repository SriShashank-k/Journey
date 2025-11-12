import Section from "@/components/Section";

export default function WritingPage() {
  return (
    <Section title="Writing & Reflections">
      <div className="prose">
        <p>
          This is a living notebook—film reviews, quotes, notes from books, and essays on data, design, and learning.
          Keep it timeless: write about your approach, not just a job title.
        </p>
        <h3>Starter prompts</h3>
        <ul>
          <li>What I learned building a real estate price model from scratch</li>
          <li>How travel shaped my approach to data storytelling</li>
          <li>Designing posters taught me more about communication than any book</li>
        </ul>
      </div>
    </Section>
  );
}
