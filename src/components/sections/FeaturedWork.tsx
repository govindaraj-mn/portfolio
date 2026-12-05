import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/work/ProjectCard";
import { projects } from "@/content/projects";

export function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          id="work-title"
          index="02"
          eyebrow="Selected work"
          title={
            <>
              Systems built end to end,{" "}
              <em className="text-gold-gradient">measured honestly.</em>
            </>
          }
          intro="Five case studies across agentic applications, retrieval, enterprise workflow and production NLP. Each is a personal project with public code — the numbers come from the repositories, not from marketing."
        />
        <div className="mt-16 space-y-6">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex justify-center">
          <ButtonLink href="/work" variant="secondary">
            All work & additional projects
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
