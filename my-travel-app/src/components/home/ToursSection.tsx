import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ToursSection() {
  return (
    <section id="tours" aria-labelledby="tours-heading">
      <Container>
        <SectionHeading
          description="Choose a day tour, local experience, or a longer island itinerary."
          eyebrow="Private journeys"
          id="tours-heading"
          title="Find a trip that fits your pace"
        />
      </Container>
    </section>
  );
}
