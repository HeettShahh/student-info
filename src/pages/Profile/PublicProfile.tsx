import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import {
  MapPin, Mail, Linkedin, Github, Globe, Calendar, Briefcase, GraduationCap,
  CheckCircle2, Award, Edit2, Share2, MessageSquare, ExternalLink, Sparkles,
  Shield, Star, Eye, Languages, Heart, BookOpen, FileText
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const defaultProfile = {
  fullName: 'Alex Johnson',
  headline: 'Senior Software Engineer | React & TypeScript Expert',
  location: 'San Francisco, CA',
  email: 'alex@example.com',
  phone: '+1 (555) 123-4567',
  about: 'Passionate software engineer with 6+ years of experience building scalable web applications. I specialize in React, TypeScript, and Node.js, with a strong focus on user experience and code quality.\n\nCurrently leading frontend development at TechCorp, where I mentor junior developers and drive architectural decisions.',
  openToWork: true,
  openToWorkTypes: ['Full-time', 'Contract'],
  externalLinks: [
    { label: 'GitHub', url: 'https://github.com/alexjohnson', icon: 'github' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/alexjohnson', icon: 'linkedin' },
    { label: 'Portfolio', url: 'https://alexjohnson.dev', icon: 'globe' },
  ],
  sections: [
    { id: '1', type: 'position', data: { title: 'Senior Software Engineer', company: 'TechCorp Inc.', location: 'San Francisco, CA', startDate: '2021-01', endDate: '', current: true, description: 'Leading frontend development for enterprise applications.', skills: ['React', 'TypeScript', 'GraphQL'] } },
    { id: '2', type: 'position', data: { title: 'Software Engineer', company: 'StartupX', location: 'New York, NY', startDate: '2019-03', endDate: '2020-12', current: false, description: 'Built core product features serving 100K+ users.', skills: ['React', 'Node.js', 'MongoDB'] } },
    { id: '3', type: 'education', data: { institution: 'Stanford University', degree: "Bachelor's", field: 'Computer Science', year: '2017' } },
    { id: '4', type: 'certification', data: { name: 'AWS Certified Developer', issuer: 'Amazon', date: '2023', verified: true } },
    { id: '5', type: 'skill', data: { name: 'React', level: 'Expert', endorsements: 42 } },
    { id: '6', type: 'language', data: { name: 'English', proficiency: 'Native' } },
  ],
};

const skills = [
  { name: 'React', level: 95, verified: true, endorsements: 42 },
  { name: 'TypeScript', level: 90, verified: true, endorsements: 38 },
  { name: 'JavaScript', level: 95, verified: true, endorsements: 55 },
  { name: 'Node.js', level: 80, verified: false, endorsements: 28 },
  { name: 'GraphQL', level: 75, verified: true, endorsements: 15 },
  { name: 'Python', level: 70, verified: false, endorsements: 12 },
];

export const PublicProfile = () => {
  const [isOwner] = useState(true);
  const [profile] = useLocalStorage('user_profile', defaultProfile);
  const { toast } = useToast();

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/profile`);
    toast({ title: 'Profile link copied!' });
  };

  const getIconForSection = (type: string) => {
    switch (type) {
      case 'position': return Briefcase;
      case 'education': return GraduationCap;
      case 'certification': return Award;
      case 'skill': return Star;
      case 'language': return Languages;
      case 'volunteering': return Heart;
      case 'publication': return BookOpen;
      default: return FileText;
    }
  };

  const getLinkIcon = (icon: string) => {
    switch (icon) {
      case 'github': return <Github className="h-4 w-4" />;
      case 'linkedin': return <Linkedin className="h-4 w-4 text-[#0A66C2]" />;
      default: return <Globe className="h-4 w-4" />;
    }
  };

  const positions = profile.sections.filter((s: any) => s.type === 'position');
  const educations = profile.sections.filter((s: any) => s.type === 'education');
  const certifications = profile.sections.filter((s: any) => s.type === 'certification');
  const otherSections = profile.sections.filter((s: any) => !['position', 'education', 'certification'].includes(s.type));

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Header */}
              <div className="bg-card rounded-2xl border overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-primary via-primary/80 to-accent" />
                <div className="px-8 pb-8">
                  <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-16 mb-6">
                    <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
                      <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-3xl">
                        {profile.fullName.split(' ').map((n: string) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 pt-4 md:pt-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h1 className="text-2xl font-bold">{profile.fullName}</h1>
                        <Badge className="bg-success/10 text-success border-0"><Shield className="h-3 w-3 mr-1" />Verified</Badge>
                      </div>
                      <p className="text-muted-foreground mb-2">{profile.headline}</p>
                      {profile.openToWork && (
                        <Badge className="bg-success/10 text-success border border-success/20 mb-2">
                          <Eye className="h-3 w-3 mr-1" /> Open to Work — {profile.openToWorkTypes.join(', ')}
                        </Badge>
                      )}
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{profile.location}</span>
                        <span className="text-accent">500+ connections</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {isOwner ? (
                        <Link to="/profile/edit">
                          <Button variant="outline"><Edit2 className="h-4 w-4 mr-2" />Edit Profile</Button>
                        </Link>
                      ) : (
                        <>
                          <Button variant="gradient"><MessageSquare className="h-4 w-4 mr-2" />Message</Button>
                          <Button variant="outline">Connect</Button>
                        </>
                      )}
                      <Button variant="outline" size="icon" onClick={handleShare}><Share2 className="h-4 w-4" /></Button>
                    </div>
                  </div>
                  <div className="flex gap-3 flex-wrap">
                    {profile.externalLinks.map((link: any, i: number) => (
                      <a key={i} href={link.url} target="_blank" rel="noopener noreferrer">
                        <Button variant="ghost" size="sm">{getLinkIcon(link.icon)}<span className="ml-2">{link.label}</span></Button>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* About */}
              <div className="bg-card rounded-2xl border p-6">
                <h2 className="text-xl font-semibold mb-4">About</h2>
                <p className="text-muted-foreground whitespace-pre-line">{profile.about}</p>
              </div>

              {/* Experience */}
              {positions.length > 0 && (
                <div className="bg-card rounded-2xl border p-6">
                  <h2 className="text-xl font-semibold mb-6">Experience</h2>
                  <div className="relative">
                    <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
                    <div className="space-y-8">
                      {positions.map((exp: any) => (
                        <div key={exp.id} className="relative pl-16">
                          <div className={cn("absolute left-4 w-5 h-5 rounded-full border-2 bg-background", exp.data.current ? "border-accent" : "border-muted-foreground")}>
                            {exp.data.current && <div className="absolute inset-1 rounded-full bg-accent animate-pulse" />}
                          </div>
                          <div className="flex gap-4">
                            <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                              <Briefcase className="h-6 w-6 text-primary" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold">{exp.data.title}</h3>
                              <p className="text-muted-foreground">{exp.data.company}</p>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                <Calendar className="h-4 w-4" />
                                <span>{exp.data.startDate} - {exp.data.current ? 'Present' : exp.data.endDate}</span>
                                {exp.data.location && <><span>•</span><MapPin className="h-4 w-4" /><span>{exp.data.location}</span></>}
                              </div>
                              {exp.data.description && <p className="text-muted-foreground mt-3">{exp.data.description}</p>}
                              {exp.data.skills && (
                                <div className="flex flex-wrap gap-2 mt-3">
                                  {exp.data.skills.map((skill: string) => <span key={skill} className="skill-badge text-xs">{skill}</span>)}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Education */}
              {educations.length > 0 && (
                <div className="bg-card rounded-2xl border p-6">
                  <h2 className="text-xl font-semibold mb-6">Education</h2>
                  {educations.map((edu: any) => (
                    <div key={edu.id} className="flex gap-4">
                      <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{edu.data.institution}</h3>
                        <p className="text-muted-foreground">{edu.data.degree} in {edu.data.field}</p>
                        <p className="text-sm text-muted-foreground">Class of {edu.data.year}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Other Sections */}
              {otherSections.length > 0 && (
                <div className="bg-card rounded-2xl border p-6">
                  <h2 className="text-xl font-semibold mb-6">Additional</h2>
                  <div className="space-y-4">
                    {otherSections.map((section: any) => {
                      const Icon = getIconForSection(section.type);
                      return (
                        <div key={section.id} className="flex gap-4">
                          <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                            <Icon className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <Badge variant="secondary" className="text-xs mb-1">{section.type}</Badge>
                            <p className="font-medium">{section.data.name || section.data.title}</p>
                            {section.data.proficiency && <p className="text-sm text-muted-foreground">{section.data.proficiency}</p>}
                            {section.data.level && <p className="text-sm text-muted-foreground">{section.data.level}</p>}
                            {section.data.description && <p className="text-sm text-muted-foreground">{section.data.description}</p>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {isOwner && (
                <div className="bg-card rounded-2xl border p-6">
                  <h3 className="font-semibold mb-4">Your Dashboard</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Profile views</span>
                      <span className="font-semibold text-accent">234</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Search appearances</span>
                      <span className="font-semibold text-accent">89</span>
                    </div>
                    <Separator />
                    <Link to="/career-insights">
                      <Button variant="outline" className="w-full"><Sparkles className="h-4 w-4 mr-2 text-accent" />View Career Insights</Button>
                    </Link>
                  </div>
                </div>
              )}

              <div className="bg-card rounded-2xl border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Skills</h3>
                  <Link to="/skill-verification"><Button variant="ghost" size="sm" className="text-accent">Verify Skills</Button></Link>
                </div>
                <div className="space-y-4">
                  {skills.map(skill => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{skill.name}</span>
                          {skill.verified && <CheckCircle2 className="h-4 w-4 text-success" />}
                        </div>
                        <span className="text-xs text-muted-foreground">{skill.endorsements} endorsements</span>
                      </div>
                      <Progress value={skill.level} className="h-1.5" />
                    </div>
                  ))}
                </div>
              </div>

              {certifications.length > 0 && (
                <div className="bg-card rounded-2xl border p-6">
                  <h3 className="font-semibold mb-4">Licenses & Certifications</h3>
                  <div className="space-y-4">
                    {certifications.map((cert: any) => (
                      <div key={cert.id} className="flex gap-3">
                        <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <Award className="h-5 w-5 text-accent" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm">{cert.data.name}</span>
                            {cert.data.verified && <CheckCircle2 className="h-3 w-3 text-success" />}
                          </div>
                          <p className="text-xs text-muted-foreground">{cert.data.issuer} • {cert.data.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PublicProfile;
