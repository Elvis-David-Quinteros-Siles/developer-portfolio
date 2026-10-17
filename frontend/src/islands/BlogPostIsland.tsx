import { Shell, type ShellProps } from "@/components/layout/Shell";
import type { Post } from "@/types/api";
import BlogPost from "@/views/BlogPost";

type Props = ShellProps & { slug: string; post?: Post };

export default function BlogPostIsland({ slug, post, ...shell }: Props) {
  return (
    <Shell {...shell}>
      <BlogPost slug={slug} post={post} />
    </Shell>
  );
}
