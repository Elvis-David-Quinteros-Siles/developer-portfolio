import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { PostCard } from "@/features/blog/PostCard";
import { useLatestPosts } from "@/hooks/usePortfolioData";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

/**
 * "Escritos": los últimos artículos del blog en la portada. El más reciente
 * va en grande; si no hay artículos publicados la sección no existe.
 */
export function Writing() {
  const { t, href } = useI18n();
  const m = t.blog;
  const { data: posts } = useLatestPosts();
  const [latest, ...rest] = posts;
  if (!latest) return null;

  return (
    <section id="writing" aria-label={m.home.title} className="relative scroll-mt-20">
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <SectionHeading
          eyebrow={m.home.eyebrow}
          title={m.home.title}
          description={m.home.description}
        />

        <Reveal>
          <PostCard post={latest} featured label={m.latest} />
        </Reveal>

        {rest.length > 0 && (
          <div className={cn("mt-6 grid gap-6", rest.length > 1 && "md:grid-cols-2")}>
            {rest.map((post, i) => (
              <Reveal key={post.id} delay={i * 0.08}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>
        )}

        <Reveal className="mt-10 flex justify-center sm:justify-end">
          <Button asChild variant="outline">
            <a href={href("/blog")}>
              {m.home.all}
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
