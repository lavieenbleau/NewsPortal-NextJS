export function Footer() {
  return (
    <footer className="border-t bg-muted/40 py-8 md:py-12 mt-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-xl font-bold tracking-tight">NewsPortal</span>
          <p className="text-sm text-muted-foreground text-center md:text-left max-w-xs">
            Delivering the latest news and top headlines from around the world.
          </p>
        </div>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary transition-colors">Contact</a>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} NewsPortal. All rights reserved.
      </div>
    </footer>
  );
}
