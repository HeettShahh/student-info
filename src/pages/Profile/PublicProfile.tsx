import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  MapPin,
  Mail,
  Linkedin,
  Github,
  Globe,
  Calendar,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  Award,
  Edit2,
  Share2,
  MessageSquare,
  ExternalLink,
  Sparkles,
  Shield,
  Star
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const mockProfile = {
  id: '1',
  fullName: 'Alex Johnson',
  headline: 'Senior Software Engineer | React & TypeScript Expert',
  location: 'San Francisco, CA',
  email: 'alex@example.com',
  avatar: '',
  about: `Passionate software engineer with 6+ years of experience building scalable web applications. I specialize in React, TypeScript, and Node.js, with a strong focus on user experience and code quality.

Currently leading frontend development at TechCorp, where I mentor junior developers and drive architectural decisions. Previously worked at StartupX and BigTech Inc.

I'm always looking to learn new technologies and contribute to open-source projects. When I'm not coding, you can find me hiking or playing guitar.`,
  connections: 500,
  profileViews: 234,
  searchAppearances: 89,
};

const experience = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    startDate: 'Jan 2021',
    endDate: 'Present',
    current: true,
    description: 'Leading frontend development for enterprise applications. Mentoring junior developers and implementing best practices across the team.',
    skills: ['React', 'TypeScript', 'GraphQL'],
  },
  {
    id: '2',
    title: 'Software Engineer',
    company: 'StartupX',
    location: 'New York, NY',
    startDate: 'Mar 2019',
    endDate: 'Dec 2020',
    current: false,
    description: 'Built and maintained core product features serving 100K+ users. Improved page load times by 40% through optimization.',
    skills: ['React', 'Node.js', 'MongoDB'],
  },
  {
    id: '3',
    title: 'Junior Developer',
    company: 'BigTech Inc.',
    location: 'Seattle, WA',
    startDate: 'Jun 2017',
    endDate: 'Feb 2019',
    current: false,
    description: 'Developed internal tools and contributed to customer-facing features. Participated in code reviews and agile ceremonies.',
    skills: ['JavaScript', 'Python', 'SQL'],
  },
];

const education = [
  {
    id: '1',
    degree: "Bachelor's Degree",
    field: 'Computer Science',
    institution: 'Stanford University',
    year: '2017',
    logo: '',
  },
];

const skills = [
  { name: 'React', level: 95, verified: true, endorsements: 42 },
  { name: 'TypeScript', level: 90, verified: true, endorsements: 38 },
  { name: 'JavaScript', level: 95, verified: true, endorsements: 55 },
  { name: 'Node.js', level: 80, verified: false, endorsements: 28 },
  { name: 'GraphQL', level: 75, verified: true, endorsements: 15 },
  { name: 'Python', level: 70, verified: false, endorsements: 12 },
  { name: 'SQL', level: 85, verified: true, endorsements: 22 },
  { name: 'AWS', level: 65, verified: false, endorsements: 8 },
];

const certifications = [
  { name: 'AWS Certified Developer', issuer: 'Amazon', date: '2023', verified: true },
  { name: 'React Professional', issuer: 'Meta', date: '2022', verified: true },
];

const activity = [
  { type: 'post', content: 'Just published an article on React performance optimization!', date: '2 days ago', likes: 45 },
  { type: 'achievement', content: 'Earned the "Top Contributor" badge', date: '1 week ago' },
];

