import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  body: string;
};

export function PageIntro({ eyebrow, title, body }: PageIntroProps) {
  return (
    <section className="bg-paper pb-8 pt-12 sm:pb-14 sm:pt-20">
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          body={body}
          className="max-w-[34rem] border-b border-espresso/12 pb-7 sm:pb-0 sm:border-b-0"
        />
      </Container>
    </section>
  );
}
