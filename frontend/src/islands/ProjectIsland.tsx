import { Shell, type ShellProps } from "@/components/layout/Shell";
import type { Project } from "@/types/api";
import ProjectDetail from "@/views/ProjectDetail";

type Props = ShellProps & { slug: string; project?: Project };

export default function ProjectIsland({ slug, project, ...shell }: Props) {
  return (
    <Shell {...shell}>
      <ProjectDetail slug={slug} project={project} />
    </Shell>
  );
}
