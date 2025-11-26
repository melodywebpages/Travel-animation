import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Travel Map Animation
        </h1>
        <p className="text-center mb-8 text-muted-foreground">
          Create animated travel videos with 3D globe visualization
        </p>
        <div className="flex justify-center">
          <Link
            href="/studio"
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Open Studio
          </Link>
        </div>
      </div>
    </main>
  );
}

