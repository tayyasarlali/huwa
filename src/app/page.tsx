



import ContactForm from "../components/contactform";
import Navbar from "../components/navbar";
import Section from "../components/section";





export default function Page() {
  return (
    <main>
      <Navbar />

      <Section id=" learning AI skills with passion" title="AI DEVELOPER">
        <p>Hi, I am Tayyasar Lali, daughter of Ahmad Sher. I am currently learning AI skills with a goal to create user-friendly and efficient solutions that make processes faster and smarter. I am passionate about applying AI to real-world problems and continuously improving my expertise</p>
      </Section>
           
      <Section id="services" title="Our Services">
        <ul className="list-disc pl-5 space-y-2">
          <li>Web Design</li>
          <li>Development</li>
          <li>Consulting</li>
        </ul>
      </Section>

      <Section id="tayyasar lali" title="Contact Us">
        <ContactForm />
      </Section>
    </main>
  );
}
  