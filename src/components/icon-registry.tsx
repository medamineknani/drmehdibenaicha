import {
  Bone,
  BoneFracture,
  Layers,
  Microscope,
  Sparkles,
  Syringe,
} from "lucide-react";

/**
 * Registry mapping the icon keys stored in the content files to their
 * concrete Lucide component. Keeping the mapping explicit means the content
 * never imports a component, and a typo cannot break a page.
 */
export const ICON_KEYS = [
  "sparkles",
  "syringe",
  "microscope",
  "layers",
  "bone",
  "bone-fracture",
] as const;

export type IconKey = (typeof ICON_KEYS)[number];

type IconProps = {
  name: string;
  className?: string;
};

/**
 * Renders an icon from its registry key.
 *
 * The mapping is a plain switch rather than a dynamic lookup so that the
 * rendered element type is always stable across renders.
 */
export function Icon({ name, className }: IconProps) {
  switch (name) {
    case "syringe":
      return <Syringe className={className} aria-hidden="true" />;
    case "microscope":
      return <Microscope className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "bone":
      return <Bone className={className} aria-hidden="true" />;
    case "bone-fracture":
      return <BoneFracture className={className} aria-hidden="true" />;
    case "sparkles":
    default:
      return <Sparkles className={className} aria-hidden="true" />;
  }
}
