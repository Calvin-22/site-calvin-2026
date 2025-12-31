import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-8">
      <section className="max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight">
          Calvin — Développeur Freelance
        </h1>

        <p className="mt-4 text-lg text-muted-foreground">
          Je conçois des applications web modernes, rapides et sur mesure pour les besoins métier.
        </p>

        <div className="mt-6">
          <Button variant="default" size="lg">
            Me contacter
          </Button>
        </div>
      </section>
    </main>
  );
}