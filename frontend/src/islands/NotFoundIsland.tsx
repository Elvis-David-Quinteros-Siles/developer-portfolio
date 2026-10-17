import { Shell, type ShellProps } from "@/components/layout/Shell";
import NotFound from "@/views/NotFound";

export default function NotFoundIsland(props: ShellProps) {
  return (
    <Shell {...props}>
      <NotFound pathname={props.pathname} />
    </Shell>
  );
}
