import profileImage from "../../imports/image-1.png";

export function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground uppercase tracking-wider">About Me</p>
              <h2 className="text-4xl">Passionate About Learning</h2>
            </div>
            
            <div className="space-y-4 text-muted-foreground">
              <p>
                I'm a Computer Science Engineering student at Nxt Wave Institute of Advance Technology, 
                passionate about building innovative solutions through code. My journey in tech is driven 
                by curiosity and a desire to create meaningful digital experiences.
              </p>
              <p>
                Currently pursuing my B.Tech degree, I'm focused on mastering full-stack development 
                and modern web technologies. I enjoy taking on challenging projects that push my limits 
                and help me grow as a developer.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new frameworks, contributing to projects, 
                and staying up-to-date with the latest trends in software development. I believe in 
                continuous learning and the power of technology to solve real-world problems.
              </p>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <div className="relative w-72 h-72 rounded-full overflow-hidden shadow-2xl ring-4 ring-primary/30 hover:ring-primary/50 transition-all duration-300 hover:scale-105">
              <img
                src={profileImage}
                alt="Neela Sai Kumar"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
