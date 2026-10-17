import { Shell, type ShellProps } from "@/components/layout/Shell";
import type { BlogInitial } from "@/lib/server-data";
import Blog from "@/views/Blog";

type Props = ShellProps & { initial: BlogInitial };

export default function BlogIsland({ initial, ...shell }: Props) {
  return (
    <Shell {...shell}>
      <Blog initial={initial} />
    </Shell>
  );
}
