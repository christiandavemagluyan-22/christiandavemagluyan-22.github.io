'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-10">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block">
                <p className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
                  Welcome to my portfolio
                </p>
              </div>
              <h1 className="text-6xl sm:text-7xl font-bold text-foreground text-pretty leading-tight">
                Christian Dave P. Magluyan
              </h1>
              <p className="text-xl text-primary font-medium">Full-Stack Developer</p>
            </div>

            <p className="text-lg text-foreground/75 leading-relaxed text-pretty max-w-lg">
              I build beautiful, scalable web applications with modern technologies. 
              Passionate about creating seamless user experiences and robust backend solutions 
              that solve real-world problems.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                onClick={scrollToContact}
                className="gap-2 bg-primary hover:bg-primary/90 shadow-lg"
              >
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2"
              >
                View My Work
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-12 border-t border-border/50">
              <div className="space-y-2">
                <p className="text-3xl font-bold text-primary">50+</p>
                <p className="text-sm text-foreground/60">Projects Completed</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-primary">3+</p>
                <p className="text-sm text-foreground/60">Years Experience</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-primary">20+</p>
                <p className="text-sm text-foreground/60">Happy Clients</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-72 h-80 md:w-96 md:h-[480px] group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500 -z-10" />
              <Image
                src="/avatar.jpg"
                alt="Christian Dave P. Magluyan"
                fill
                className="object-cover rounded-3xl shadow-2xl border border-border/50"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
