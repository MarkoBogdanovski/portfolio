import { ArrowUpRightIcon } from "@/components/monograph-icons";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  className,
}: Props) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-3 transition-colors duration-300 ease-monograph hover:bg-secondary/30",
        className
      )}
    >
      <div className="space-y-4">
        {(video || image) && (
          <Link
            href={href || "/#projects"}
            target={href ? "_blank" : undefined}
            className="block overflow-hidden rounded-md border border-border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {video ? (
              <video
                src={video}
                autoPlay
                loop
                muted
                playsInline
                aria-label={`${title} demo video`}
                className="h-48 w-full object-cover object-top transition-transform duration-500 ease-monograph group-hover:scale-[1.02]"
              />
            ) : image ? (
              <Image
                src={image}
                alt={title}
                width={640}
                height={360}
                className="h-48 w-full object-cover object-top transition-transform duration-500 ease-monograph group-hover:scale-[1.02]"
              />
            ) : null}
          </Link>
        )}

        <div className="space-y-2 px-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="title-1 text-foreground">{title}</h3>
              <time className="font-mono caption-4 text-muted-foreground">
                {dates}
              </time>
            </div>
            {href ? (
              <Link
                href={href}
                target="_blank"
                aria-label={`Open ${title}`}
                className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors duration-300 hover:bg-foreground hover:text-background active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ArrowUpRightIcon className="size-4" />
              </Link>
            ) : null}
          </div>

          <p className="body-6 text-muted-foreground">{description}</p>
        </div>
      </div>

      <div className="mt-5 space-y-3 px-1 pb-1">
        {tags.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="rounded-md font-mono caption-5 font-normal"
              >
                {tag}
              </Badge>
            ))}
          </div>
        ) : null}

        {links && links.length > 0 ? (
          <div className="flex flex-wrap gap-2 pt-1">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 button-xsm text-foreground transition-colors duration-300 hover:bg-foreground hover:text-background active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {item.icon}
                <span>{item.type}</span>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
