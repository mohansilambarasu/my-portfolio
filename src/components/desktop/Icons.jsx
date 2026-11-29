import { Briefcase, FileText, GraduationCap, Headphones, Laptop, Layers, Mail, Rocket, UserRound } from "lucide-react";

export const apps = {
  experience: { label: "Experience", Icon: Briefcase, kind: "folder", c1: "#62B8FF", c2: "#2F7BE8" },
  projects: { label: "Projects", Icon: Rocket, kind: "folder", c1: "#B592FF", c2: "#7A4FE0" },
  education: { label: "Education", Icon: GraduationCap, kind: "folder", c1: "#63D58E", c2: "#22A35A" },
  about: { label: "About Me", Icon: UserRound, kind: "tile", c1: "#FFC85E", c2: "#F08A1C" },
  skills: { label: "Skills", Icon: Layers, kind: "folder", c1: "#52DCCD", c2: "#1FA699" },
  resume: { label: "Resume", Icon: FileText, kind: "tile", c1: "#FF8484", c2: "#E0433F" },
  contact: { label: "Contact", Icon: Mail, kind: "tile", c1: "#74BEFF", c2: "#2B7FE0" },
  headphones: { label: "Music", Icon: Headphones, kind: "tile", c1: "#A99BFF", c2: "#5B4BDB" },
  laptop: { label: "Laptop", Icon: Laptop, kind: "tile", c1: "#7B8494", c2: "#3B4252" },
};

export function AppIcon({ id, size = 64 }) {
  const a = apps[id];
  const G = a.Icon;
  return (
    <span className={`ico ${a.kind}`} style={{ "--s": `${size}px`, "--c1": a.c1, "--c2": a.c2 }} aria-hidden="true">
      <G className="glyph" strokeWidth={2.2} />
    </span>
  );
}
