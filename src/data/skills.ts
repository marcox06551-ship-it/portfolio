export type SkillCategory = {
  title: string;
  icon: "code" | "wrench" | "scan" | "shield";
  description: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    icon: "code",
    description: "Languages I use to build and learn.",
    items: ["Python", "C", "C++", "HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "Developer Tools",
    icon: "wrench",
    description: "Tools for building, versioning and shipping.",
    items: [
      "Git",
      "GitHub",
      "Visual Studio Code",
      "Supabase",
      "Tailwind CSS",
      "shadcn/ui",
      "AI-assisted coding tools",
    ],
  },
  {
    title: "Annotation Tools",
    icon: "scan",
    description: "Platforms used in data annotation training.",
    items: ["CVAT", "Label Studio", "Audio Annotation"],
  },
  {
    title: "Data Quality",
    icon: "shield",
    description: "Practices developed through annotation training.",
    items: [
      "Dataset structuring",
      "Annotation guidelines",
      "Quality checks",
      "Validation practices",
    ],
  },
];
