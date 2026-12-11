import { Shell, type ShellProps } from "@/components/layout/Shell";
import type { Project } from "@/types/api";
import ProjectDetail, { type NextProject } from "@/views/ProjectDetail";

type Props = ShellProps & { slug: string; project?: Project; next?: NextProject };

export default function ProjectIsland({ slug, project, next, ...shell }: Props) {
  return (
    <Shell {...shell}>
      <ProjectDetail slug={slug} project={project} next={next} />
    </Shell>
  );
}
