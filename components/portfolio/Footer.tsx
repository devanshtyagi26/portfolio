import { COPY, PROFILE } from "@/lib/data";

function Footer() {
  return (
    <footer className="border-t border-border px-4 sm:px-6 py-12 md:py-16">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
        <div className="font-mono">
          {COPY.footer.copyright} {new Date().getFullYear()} {PROFILE.firstName}{" "}
          {PROFILE.lastName}
        </div>
        <div className="font-mono">
          {PROFILE.location}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
