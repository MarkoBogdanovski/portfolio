import { ArrowLeftIcon } from "@/components/monograph-icons";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border bg-card p-8 sm:p-12 max-w-lg w-full space-y-4">
        <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
          404 · Page Not Found
        </p>
        <h1 className="heading-3 text-foreground">
          This route does not exist
        </h1>
        <p className="body-6 text-muted-foreground">
          The page you requested may have moved or been archived during the
          redesign.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 button-md text-background transition-opacity duration-300 hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeftIcon className="size-4" />
            <span>Return home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
