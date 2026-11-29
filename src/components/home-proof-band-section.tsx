import { ProofBand } from "@/components/proof-band";
import { Reveal } from "@/components/reveal";

export function HomeProofBandSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-14 pb-0 sm:px-6">
      <Reveal>
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">Proof, not promises</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">See the work before you commit</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
            No invented numbers. No hidden scope. No lock-in.
          </p>
        </div>
      </Reveal>
      <ProofBand />
    </section>
  );
}
