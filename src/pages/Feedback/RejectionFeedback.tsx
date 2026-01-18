import { useNavigate, useParams } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  ArrowLeft,
  Building2,
  XCircle,
  AlertTriangle,
  Lightbulb,
  BookOpen,
  Target,
  Sparkles,
  ExternalLink,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface MissingRequirement {
  requirement: string;
  importance: 'critical' | 'important' | 'preferred';
  suggestion: string;
  resources?: { title: string; url: string }[];
}

const mockFeedback = {
  jobTitle: 'Senior Backend Engineer',
  company: 'CloudScale',
  appliedDate: 'January 10, 2026',
  rejectionDate: 'January 18, 2026',
  overallMatch: 62,
  feedback: 'Thank you for your interest in the Senior Backend Engineer position. After careful consideration, we have decided to move forward with candidates whose experience more closely matches our current needs. We encourage you to apply for future positions.',
  missingRequirements: [
    {
      requirement: '5+ years of experience with distributed systems',
      importance: 'critical',
      suggestion: 'Your profile shows 3 years of backend experience. Consider taking on projects involving microservices or distributed architecture.',
      resources: [
        { title: 'Distributed Systems Course', url: '#' },
        { title: 'Building Microservices', url: '#' },
      ],
    },
    {
      requirement: 'Experience with Kubernetes in production',
      importance: 'critical',
      suggestion: 'Add hands-on Kubernetes experience. Consider getting the CKA certification.',
      resources: [
        { title: 'Kubernetes Certification', url: '#' },
        { title: 'K8s Tutorial', url: '#' },
      ],
    },
    {
      requirement: 'AWS Solutions Architect certification',
      importance: 'important',
      suggestion: 'While you have AWS experience, the certification would strengthen your profile.',
      resources: [
        { title: 'AWS SA Exam Prep', url: '#' },
      ],
    },
    {
      requirement: 'Experience leading technical teams',
      importance: 'preferred',
      suggestion: 'Seek opportunities to mentor junior developers or lead small projects.',
    },
  ] as MissingRequirement[],
  strengths: [
    'Strong Python and Node.js skills',
    'Good communication in your application',
    'Relevant database experience',
  ],
  aiSuggestions: [
    {
      title: 'Build a distributed system project',
      description: 'Create a portfolio project showcasing microservices architecture with Kubernetes deployment.',
      impact: 'high',
    },
    {
      title: 'Get Kubernetes certified',
      description: 'The CKA certification is highly valued and would address a key gap.',
      impact: 'high',
    },
    {
      title: 'Contribute to open-source',
      description: 'Contributing to projects like Kubernetes or Docker demonstrates practical experience.',
      impact: 'medium',
    },
    {
      title: 'Document your scaling experience',
      description: 'Update your profile to highlight any experience with high-traffic systems.',
      impact: 'medium',
    },
  ],
  similarJobs: [
    { title: 'Backend Developer', company: 'StartupX', match: 85 },
    { title: 'Platform Engineer', company: 'TechFlow', match: 78 },
    { title: 'DevOps Engineer', company: 'CloudOps', match: 72 },
  ],
};

export const RejectionFeedback = () => {
  const navigate = useNavigate();
  const { applicationId } = useParams();

  const getImportanceBadge = (importance: string) => {
    switch (importance) {
      case 'critical':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-destructive/10 text-destructive">
            <AlertTriangle className="h-3 w-3" />
            Critical
          </span>
        );
      case 'important':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-warning/10 text-warning">
            Important
          </span>
        );
      case 'preferred':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-muted text-muted-foreground">
            Preferred
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Back Button */}
          <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Applications
          </Button>

          {/* Header */}
          <div className="bg-card rounded-2xl border p-8 mb-6">
            <div className="flex items-start gap-4">
              <div className="h-16 w-16 rounded-xl bg-destructive/10 flex items-center justify-center flex-shrink-0">
                <XCircle className="h-8 w-8 text-destructive" />
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold mb-1">{mockFeedback.jobTitle}</h1>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <Building2 className="h-4 w-4" />
                  <span>{mockFeedback.company}</span>
                </div>
                <p className="text-muted-foreground">
                  Applied on {mockFeedback.appliedDate} • Closed on {mockFeedback.rejectionDate}
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-destructive">{mockFeedback.overallMatch}%</div>
                <p className="text-sm text-muted-foreground">Profile Match</p>
              </div>
            </div>

            <Separator className="my-6" />

            <div>
              <h3 className="font-medium mb-2">Employer Feedback</h3>
              <p className="text-muted-foreground">{mockFeedback.feedback}</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Missing Requirements */}
              <div className="bg-card rounded-2xl border p-6">
                <div className="flex items-center gap-2 mb-6">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  <h2 className="text-xl font-semibold">Missing Requirements</h2>
                </div>

                <div className="space-y-6">
                  {mockFeedback.missingRequirements.map((req, index) => (
                    <div key={index} className="p-4 rounded-xl bg-muted/30 border">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h4 className="font-medium">{req.requirement}</h4>
                        {getImportanceBadge(req.importance)}
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{req.suggestion}</p>
                      {req.resources && (
                        <div className="flex flex-wrap gap-2">
                          {req.resources.map((resource, i) => (
                            <a
                              key={i}
                              href={resource.url}
                              className="inline-flex items-center gap-1 text-sm text-accent hover:underline"
                            >
                              <BookOpen className="h-3 w-3" />
                              {resource.title}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Improvement Suggestions */}
              <div className="bg-card rounded-2xl border p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Sparkles className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-semibold">AI-Powered Improvement Plan</h2>
                  <span className="ai-badge ml-2">
                    <Sparkles className="h-3 w-3" />
                    AI-assisted
                  </span>
                </div>

                <div className="space-y-4">
                  {mockFeedback.aiSuggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted/30 transition-colors cursor-pointer group"
                    >
                      <div className={cn(
                        "h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0",
                        suggestion.impact === 'high' ? "bg-accent/10" : "bg-muted"
                      )}>
                        <Target className={cn(
                          "h-5 w-5",
                          suggestion.impact === 'high' ? "text-accent" : "text-muted-foreground"
                        )} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{suggestion.title}</h4>
                          {suggestion.impact === 'high' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-accent/10 text-accent">
                              <TrendingUp className="h-3 w-3" />
                              High Impact
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
                    </div>
                  ))}
                </div>

                <Button variant="gradient" className="w-full mt-6">
                  <Lightbulb className="mr-2 h-4 w-4" />
                  Create Personalized Learning Path
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Your Strengths */}
              <div className="bg-card rounded-2xl border p-6">
                <h3 className="font-semibold mb-4">Your Strengths</h3>
                <div className="space-y-3">
                  {mockFeedback.strengths.map((strength, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="h-5 w-5 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="h-3 w-3 text-success" viewBox="0 0 12 12" fill="none">
                          <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <span className="text-sm">{strength}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Similar Jobs */}
              <div className="bg-card rounded-2xl border p-6">
                <h3 className="font-semibold mb-4">Better-Matched Jobs</h3>
                <div className="space-y-4">
                  {mockFeedback.similarJobs.map((job, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-sm">{job.title}</h4>
                        <span className="text-sm font-medium text-success">{job.match}%</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{job.company}</p>
                      <Progress value={job.match} className="h-1.5 mt-2" />
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Matches
                </Button>
              </div>

              {/* Quick Actions */}
              <div className="bg-card rounded-2xl border p-6">
                <h3 className="font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Update Skills
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Target className="mr-2 h-4 w-4" />
                    Verify Skills
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Get Career Coaching
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RejectionFeedback;
