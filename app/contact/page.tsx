import Section from "@/components/Section";

export default function ContactPage() {
  return (
    <Section title="Contact">
      <div className="prose">
        <p>
          Best ways to reach me:
        </p>
        <ul>
          <li>Email: <a className="underline" href="shashanksrinivas45@gmail.com">shashanksrinivas45@gmail.com</a></li>
          <li>LinkedIn: <a className="underline" href="https://www.linkedin.com/in/shashank-katari/"></a>https://www.linkedin.com/in/shashank-katari/</li>
          <li>GitHub: <a className="underline" href="https://github.com/SriShashank-k">https://github.com/SriShashank-k</a></li>
          <li>Instagram: <a className="underline" href="https://instagram.com/shush.shank">@shush.shank</a></li>
        </ul>
        <p className="opacity-70 text-sm">
          No contact form (less spam). Email is fastest.
        </p>
      </div>
    </Section>
  );
}
