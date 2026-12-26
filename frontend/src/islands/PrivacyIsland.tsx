import { Shell, type ShellProps } from "@/components/layout/Shell";
import Privacy from "@/views/Privacy";

export default function PrivacyIsland(props: ShellProps) {
  return (
    <Shell {...props}>
      <Privacy />
    </Shell>
  );
}
