import { Button } from "./ui/button";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";

export function Hero() {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "NEELA SAI KUMAR";
  const typingSpeed = 100; // milliseconds per character

  useEffect(() => {
    let currentIndex = 0;
    const intervalId = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(intervalId);
      }
    }, typingSpeed);

    return () => clearInterval(intervalId);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1770681381576-f1fdceb2ea01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBzY3JlZW4lMjBmaW5hbmNpYWwlMjBkYXRhJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc3MTU5OTUzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="max-w-4xl w-full text-center space-y-8 relative z-10">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl tracking-tight min-h-[4rem] md:min-h-[5rem]">
            {displayedText}
            <span className="animate-pulse">|</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-muted-foreground">
            B.Tech CSE Student / Aspiring Software Developer
          </h2>
        </div>
        
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          I craft beautiful, functional digital experiences with modern web technologies. 
          Specializing in React, TypeScript, and UI/UX design.
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Button size="lg" onClick={() => scrollToSection('projects')}>
            View My Work
            <ArrowRight className="ml-2 size-4" />
          </Button>
          <Button size="lg" variant="outline" onClick={() => scrollToSection('contact')}>
            Get In Touch
          </Button>
        </div>

        <div className="flex items-center justify-center gap-4 pt-8">
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 rounded-full hover:bg-accent transition-colors"
          >
            <Github className="size-5" />
          </a>
          <a 
            href="https://www.linkedin.com/in/neela-sai-kumar-733869371" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 rounded-full hover:bg-accent transition-colors"
          >
            <Linkedin className="size-5" />
          </a>
          <a 
            href="mailto:neelasaikumar2020@gmail.com"
            className="p-3 rounded-full hover:bg-accent transition-colors"
          >
            <Mail className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
