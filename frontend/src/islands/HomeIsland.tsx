import { Shell, type ShellProps } from "@/components/layout/Shell";
import Home from "@/views/Home";

export default function HomeIsland(props: ShellProps) {
  return (
    <Shell {...props}>
      <Home />
    </Shell>
  );
}
