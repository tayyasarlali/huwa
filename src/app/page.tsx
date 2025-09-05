



import ContactForm from "../components/contactform";
import Navbar from "../components/navbar";
import Section from "../components/section";





export default function Page() {
  return (
    <main>
      <Navbar />

      <Section id="about" title="About Us">
        <p>i have done my work</p>
      </Section>

      <Section id="services" title="Our Services">
        <ul className="list-disc pl-5 space-y-2">
          <li>Web Design</li>
          <li>Development</li>
          <li>Consulting</li>
        </ul>
      </Section>

      <Section id="contact" title="Contact Us">
        <ContactForm />
      </Section>
    </main>
  );
}
