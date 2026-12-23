// app/materials/[group]/page.tsx
import GridClient from "./GridClient";
import { getMaterialsByGroup, type MaterialItem } from "@/lib/materials";

export type { MaterialItem };

type Props = {
  params: { group: string };
};

export default function MaterialsGroupPage({ params }: Props) {
  const group = params.group as "acp" | "wpc" | "acoustic";
  const items = getMaterialsByGroup(group);

  const copy: Record<string, { title: string; desc: string }> = {
    acp: {
      title: "ACP Finishes",
      desc: "Explore curated ACP finishes for exterior/interior cladding and trims.",
    },
    wpc: {
      title: "WPC Finishes",
      desc: "Warm, durable WPC options suited for wall and ceiling treatments.",
    },
    acoustic: {
      title: "Acoustic Options",
      desc: "Reflectors, diffusers, absorbers, and doors—pick what fits your space.",
    },
  };

  const meta = copy[group] || { title: "Materials", desc: "" };

  return (
    <main className="max-w-6xl mx-auto px-6 py-8">
      <GridClient
        group={group}
        items={items}
        title={meta.title}
        description={meta.desc}
      />
    </main>
  );
}