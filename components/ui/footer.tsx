export function Footer() {
  return (
    <footer className="section-shell pb-10 pt-0">
      <div className="flex flex-col gap-4 border-t border-border/70 pt-8 text-sm text-foreground/70 md:flex-row md:items-center md:justify-between">
        <p>(c) {new Date().getFullYear()} Komal Sen. All rights reserved.</p>
        <p>Designed for strategic leadership presence.</p>
      </div>
    </footer>
  );
}
