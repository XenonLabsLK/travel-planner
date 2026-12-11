import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUsSection() {
  return (
    <section aria-labelledby="why-us-heading">
      <Container>
        <SectionHeading
          description="Private routes, local stories, and flexible support throughout your journey."
          eyebrow="Travel, made personal"
          id="why-us-heading"
          title="Local knowledge, your own pace"
        />
      </Container>
    </section>
  );
}
