import { Laptop, BrainCircuit, ShieldCheck, Network, Code2, BriefcaseBusiness } from "lucide-react";
import type { LearningPath } from "@/data/paths";

const ICONS = {
  laptop: Laptop,
  brain: BrainCircuit,
  shield: ShieldCheck,
  network: Network,
  code: Code2,
  briefcase: BriefcaseBusiness,
} as const;

/** Icono lucide de la ruta (evita duplicar el mapa en cada página). */
export function PathIcon({ name, className }: { name: LearningPath["icon"]; className?: string }) {
  const Icon = ICONS[name];
  return <Icon className={className} aria-hidden="true" />;
}
