import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function DestinationsSection() {
  return (
    <section id="destinations" aria-labelledby="destinations-heading">
      <Container>
        <SectionHeading
          description="From the Cultural Triangle to the hill country and the coast."
          eyebrow="Explore Sri Lanka"
          id="destinations-heading"
          title="Places worth slowing down for"
        />
      </Container>
    </section>
  );
}
