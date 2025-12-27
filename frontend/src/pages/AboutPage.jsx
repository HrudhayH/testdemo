import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Users, Lightbulb, Heart, Award, TrendingUp } from 'lucide-react';

export const AboutPage = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To simplify recruitment processes and empower recruiters to find the perfect candidates faster and more efficiently.',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Lightbulb,
      title: 'Our Vision',
      description: 'To become the most trusted and user-friendly ATS platform that transforms how companies approach hiring.',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Simplicity, transparency, and innovation drive everything we do. We believe in making recruitment accessible to everyone.',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
  ];

  const stats = [
    { number: '500+', label: 'Active Users' },
    { number: '10K+', label: 'Candidates Managed' },
    { number: '50%', label: 'Faster Hiring' },
    { number: '98%', label: 'Client Satisfaction' },
  ];

  const principles = [
    {
      icon: Users,
      title: 'User-Centric Design',
      description: 'Every feature is built with recruiters in mind, ensuring an intuitive and delightful experience.',
    },
    {
      icon: Award,
      title: 'Quality First',
      description: 'We maintain the highest standards in our platform, ensuring reliability and performance.',
    },
    {
      icon: TrendingUp,
      title: 'Continuous Innovation',
      description: 'We constantly evolve our platform based on user feedback and industry best practices.',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-10" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <Badge>About Us</Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight">
                Simplifying
                <span className="block mt-2 text-gradient-primary">
                  Recruitment for Everyone
                </span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Recruitment ATS Lite was born from the vision to make hiring simple, 
                efficient, and accessible. We understand the challenges recruiters face, 
                and we've built a platform that addresses them head-on.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-elegant">
                <img
                  src="https://images.pexels.com/photos/3194519/pexels-photo-3194519.jpeg"
                  alt="Professional team meeting"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-gradient-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-sm sm:text-base text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Badge className="mb-4">What Drives Us</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
              Our Foundation
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built on principles that put recruiters and candidates first
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-border/50 hover:shadow-lg transition-smooth">
                  <CardContent className="p-8">
                    <div className={`w-14 h-14 rounded-xl ${value.bgColor} flex items-center justify-center mb-6`}>
                      <value.icon className={`w-7 h-7 ${value.color}`} />
                    </div>
                    <h3 className="text-xl font-display font-bold text-foreground mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <Badge className="mb-4">Our Story</Badge>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-6">
                Why We Built Recruitment ATS Lite
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="prose prose-lg max-w-none"
            >
              <Card className="border-border/50">
                <CardContent className="p-8 space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    In today's fast-paced business world, finding the right talent shouldn't be complicated. 
                    Yet many recruitment teams struggle with outdated systems, scattered data, and time-consuming processes.
                  </p>
                  <p>
                    We created Recruitment ATS Lite to change that. Our platform combines powerful features 
                    with an intuitive interface that anyone can use from day one. No lengthy training, 
                    no complex setup—just a clean, efficient way to manage your entire recruitment pipeline.
                  </p>
                  <p>
                    Whether you're a solo recruiter or part of a larger HR team, our goal is to give you 
                    more time to focus on what really matters: building meaningful connections with candidates 
                    and making the best hiring decisions for your organization.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Badge className="mb-4">Our Principles</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
              How We Build
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every feature and decision is guided by these core principles
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-border/50 hover:shadow-md transition-smooth">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <principle.icon className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-display font-bold text-foreground mb-2">
                          {principle.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};