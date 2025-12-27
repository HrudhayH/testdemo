import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Upload,
  FileCheck,
  Shuffle,
  Users,
  ClipboardList,
  Filter,
  Building2,
  BarChart3,
  UserPlus,
  Calendar,
  Clock,
  Bell,
  CheckCircle2,
} from 'lucide-react';

export const FeaturesPage = () => {
  const resumeFeatures = [
    {
      icon: Upload,
      title: 'Easy Upload',
      description: 'Drag-and-drop or click to upload resumes in PDF, DOC, or DOCX formats',
    },
    {
      icon: FileCheck,
      title: 'Automatic Parsing',
      description: 'Automatically extract key information from resumes',
    },
    {
      icon: Shuffle,
      title: 'Bulk Upload',
      description: 'Upload multiple resumes at once to save time',
    },
  ];

  const pipelineStages = [
    { name: 'Applied', color: 'bg-blue-500', description: 'New applications received' },
    { name: 'Screening', color: 'bg-yellow-500', description: 'Under initial review' },
    { name: 'Interview Scheduled', color: 'bg-purple-500', description: 'Interview set up' },
    { name: 'Interview Completed', color: 'bg-orange-500', description: 'Interviews done' },
    { name: 'Selected', color: 'bg-success', description: 'Candidate accepted' },
    { name: 'Rejected', color: 'bg-destructive', description: 'Not moving forward' },
  ];

  const pipelineFeatures = [
    {
      icon: Users,
      title: 'Visual Pipeline',
      description: 'See all candidates at a glance with our intuitive Kanban-style board',
    },
    {
      icon: Shuffle,
      title: 'Drag & Drop',
      description: 'Move candidates between stages with simple drag-and-drop',
    },
    {
      icon: Filter,
      title: 'Smart Filters',
      description: 'Filter candidates by skills, experience, location, and more',
    },
    {
      icon: ClipboardList,
      title: 'Status Tracking',
      description: 'Keep detailed notes and track progress for each candidate',
    },
  ];

  const clientFeatures = [
    {
      icon: Building2,
      title: 'Client Management',
      description: 'Manage multiple client accounts and their specific requirements',
    },
    {
      icon: UserPlus,
      title: 'Candidate Assignment',
      description: 'Easily assign candidates to specific client positions',
    },
    {
      icon: BarChart3,
      title: 'Progress Tracking',
      description: 'Monitor how many candidates are assigned to each client',
    },
    {
      icon: ClipboardList,
      title: 'Requirement Details',
      description: 'Store detailed job requirements and client preferences',
    },
  ];

  const interviewFeatures = [
    {
      icon: Calendar,
      title: 'Calendar Interface',
      description: 'Intuitive calendar view for scheduling and managing interviews',
    },
    {
      icon: Clock,
      title: 'Time Slots',
      description: 'Set up available time slots and let candidates choose',
    },
    {
      icon: Bell,
      title: 'Notifications',
      description: 'Automatic reminders for upcoming interviews',
    },
    {
      icon: CheckCircle2,
      title: 'Guaranteed Scheduling',
      description: 'Ensure interviews are never missed with our scheduling system',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-10" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge className="mb-4">Platform Features</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight mb-6">
              Everything You Need in
              <span className="block mt-2 text-gradient-primary">
                One Powerful Platform
              </span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Discover how Recruitment ATS Lite simplifies every step of your hiring process
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Features Tabs */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="resume" className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto gap-2 bg-transparent">
              <TabsTrigger
                value="resume"
                className="data-[state=active]:bg-primary data-[state=active]:text-white py-3"
              >
                Resume Upload
              </TabsTrigger>
              <TabsTrigger
                value="pipeline"
                className="data-[state=active]:bg-primary data-[state=active]:text-white py-3"
              >
                Candidate Pipeline
              </TabsTrigger>
              <TabsTrigger
                value="client"
                className="data-[state=active]:bg-primary data-[state=active]:text-white py-3"
              >
                Client Tracking
              </TabsTrigger>
              <TabsTrigger
                value="interview"
                className="data-[state=active]:bg-primary data-[state=active]:text-white py-3"
              >
                Interview Scheduling
              </TabsTrigger>
            </TabsList>

            {/* Resume Upload Tab */}
            <TabsContent value="resume" className="mt-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Resume Upload</CardTitle>
                    <CardDescription>
                      Streamline the process of collecting and managing candidate resumes
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {resumeFeatures.map((feature, index) => (
                        <div key={index} className="flex flex-col items-center text-center p-6 rounded-lg bg-muted/50">
                          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                            <feature.icon className="w-6 h-6 text-primary" />
                          </div>
                          <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-6 rounded-lg bg-primary/5 border border-primary/20">
                      <h4 className="font-semibold text-foreground mb-2">Supported Formats</h4>
                      <p className="text-sm text-muted-foreground">
                        PDF, DOC, DOCX • Maximum file size: 10MB • Batch upload supported
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            {/* Pipeline Tab */}
            <TabsContent value="pipeline" className="mt-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Candidate Pipeline</CardTitle>
                    <CardDescription>
                      Visual tracking of candidates through your recruitment stages
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div>
                      <h4 className="font-semibold text-foreground mb-4">Pipeline Stages</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                        {pipelineStages.map((stage, index) => (
                          <div key={index} className="flex flex-col items-center p-4 rounded-lg bg-muted/50 border border-border">
                            <div className={`w-8 h-8 rounded-full ${stage.color} mb-2`} />
                            <p className="text-xs font-medium text-foreground text-center mb-1">{stage.name}</p>
                            <p className="text-xs text-muted-foreground text-center">{stage.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {pipelineFeatures.map((feature, index) => (
                        <div key={index} className="flex gap-4 p-6 rounded-lg bg-muted/50">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                              <feature.icon className="w-5 h-5 text-secondary" />
                            </div>
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            {/* Client Tracking Tab */}
            <TabsContent value="client" className="mt-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Client Tracking</CardTitle>
                    <CardDescription>
                      Manage multiple clients and their recruitment needs efficiently
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {clientFeatures.map((feature, index) => (
                        <div key={index} className="flex gap-4 p-6 rounded-lg bg-muted/50">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                              <feature.icon className="w-5 h-5 text-accent" />
                            </div>
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-6 rounded-lg bg-accent/5 border border-accent/20">
                      <h4 className="font-semibold text-foreground mb-2">Client Dashboard</h4>
                      <p className="text-sm text-muted-foreground">
                        View all your clients at a glance with detailed statistics showing the number of candidates 
                        assigned, positions filled, and active requirements for each client.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            {/* Interview Scheduling Tab */}
            <TabsContent value="interview" className="mt-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Interview Scheduling</CardTitle>
                    <CardDescription>
                      Never miss an interview with our intelligent scheduling system
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {interviewFeatures.map((feature, index) => (
                        <div key={index} className="flex gap-4 p-6 rounded-lg bg-muted/50">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                              <feature.icon className="w-5 h-5 text-success" />
                            </div>
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-6 rounded-lg bg-success/5 border border-success/20">
                      <h4 className="font-semibold text-foreground mb-2">Scheduling Made Simple</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Our calendar interface makes it easy to schedule interviews, avoid conflicts, 
                        and ensure everyone is notified. Set up recurring time slots or schedule one-time interviews.
                      </p>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                          <span>Automated email and SMS reminders</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                          <span>Calendar integration with Google Calendar and Outlook</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                          <span>Conflict detection and smart suggestions</span>
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};