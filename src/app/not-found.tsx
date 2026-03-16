import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <span className="absolute text-[20rem] font-heading font-bold text-primary/10 leading-none select-none pointer-events-none">
        404
      </span>
      <div className="relative z-10 space-y-6">
        <h1 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tighter">
          Page Not Found
        </h1>
        <p className="text-muted-foreground text-lg max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
