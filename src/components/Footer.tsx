import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line bg-base px-gutter py-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
        <span>{site.name}</span>
        <span aria-hidden="true">|</span>
        <span>© 2025</span>
        <span aria-hidden="true">|</span>
        <a
          href={site.instagram}
          target="_blank"
          rel="noreferrer"
          className="transition-colors duration-300 hover:text-accent"
        >
          Instagram
        </a>
      </div>
    </footer>
  );
}
