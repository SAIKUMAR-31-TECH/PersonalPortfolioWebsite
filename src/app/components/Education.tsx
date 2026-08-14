import { GraduationCap } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-20 px-6 bg-accent/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-2 mb-12">
          <p className="text-sm text-muted-foreground uppercase tracking-wider">Education</p>
          <h2 className="text-4xl">Academic Background</h2>
        </div>

        <div className="bg-background p-8 rounded-xl space-y-4 hover:shadow-lg transition-shadow">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-accent rounded-lg flex-shrink-0">
              <GraduationCap className="size-6" />
            </div>
            
            <div className="flex-1 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h3>Bachelor of Technology in Computer Science Engineering</h3>
                <span className="text-sm text-muted-foreground">2025 - 2028</span>
              </div>
              
              <p className="text-muted-foreground">Nxt Wave Institute of Advance Technology</p>
              
              <p className="text-muted-foreground">
                Currently pursuing B.Tech in Computer Science Engineering with a focus on software 
                development, data structures, algorithms, and modern web technologies. Actively engaged 
                in practical projects and continuous skill development.
              </p>
              
              <div className="pt-2">
                <h4 className="text-sm mb-2">Key Areas of Focus:</h4>
                <ul className="space-y-1">
                  <li className="text-sm text-muted-foreground flex items-start">
                    <span className="mr-2 mt-1.5 size-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                    Full Stack Web Development
                  </li>
                  <li className="text-sm text-muted-foreground flex items-start">
                    <span className="mr-2 mt-1.5 size-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                    Data Structures and Algorithms
                  </li>
                  <li className="text-sm text-muted-foreground flex items-start">
                    <span className="mr-2 mt-1.5 size-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                    Software Engineering Principles
                  </li>
                  <li className="text-sm text-muted-foreground flex items-start">
                    <span className="mr-2 mt-1.5 size-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                    Modern Programming Languages
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
