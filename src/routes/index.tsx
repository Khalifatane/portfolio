import { createFileRoute } from "@tanstack/react-router";
import { FrameModeProvider } from "@/components/frame-mode";
import { FrameSwitch, Masthead, SectionNav } from "@/components/chrome";
import { GridNote, Parts, Principles, Reading, Tokens, TypeSpecimen, Use } from "@/components/sections";
import { Spreads } from "@/components/spreads";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <FrameModeProvider>
      <div className="min-h-screen bg-paper-2 text-ink">
        <div className="mx-auto min-h-screen max-w-6xl border-x border-ink bg-paper">
          <Masthead />
          <SectionNav />
          <main>
            <TypeSpecimen />
            <Reading />
            <Principles />
            <Tokens />
            <GridNote />
            <section id="frames" className="scroll-mt-28 border-t border-ink">
              <div className="px-4 py-10 md:px-8">
                <FrameSwitch />
              </div>
              <Spreads />
            </section>
            <Parts />
            <Use />
          </main>
          <footer className="border-t border-ink px-4 py-6 md:px-8">
            <p className="t-folio">Khalifatane · un système éditorial lu depuis la maquette</p>
            <p className="mt-2 max-w-xl font-serif text-sm text-muted">
              Enseigner avec Séquence. Argumenter avec Récit. Rendre compte avec Studio. Interroger avec Service.
            </p>
          </footer>
        </div>
      </div>
    </FrameModeProvider>
  );
}