export const PublicProfile = () => {
  const [isOwner] = useState(true);

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Header */}
              <div className="bg-card rounded-2xl border overflow-hidden">
                {/* Cover */}
                <div className="h-32 bg-gradient-to-r from-primary via-primary/80 to-accent" />
                
                {/* Profile Info */}
                <div className="px-8 pb-8">
                  <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-16 mb-6">
                    <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
                      <AvatarImage src={mockProfile.avatar} />
                      <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-3xl">
                        AJ
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 pt-4 md:pt-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h1 className="text-2xl font-bold">{mockProfile.fullName}</h1>
                        <Badge className="bg-success/10 text-success border-0">
                          <Shield className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-2">{mockProfile.headline}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {mockProfile.location}
                        </span>
                        <span className="text-accent">{mockProfile.connections}+ connections</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {isOwner ? (
                        <Link to="/profile/edit">
                          <Button variant="outline">
                            <Edit2 className="h-4 w-4 mr-2" />
                            Edit Profile
                          </Button>
                        </Link>
                      ) : (
                        <>
                          <Button variant="gradient">
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Message
                          </Button>
                          <Button variant="outline">Connect</Button>
                        </>
                      )}
                      <Button variant="outline" size="icon">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex gap-3">
                    <Button variant="ghost" size="sm">
                      <Linkedin className="h-4 w-4 mr-2 text-[#0A66C2]" />
                      LinkedIn
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Github className="h-4 w-4 mr-2" />
                      GitHub
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Globe className="h-4 w-4 mr-2" />
                      Website
                    </Button>
                  </div>
                </div>
              </div>

              {/* About */}
              <div className="bg-card rounded-2xl border p-6">
                <h2 className="text-xl font-semibold mb-4">About</h2>
                <p className="text-muted-foreground whitespace-pre-line">{mockProfile.about}</p>
              </div>

              {/* Experience Timeline */}
              <div className="bg-card rounded-2xl border p-6">
                <h2 className="text-xl font-semibold mb-6">Experience</h2>
                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
                  
                  <div className="space-y-8">
                    {experience.map((exp, index) => (
                      <div key={exp.id} className="relative pl-16">
                        {/* Timeline Dot */}
                        <div className={cn(
                          "absolute left-4 w-5 h-5 rounded-full border-2 bg-background",
                          exp.current ? "border-accent" : "border-muted-foreground"
                        )}>
                          {exp.current && (
                            <div className="absolute inset-1 rounded-full bg-accent animate-pulse" />
                          )}
                        </div>

                        <div className="flex gap-4">
                          <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                            <Briefcase className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold">{exp.title}</h3>
                            <p className="text-muted-foreground">{exp.company}</p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                              <Calendar className="h-4 w-4" />
                              <span>{exp.startDate} - {exp.endDate}</span>
                              <span>•</span>
                              <MapPin className="h-4 w-4" />
                              <span>{exp.location}</span>
                            </div>
                            <p className="text-muted-foreground mt-3">{exp.description}</p>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {exp.skills.map((skill) => (
                                <span key={skill} className="skill-badge text-xs">{skill}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Education */}
              <div className="bg-card rounded-2xl border p-6">
                <h2 className="text-xl font-semibold mb-6">Education</h2>
                {education.map((edu) => (
                  <div key={edu.id} className="flex gap-4">
                    <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{edu.institution}</h3>
                      <p className="text-muted-foreground">{edu.degree} in {edu.field}</p>
                      <p className="text-sm text-muted-foreground">Class of {edu.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Profile Stats */}
              {isOwner && (
                <div className="bg-card rounded-2xl border p-6">
                  <h3 className="font-semibold mb-4">Your Dashboard</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Profile views</span>
                      <span className="font-semibold text-accent">{mockProfile.profileViews}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Search appearances</span>
                      <span className="font-semibold text-accent">{mockProfile.searchAppearances}</span>
                    </div>
                    <Separator />
                    <Link to="/career-insights" className="block">
                      <Button variant="outline" className="w-full">
                        <Sparkles className="h-4 w-4 mr-2 text-accent" />
                        View Career Insights
                      </Button>
                    </Link>
                  </div>
                </div>
              )}

              {/* Skills */}
              <div className="bg-card rounded-2xl border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Skills</h3>
                  <Link to="/skill-verification">
                    <Button variant="ghost" size="sm" className="text-accent">
                      Verify Skills
                    </Button>
                  </Link>
                </div>
                <div className="space-y-4">
                  {skills.slice(0, 6).map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{skill.name}</span>
                          {skill.verified && (
                            <CheckCircle2 className="h-4 w-4 text-success" />
                          )}
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {skill.endorsements} endorsements
                        </span>
                      </div>
                      <Progress value={skill.level} className="h-1.5" />
                    </div>
                  ))}
                </div>
                <Button variant="ghost" className="w-full mt-4 text-muted-foreground">
                  Show all {skills.length} skills
                </Button>
              </div>

              {/* Certifications */}
              <div className="bg-card rounded-2xl border p-6">
                <h3 className="font-semibold mb-4">Licenses & Certifications</h3>
                <div className="space-y-4">
                  {certifications.map((cert, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Award className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{cert.name}</span>
                          {cert.verified && (
                            <CheckCircle2 className="h-3 w-3 text-success" />
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{cert.issuer} • {cert.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity */}
              <div className="bg-card rounded-2xl border p-6">
                <h3 className="font-semibold mb-4">Activity</h3>
                <div className="space-y-4">
                  {activity.map((item, index) => (
                    <div key={index} className="text-sm">
                      <p className="text-muted-foreground">{item.content}</p>
                      <p className="text-xs text-muted-foreground mt-1">{item.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PublicProfile;
