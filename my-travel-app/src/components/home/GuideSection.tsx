import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GuideSection() {
  return (
    <section id="about" aria-labelledby="guide-heading">
      <Container>
        <SectionHeading
          description="Discover Sri Lanka with a local guide and a journey shaped around you."
          eyebrow="Meet your local guide"
          id="guide-heading"
          title="Born and raised in the Cultural Triangle"
        />
      </Container>
    </section>
  );
}
