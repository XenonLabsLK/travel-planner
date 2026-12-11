import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TestimonialsSection() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading">
      <Container>
        <SectionHeading
          description="Read what travellers have shared about their time in Sri Lanka."
          eyebrow="Traveller stories"
          id="testimonials-heading"
          title="Good journeys stay with you"
        />
      </Container>
    </section>
  );
}
