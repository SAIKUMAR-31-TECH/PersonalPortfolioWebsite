import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Mail, Linkedin } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-2 mb-12">
          <p className="text-sm text-muted-foreground uppercase tracking-wider">Get In Touch</p>
          <h2 className="text-4xl">Let's Connect</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto pt-2">
            I'm always interested in hearing about new opportunities and collaborations. 
            Whether you have a question or just want to say hi, feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-accent rounded-lg">
                    <Mail className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a href="mailto:neelasaikumar2020@gmail.com" className="hover:underline">
                      neelasaikumar2020@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-accent rounded-lg">
                    <Linkedin className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">LinkedIn</p>
                    <a 
                      href="https://www.linkedin.com/in/neela-sai-kumar-733869371" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      linkedin.com/in/neela-sai-kumar-733869371
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4">About Me</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start">
                  <span className="mr-2 mt-1.5 size-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                  B.Tech CSE student passionate about software development
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-1.5 size-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                  Strong foundation in web development and programming
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-1.5 size-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                  Eager to learn and take on new challenges
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-1.5 size-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                  Open to internships and collaborative projects
                </li>
              </ul>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name">Name</label>
              <Input
                id="name"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email">Email</label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message">Message</label>
              <Textarea
                id="message"
                placeholder="Tell me about your project..."
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
            </div>
            
            <Button type="submit" size="lg" className="w-full">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}