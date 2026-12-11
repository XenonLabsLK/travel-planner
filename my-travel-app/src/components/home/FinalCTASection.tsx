import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FinalCTASection() {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <Container>
        <SectionHeading
          description="Share what you would like to see and do, and start shaping a private trip."
          eyebrow="Your Sri Lanka journey"
          id="contact-heading"
          title="Let’s start planning"
        />
      </Container>
    </section>
  );
}
