import { Badge } from "./ui/badge";
import { Code, Database, Layout, Smartphone, Palette, Zap } from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      icon: <Code className="size-6" />,
      title: "Frontend Development",
      skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "HTML5/CSS3"],
    },
    {
      icon: <Layout className="size-6" />,
      title: "UI/UX Design",
      skills: ["Figma", "Adobe XD", "Responsive Design", "Accessibility", "Design Systems"],
    },
    {
      icon: <Smartphone className="size-6" />,
      title: "Mobile Development",
      skills: ["React Native", "iOS", "Android", "Progressive Web Apps"],
    },
    {
      icon: <Palette className="size-6" />,
      title: "Design Tools",
      skills: ["Photoshop", "Illustrator", "Prototyping", "Wireframing"],
    },
    {
      icon: <Zap className="size-6" />,
      title: "Other Skills",
      skills: ["Analytical problem-solving", "Strong written & verbal communication", "Self-directed learning"],
    },
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-accent/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-2 mb-12">
          <p className="text-sm text-muted-foreground uppercase tracking-wider">My Expertise</p>
          <h2 className="text-4xl">Skills & Technologies</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-background p-6 rounded-xl space-y-4 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent rounded-lg">
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge key={skillIndex} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
