import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Upload,
  Users,
  Building2,
  Calendar,
  CheckCircle2,
  ArrowRight,
  FileText,
  TrendingUp,
  Clock,
  Target,
  Sparkles,
  Zap,
} from 'lucide-react';

export const HomePage = () => {
  const navigate = useNavigate();
  const [uploadedFile, setUploadedFile] = useState(null);

  const features = [
    {
      icon: Upload,
      title: 'Resume Upload',
      description: 'Easily upload and manage candidate resumes in PDF, DOC, or DOCX formats with drag-and-drop functionality.',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Users,
      title: 'Candidate Pipeline',
      description: 'Track candidates through every stage from application to hire with our visual pipeline management system.',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      icon: Building2,
      title: 'Client Tracking',
      description: 'Manage multiple client requirements and track candidate assignments for each project effortlessly.',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      icon: Calendar,
      title: 'Interview Scheduling',
      description: 'Schedule and manage interviews with an intuitive calendar interface and automated reminders.',
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
  ];

  const benefits = [
    {
      icon: Zap,
      title: 'Faster Hiring',
      description: 'Reduce time-to-hire by up to 50% with streamlined processes',
    },
    {
      icon: Target,
      title: 'Organized Workflow',
      description: 'Keep all candidate data and communications in one place',
    },
    {
      icon: Sparkles,
      title: 'Simple & Intuitive',
      description: 'Easy-to-use interface requires no training or onboarding',
    },
    {
      icon: Clock,
      title: 'Time-Saving',
      description: 'Automate repetitive tasks and focus on finding the right talent',
    },
    {
      icon: TrendingUp,
      title: 'Better Insights',
      description: 'Track metrics and make data-driven hiring decisions',
    },
    {
      icon: CheckCircle2,
      title: 'Easy Management',
      description: 'Simplify your entire recruitment process from start to finish',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Upload Resume',
      description: 'Add candidate profiles with resume upload functionality',
    },
    {
      number: '02',
      title: 'Track Status',
      description: 'Monitor candidates through each stage of your pipeline',
    },
    {
      number: '03',
      title: 'Assign Client',
      description: 'Match candidates with client requirements',
    },
    {
      number: '04',
      title: 'Schedule Interview',
      description: 'Book interviews with candidates seamlessly',
    },
    {
      number: '05',
      title: 'Close Faster',
      description: 'Make hiring decisions and close positions quickly',
    },
  ];

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      // Simulate upload
      setTimeout(() => {
        alert(`Resume "${file.name}" uploaded successfully!`);
        setUploadedFile(null);
      }, 1000);
    }
  };

  const scrollToUpload = () => {
    document.getElementById('resume-upload')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 gradient-hero opacity-10" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <Badge className="bg-primary/10 text-primary border-primary/20">
                Simplify Your Recruitment Process
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight">
                Hire Smarter with
                <span className="block mt-2">
                  <span className="text-gradient-primary">Recruitment ATS Lite</span>
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Streamline your hiring process with our intuitive Applicant Tracking System. 
                Manage candidates, track progress, and close positions faster than ever before.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="premium"
                  size="lg"
                  onClick={scrollToUpload}
                  className="group"
                >
                  Upload Resume
                  <Upload className="w-5 h-5 group-hover:scale-110 transition-smooth" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/interview-scheduling')}
                >
                  Book Consultation
                </Button>
              </div>
              
              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span className="text-sm text-muted-foreground">No Credit Card Required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span className="text-sm text-muted-foreground">Free to Start</span>
                </div>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-elegant">
                <img
                  src="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg"
                  alt="Team collaboration"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
              
              {/* Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-6 -left-6 glass-effect rounded-xl p-4 shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-success text-white">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">50% Faster</p>
                    <p className="text-xs text-muted-foreground">Hiring Process</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Badge className="mb-4">Core Features</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
              Everything You Need to Hire Better
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to simplify your recruitment workflow
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-smooth group cursor-pointer border-border/50">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth`}>
                      <feature.icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Badge className="mb-4">Why Choose Us</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
              Built for Modern Recruiters
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the benefits of a streamlined recruitment process
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-4 p-6 rounded-xl bg-card border border-border hover:shadow-md transition-smooth"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <benefit.icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12">
            <Badge className="mb-4">Simple Process</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started in minutes and transform your recruitment process
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl gradient-primary text-white flex items-center justify-center font-display font-bold text-xl shadow-md">
                    {step.number}
                  </div>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-display font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.description}</p>
                  {index < steps.length - 1 && (
                    <div className="mt-6 mb-2 ml-8 w-px h-8 bg-border" />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Upload Section */}
      <section id="resume-upload" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
                Upload Your First Resume
              </h2>
              <p className="text-lg text-muted-foreground">
                Start managing candidates right away
              </p>
            </motion.div>

            <Card className="border-2 border-dashed border-border hover:border-primary transition-smooth">
              <CardContent className="p-12">
                <label htmlFor="resume-file" className="cursor-pointer">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Upload className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-medium text-foreground mb-1">
                        {uploadedFile ? uploadedFile.name : 'Click to upload or drag and drop'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        PDF, DOC, or DOCX (Max 10MB)
                      </p>
                    </div>
                    <Button variant="outline" type="button">
                      <FileText className="w-4 h-4" />
                      Select File
                    </Button>
                  </div>
                  <input
                    id="resume-file"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                </label>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-95" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
              Ready to Transform Your Hiring Process?
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Join hundreds of recruiters who are already hiring smarter with Recruitment ATS Lite
            </p>
            <Button
              variant="hero"
              size="xl"
              onClick={scrollToUpload}
              className="group"
            >
              Start Hiring Smarter
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-smooth" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};