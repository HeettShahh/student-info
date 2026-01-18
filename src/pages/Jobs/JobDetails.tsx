import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import {
  MapPin,
  Briefcase,
  Clock,
  DollarSign,
  Building2,
  Bookmark,
  Share2,
  CheckCircle2,
  Users,
  Globe,
  Calendar,
  Sparkles,
  ArrowLeft,
  ExternalLink
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const mockJobDetails = {
  id: '1',
  title: 'Senior Frontend Developer',
  company: 'TechCorp Inc.',
  companyDescription: 'TechCorp is a leading technology company focused on building innovative solutions for the modern enterprise. With over 5,000 employees worldwide, we are committed to creating a diverse and inclusive workplace.',
  location: 'San Francisco, CA',
  type: 'Full-time',
  salary: '$120,000 - $180,000',
  experience: '5+ years',
  posted: '2 hours ago',
  deadline: '30 days left',
  applicants: 45,
  description: `
We are looking for a Senior Frontend Developer to join our team and help build the next generation of our product. You will work closely with our design and backend teams to create beautiful, performant, and accessible user interfaces.

As a Senior Frontend Developer, you will be responsible for leading frontend initiatives, mentoring junior developers, and making key architectural decisions. You'll have the opportunity to work with cutting-edge technologies and contribute to products used by millions of users worldwide.

This is an exciting opportunity to join a fast-growing team where your contributions will have a direct impact on the company's success.
  `,
  responsibilities: [
    'Lead the development of new features and improvements to our web application',
    'Collaborate with designers to implement pixel-perfect UI components',
    'Write clean, maintainable, and well-tested code',
    'Mentor junior developers and conduct code reviews',
    'Participate in architectural decisions and technical planning',
    'Optimize application performance and ensure accessibility standards',
  ],
  requirements: [
    '5+ years of experience in frontend development',
    'Expert knowledge of React, TypeScript, and modern JavaScript',
    'Experience with state management solutions (Redux, Zustand, etc.)',
    'Strong understanding of web performance optimization',
    'Familiarity with testing frameworks (Jest, Cypress)',
    'Excellent communication and collaboration skills',
  ],
  niceToHave: [
    'Experience with GraphQL and Apollo Client',
    'Knowledge of design systems and component libraries',
    'Experience with CI/CD pipelines',
    'Contributions to open-source projects',
  ],
  benefits: [
    'Competitive salary and equity package',
    'Health, dental, and vision insurance',
    'Unlimited PTO',
    'Remote-friendly work environment',
    '401(k) matching',
    'Professional development budget',
  ],
  skills: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'CSS', 'Testing'],
  companyInfo: {
    size: '5,000-10,000 employees',
    industry: 'Technology',
    founded: '2010',
    website: 'https://techcorp.example.com',
  },
};

export const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);

  const job = mockJobDetails;

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        {/* Back Button */}
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Jobs
          </Button>
        </div>

        <div className="container mx-auto px-4 pb-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Header Card */}
              <div className="bg-card rounded-2xl border p-8">
                <div className="flex items-start gap-4">
                  <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                    <Building2 className="h-8 w-8 text-primary" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h1 className="text-2xl font-bold">{job.title}</h1>
                      <Badge variant="secondary" className="bg-accent/10 text-accent border-0">
                        New
                      </Badge>
                    </div>
                    <p className="text-lg text-muted-foreground mb-4">{job.company}</p>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" />
                        {job.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {job.salary}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {job.experience}
                      </span>
                    </div>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {job.applicants} applicants
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Posted {job.posted}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setIsSaved(!isSaved)}
                      className={cn(isSaved && "text-accent")}
                    >
                      <Bookmark className={cn("h-5 w-5", isSaved && "fill-current")} />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-card rounded-2xl border p-8">
                <h2 className="text-xl font-semibold mb-4">About the Role</h2>
                <p className="text-muted-foreground whitespace-pre-line">{job.description}</p>

                <h3 className="text-lg font-semibold mt-8 mb-4">Responsibilities</h3>
                <ul className="space-y-3">
                  {job.responsibilities.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="text-lg font-semibold mt-8 mb-4">Requirements</h3>
                <ul className="space-y-3">
                  {job.requirements.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="text-lg font-semibold mt-8 mb-4">Nice to Have</h3>
                <ul className="space-y-3">
                  {job.niceToHave.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Sparkles className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="text-lg font-semibold mt-8 mb-4">Benefits</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {job.benefits.map((item, index) => (
                    <div key={index} className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Apply Card */}
              <div className="bg-card rounded-2xl border p-6 sticky top-24">
                <div className="text-center mb-6">
                  <div className="text-2xl font-bold mb-1">{job.salary}</div>
                  <p className="text-sm text-muted-foreground">per year</p>
                </div>

                <Link to={`/jobs/${id}/apply`}>
                  <Button variant="gradient" size="lg" className="w-full mb-4">
                    <Sparkles className="mr-2 h-5 w-5" />
                    Apply with Common Application
                  </Button>
                </Link>

                <p className="text-xs text-center text-muted-foreground">
                  Your application will be auto-filled with your profile data
                </p>

                <Separator className="my-6" />

                <div className="space-y-4">
                  <h4 className="font-medium">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, index) => (
                      <span key={index} className="skill-badge text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Company Card */}
              <div className="bg-card rounded-2xl border p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{job.company}</h4>
                    <p className="text-sm text-muted-foreground">{job.companyInfo.industry}</p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                  {job.companyDescription.slice(0, 150)}...
                </p>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{job.companyInfo.size}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Founded {job.companyInfo.founded}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    <a href="#" className="text-accent hover:underline">
                      Visit website
                      <ExternalLink className="h-3 w-3 inline ml-1" />
                    </a>
                  </div>
                </div>

                <Link to={`/companies/techcorp`}>
                  <Button variant="outline" className="w-full mt-4">
                    View Company Profile
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default JobDetails;
