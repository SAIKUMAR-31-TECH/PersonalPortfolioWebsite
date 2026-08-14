import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ExternalLink, Github } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Projects() {
  const projects = [
    {
      title: "Restaurant Website",
      description: "A responsive restaurant website showcasing menu items, location, and booking functionality. Built with pure HTML and CSS to demonstrate strong fundamentals in web design and layout.",
      image: "https://images.unsplash.com/photo-1613274554329-70f997f5789f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBtb2Rlcm58ZW58MXx8fHwxNzcxNTg2MTc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["HTML", "CSS", "Responsive Design"],
      liveUrl: "https://foodiefinds.niat.tech/",
      githubUrl: null,
    },
    {
      title: "Phase Vision",
      description: "An interactive quantum computing visualization platform that demonstrates how quantum qubits work. Explore the fascinating world of quantum mechanics through intuitive visualizations and real-time simulations of quantum states and operations.",
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFudHVtJTIwY29tcHV0aW5nJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzE1OTUxMjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["Quantum Computing", "Visualization", "Physics"],
      liveUrl: "https://phase-vision-lab.base44.app",
      githubUrl: null,
    },
    {
      title: "Civic Fix Platform",
      description: "A civic engagement platform designed to help communities report and track local issues. Features issue reporting, status tracking, and community interaction. Built to address real-world civic challenges.",
      image: "https://images.unsplash.com/photo-1771340588946-cc1b1c362ee6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXZpYyUyMGNvbW11bml0eSUyMHBsYXRmb3JtfGVufDF8fHx8MTc3MTU5NTEyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["Web Development", "Community", "Platform"],
      liveUrl: "https://civic-fix-5d641427.base44.app/",
      githubUrl: null,
    },
    {
      title: "Employee Attendance Tracking System",
      description: "A full-stack attendance management system built with React.js that streamlines employee check-in/check-out workflows. Features real-time attendance logging, detailed reporting dashboards, employee management, and export capabilities — helping organizations monitor workforce presence accurately and efficiently.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbXBsb3llZSUyMGF0dGVuZGFuY2UlMjBvZmZpY2V8ZW58MXx8fHwxNzIxOTAwMDAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["React.js", "Attendance Management", "Dashboard", "Full Stack"],
      liveUrl: "https://ats-project01.onrender.com",
      githubUrl: "https://github.com/SAIKUMAR-31-TECH/ATS-PROJECT",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-2 mb-12">
          <p className="text-sm text-muted-foreground uppercase tracking-wider">Portfolio</p>
          <h2 className="text-4xl">Featured Projects</h2>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className={`grid md:grid-cols-2 gap-0 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className={`relative aspect-video md:aspect-square ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-8 flex flex-col justify-center space-y-4">
                  <div>
                    <h3 className="text-2xl mb-2">{project.title}</h3>
                    <p className="text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-3 pt-2">
                    <Button variant="default" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 size-4" />
                        Live Demo
                      </a>
                    </Button>
                    {project.githubUrl && (
                      <Button variant="outline" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 size-4" />
                          Code
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}