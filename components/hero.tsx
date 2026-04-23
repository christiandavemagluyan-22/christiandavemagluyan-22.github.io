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
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-primary">Welcome to my portfolio</p>
              <h1 className="text-5xl sm:text-6xl font-bold text-foreground text-pretty">
                Christian Dave P. Magluyan
              </h1>
            </div>

            <p className="text-lg text-foreground/70 leading-relaxed text-pretty">
              Full-stack developer and tech innovator passionate about building beautiful, 
              scalable web applications. I specialize in creating seamless user experiences 
              and robust backend solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                onClick={scrollToContact}
                className="gap-2"
              >
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
              >
                View My Work
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
              <div>
                <p className="text-2xl font-bold text-primary">50+</p>
                <p className="text-sm text-foreground/60">Projects Completed</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">3+</p>
                <p className="text-sm text-foreground/60">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">20+</p>
                <p className="text-sm text-foreground/60">Happy Clients</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <Image
                src="/avatar.jpg"
                alt="Christian Dave P. Magluyan"
                fill
                className="object-cover rounded-2xl shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
