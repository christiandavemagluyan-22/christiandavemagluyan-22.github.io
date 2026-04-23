'use client';

import { Card } from '@/components/ui/card';
import { Code2, Zap, Users, Target } from 'lucide-react';

export default function About() {
  const services = [
    {
      icon: Code2,
      title: 'Web Development',
      description: 'Full-stack development with modern frameworks and best practices for performant applications.'
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimization-focused development ensuring fast load times and smooth user experiences.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working closely with teams and stakeholders to bring visions to life with clear communication.'
    },
    {
      icon: Target,
      title: 'Problem Solving',
      description: 'Creative solutions to complex technical challenges with scalable architecture in mind.'
    }
  ];

  const skills = [
    'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js',
    'PostgreSQL', 'MongoDB', 'Tailwind CSS', 'GraphQL', 'REST APIs'
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">About Me</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto text-pretty">
            I&apos;m a passionate developer dedicated to creating exceptional digital experiences
            with modern technology and clean code.
          </p>
        </div>

        {/* Main About Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-4 text-foreground/80 leading-relaxed">
            <p>
              With over 3 years of professional experience, I&apos;ve had the opportunity to work on diverse
              projects ranging from startup MVPs to enterprise-scale applications. My journey in tech has
              taught me the importance of clean code, user-centric design, and continuous learning.
            </p>
            <p>
              I specialize in building full-stack applications using JavaScript/TypeScript across the
              entire stack. My expertise spans frontend frameworks like React and Next.js, backend
              development with Node.js, and database design with both SQL and NoSQL databases.
            </p>
            <p>
              Beyond coding, I&apos;m passionate about mentoring junior developers, writing technical
              blogs, and staying current with emerging technologies and industry best practices.
            </p>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Core Skills</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.title} className="p-6 hover:shadow-lg transition-shadow">
                <Icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-foreground/60">{service.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
