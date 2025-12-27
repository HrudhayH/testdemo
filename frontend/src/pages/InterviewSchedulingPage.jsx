import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar as CalendarIcon, Clock, CheckCircle2, User, Mail, Phone } from 'lucide-react';
import { toast } from 'sonner';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export const InterviewSchedulingPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: undefined,
    time: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '01:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM',
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDateSelect = (date) => {
    setFormData({
      ...formData,
      date: date,
    });
  };

  const handleTimeSelect = (time) => {
    setFormData({
      ...formData,
      time: time,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.date) {
      toast.error('Please select a date');
      return;
    }
    
    if (!formData.time) {
      toast.error('Please select a time slot');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      setTimeout(() => {
        toast.success('Consultation scheduled successfully!', {
          description: `Your meeting is confirmed for ${format(formData.date, 'PPP')} at ${formData.time}`,
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          date: undefined,
          time: '',
        });
        setIsSubmitting(false);
      }, 1000);
    } catch (error) {
      toast.error('Failed to schedule consultation', {
        description: 'Please try again later.',
      });
      setIsSubmitting(false);
    }
  };

  const features = [
    {
      icon: CalendarIcon,
      title: 'Easy Scheduling',
      description: 'Pick a date and time that works best for you',
    },
    {
      icon: Clock,
      title: 'Flexible Timing',
      description: 'Multiple time slots available throughout the day',
    },
    {
      icon: CheckCircle2,
      title: 'Instant Confirmation',
      description: 'Get immediate confirmation once scheduled',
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
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <Badge className="mb-4">Book a Consultation</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight mb-6">
              Schedule Your
              <span className="block mt-2 text-gradient-primary">
                Interview Consultation
              </span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Book a free consultation to learn how Recruitment ATS Lite can transform your hiring process
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center h-full border-border/50">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scheduling Form */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Select Date & Time</CardTitle>
                  <CardDescription>
                    Choose your preferred date and time slot for the consultation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Personal Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">
                          <User className="w-4 h-4 inline mr-2" />
                          Name *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">
                          <Mail className="w-4 h-4 inline mr-2" />
                          Email *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="phone">
                          <Phone className="w-4 h-4 inline mr-2" />
                          Phone *
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="+1 (234) 567-890"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    {/* Date Selection */}
                    <div className="space-y-4">
                      <Label>
                        <CalendarIcon className="w-4 h-4 inline mr-2" />
                        Preferred Date *
                      </Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              'w-full justify-start text-left font-normal',
                              !formData.date && 'text-muted-foreground'
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {formData.date ? format(formData.date, 'PPP') : 'Pick a date'}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={formData.date}
                            onSelect={handleDateSelect}
                            disabled={(date) => date < new Date()}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    {/* Time Selection */}
                    <div className="space-y-4">
                      <Label>
                        <Clock className="w-4 h-4 inline mr-2" />
                        Preferred Time *
                      </Label>
                      <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                        {timeSlots.map((slot) => (
                          <Button
                            key={slot}
                            type="button"
                            variant={formData.time === slot ? 'default' : 'outline'}
                            className="w-full"
                            onClick={() => handleTimeSelect(slot)}
                          >
                            {slot}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Summary */}
                    {formData.date && formData.time && (
                      <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                        <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                          Selected Schedule
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {format(formData.date, 'PPPP')} at {formData.time}
                        </p>
                      </div>
                    )}

                    <Button
                      type="submit"
                      variant="premium"
                      size="lg"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Scheduling...' : 'Confirm Consultation'}
                    </Button>

                    <p className="text-sm text-muted-foreground text-center">
                      You will receive a confirmation email with meeting details
                    </p>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};