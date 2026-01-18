import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { Progress } from '@/components/ui/progress';
import {
  Sparkles,
  TrendingUp,
  Target,
  BookOpen,
  Award,
  ArrowRight,
  CheckCircle2,
  Clock,
  BarChart3,
  Lightbulb,
  GraduationCap,
  Briefcase,
  Zap,
  Calendar,
  ExternalLink
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const careerScore = {
  overall: 72,
  breakdown: {
    skills: 78,
    experience: 70,
    education: 85,
    certifications: 60,
  },
};

const skillGaps = [
  { skill: 'System Design', importance: 'High', currentLevel: 40, targetLevel: 80, courses: 3 },
  { skill: 'AWS', importance: 'High', currentLevel: 30, targetLevel: 75, courses: 5 },
  { skill: 'Docker', importance: 'Medium', currentLevel: 50, targetLevel: 80, courses: 2 },
  { skill: 'GraphQL', importance: 'Medium', currentLevel: 60, targetLevel: 85, courses: 2 },
  { skill: 'Leadership', importance: 'High', currentLevel: 45, targetLevel: 80, courses: 4 },
];

const roadmap = {
  months: [
    {
      month: 'Month 1',
      title: 'Foundation Building',
      goals: [
        { task: 'Complete AWS Cloud Practitioner course', status: 'in-progress', hours: 20 },
        { task: 'System Design fundamentals', status: 'pending', hours: 15 },
        { task: 'Practice coding interviews', status: 'pending', hours: 10 },
      ],
    },
    {
      month: 'Month 2',
      title: 'Skill Enhancement',
      goals: [
        { task: 'AWS Solutions Architect prep', status: 'pending', hours: 25 },
        { task: 'Build 2 portfolio projects', status: 'pending', hours: 30 },
        { task: 'Docker & Kubernetes basics', status: 'pending', hours: 15 },
      ],
    },
    {
      month: 'Month 3',
      title: 'Interview Ready',
      goals: [
        { task: 'Complete AWS certification', status: 'pending', hours: 10 },
        { task: 'Mock interviews (5+)', status: 'pending', hours: 15 },
        { task: 'Update resume & LinkedIn', status: 'pending', hours: 5 },
      ],
    },
  ],
};

const recommendations = [
  {
    type: 'course',
    title: 'AWS Solutions Architect Associate',
    provider: 'AWS Training',
    duration: '40 hours',
    rating: 4.8,
    match: 95,
  },
  {
    type: 'course',
    title: 'System Design Interview',
    provider: 'Educative',
    duration: '25 hours',
    rating: 4.9,
    match: 92,
  },
  {
    type: 'project',
    title: 'Build a Microservices App',
    duration: '20 hours',
    skills: ['Docker', 'Node.js', 'AWS'],
    match: 88,
  },
];

const jobMatches = [
  { title: 'Senior Software Engineer', company: 'TechCorp', match: 85, salary: '$150K-$180K' },
  { title: 'Staff Engineer', company: 'StartupX', match: 72, salary: '$170K-$200K' },
  { title: 'Engineering Manager', company: 'BigTech', match: 68, salary: '$180K-$220K' },
];

export const CareerInsights = () => {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'roadmap' | 'resources'>('overview');

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary via-primary/90 to-accent text-white">
          <div className="container mx-auto px-4 py-12">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-6 w-6" />
              <Badge className="bg-white/20 text-white border-0">AI-Powered</Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Career Insights</h1>
            <p className="text-white/80 max-w-2xl">
              Personalized analysis of your career trajectory with AI-powered recommendations
              to help you reach your goals faster.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-card border-b sticky top-16 z-40">
          <div className="container mx-auto px-4">
            <div className="flex gap-1">
              {(['overview', 'roadmap', 'resources'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={cn(
                    "px-4 py-3 text-sm font-medium border-b-2 transition-colors",
                    selectedTab === tab
                      ? "border-accent text-accent"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {selectedTab === 'overview' && (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Career Score */}
                <div className="bg-card rounded-2xl border p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-semibold">Career Score</h2>
                      <p className="text-sm text-muted-foreground">
                        Based on your profile, skills, and experience
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold text-accent">{careerScore.overall}</div>
                      <p className="text-xs text-muted-foreground">out of 100</p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {Object.entries(careerScore.breakdown).map(([key, value]) => (
                      <div key={key} className="p-4 rounded-lg bg-muted/50">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm capitalize">{key}</span>
                          <span className="font-semibold">{value}%</span>
                        </div>
                        <Progress value={value} className="h-2" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skill Gaps */}
                <div className="bg-card rounded-2xl border p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-accent" />
                      <h2 className="text-xl font-semibold">Skill Gap Analysis</h2>
                    </div>
                    <span className="ai-badge">
                      <Sparkles className="h-3 w-3" />
                      AI-assisted
                    </span>
                  </div>

                  <div className="space-y-6">
                    {skillGaps.map((gap, index) => (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{gap.skill}</span>
                            <Badge
                              variant="outline"
                              className={cn(
                                "text-xs",
                                gap.importance === 'High'
                                  ? "text-destructive border-destructive/30"
                                  : "text-warning border-warning/30"
                              )}
                            >
                              {gap.importance} Priority
                            </Badge>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {gap.courses} courses available
                          </span>
                        </div>
                        <div className="relative">
                          <Progress value={gap.currentLevel} className="h-3" />
                          <div
                            className="absolute top-0 h-3 w-0.5 bg-accent"
                            style={{ left: `${gap.targetLevel}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground mt-1">
                          <span>Current: {gap.currentLevel}%</span>
                          <span>Target: {gap.targetLevel}%</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link to="/skill-verification">
                    <Button variant="outline" className="w-full mt-6">
                      <Award className="h-4 w-4 mr-2" />
                      Verify Your Skills
                    </Button>
                  </Link>
                </div>

                {/* Job Match Preview */}
                <div className="bg-card rounded-2xl border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">Top Job Matches</h2>
                    <Link to="/jobs">
                      <Button variant="ghost" size="sm" className="text-accent">
                        View All
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>

                  <div className="space-y-3">
                    {jobMatches.map((job, index) => (
                      <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                        <div>
                          <h4 className="font-medium">{job.title}</h4>
                          <p className="text-sm text-muted-foreground">{job.company} • {job.salary}</p>
                        </div>
                        <Badge variant="secondary" className="bg-accent/10 text-accent">
                          {job.match}% match
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <div className="bg-card rounded-2xl border p-6">
                  <h3 className="font-semibold mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <Link to="/application/create">
                      <Button variant="gradient" className="w-full justify-start">
                        <Zap className="h-4 w-4 mr-2" />
                        Update Application
                      </Button>
                    </Link>
                    <Link to="/skill-verification">
                      <Button variant="outline" className="w-full justify-start">
                        <Award className="h-4 w-4 mr-2" />
                        Verify Skills
                      </Button>
                    </Link>
                    <Link to="/profile">
                      <Button variant="outline" className="w-full justify-start">
                        <Briefcase className="h-4 w-4 mr-2" />
                        View Profile
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="bg-card rounded-2xl border p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Lightbulb className="h-5 w-5 text-accent" />
                    <h3 className="font-semibold">Recommendations</h3>
                  </div>
                  <div className="space-y-4">
                    {recommendations.slice(0, 2).map((rec, index) => (
                      <div key={index} className="p-3 rounded-lg bg-muted/50">
                        <div className="flex items-center gap-2 mb-1">
                          {rec.type === 'course' ? (
                            <BookOpen className="h-4 w-4 text-accent" />
                          ) : (
                            <GraduationCap className="h-4 w-4 text-accent" />
                          )}
                          <span className="text-xs text-muted-foreground uppercase">
                            {rec.type}
                          </span>
                          <Badge variant="secondary" className="text-xs ml-auto">
                            {rec.match}% match
                          </Badge>
                        </div>
                        <h4 className="font-medium text-sm">{rec.title}</h4>
                        <p className="text-xs text-muted-foreground">
                          {rec.provider || rec.skills?.join(', ')} • {rec.duration}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Progress Tip */}
                <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl border border-accent/20 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="h-5 w-5 text-accent" />
                    <h3 className="font-semibold">Weekly Goal</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Complete 2 skill assessments to boost your career score by 5 points
                  </p>
                  <Progress value={50} className="h-2 mb-2" />
                  <p className="text-xs text-muted-foreground">1 of 2 completed</p>
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'roadmap' && (
            <div className="max-w-4xl mx-auto">
              <div className="bg-card rounded-2xl border p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">3-Month Learning Roadmap</h2>
                    <p className="text-muted-foreground">Personalized plan to reach Senior Engineer level</p>
                  </div>
                </div>

                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />

                  <div className="space-y-12">
                    {roadmap.months.map((month, monthIndex) => (
                      <div key={monthIndex} className="relative pl-16">
                        {/* Timeline Dot */}
                        <div className="absolute left-4 w-5 h-5 rounded-full bg-accent border-4 border-background" />

                        <div>
                          <div className="flex items-center gap-3 mb-4">
                            <h3 className="text-lg font-semibold">{month.month}</h3>
                            <Badge variant="outline">{month.title}</Badge>
                          </div>

                          <div className="space-y-3">
                            {month.goals.map((goal, goalIndex) => (
                              <div
                                key={goalIndex}
                                className={cn(
                                  "flex items-center gap-3 p-4 rounded-lg border",
                                  goal.status === 'in-progress'
                                    ? "bg-accent/5 border-accent/30"
                                    : "bg-muted/30"
                                )}
                              >
                                {goal.status === 'in-progress' ? (
                                  <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center">
                                    <Clock className="h-4 w-4 text-accent" />
                                  </div>
                                ) : (
                                  <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center">
                                    <span className="text-xs text-muted-foreground">{goalIndex + 1}</span>
                                  </div>
                                )}
                                <div className="flex-1">
                                  <p className="font-medium text-sm">{goal.task}</p>
                                  <p className="text-xs text-muted-foreground">{goal.hours} hours estimated</p>
                                </div>
                                {goal.status === 'in-progress' && (
                                  <Badge className="bg-accent text-white">In Progress</Badge>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator className="my-8" />

                <div className="text-center">
                  <p className="text-muted-foreground mb-4">
                    This roadmap is AI-generated based on your profile and career goals
                  </p>
                  <Button variant="gradient">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Regenerate Roadmap
                  </Button>
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'resources' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((rec, index) => (
                <div key={index} className="bg-card rounded-2xl border p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-2 mb-3">
                    {rec.type === 'course' ? (
                      <BookOpen className="h-5 w-5 text-accent" />
                    ) : (
                      <GraduationCap className="h-5 w-5 text-accent" />
                    )}
                    <span className="text-xs text-muted-foreground uppercase">{rec.type}</span>
                    <Badge variant="secondary" className="ml-auto">{rec.match}% match</Badge>
                  </div>
                  <h3 className="font-semibold mb-2">{rec.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {rec.provider || rec.skills?.join(' • ')}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {rec.duration}
                    </span>
                    {rec.rating && (
                      <span className="text-sm flex items-center gap-1">
                        <BarChart3 className="h-4 w-4 text-warning" />
                        {rec.rating}
                      </span>
                    )}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    Start Learning
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default CareerInsights;
