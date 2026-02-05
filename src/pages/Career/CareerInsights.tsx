import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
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
  ExternalLink,
  Play,
  Trophy,
  Brain,
  Flame,
  Star,
  ChevronRight,
  Plus,
  Edit2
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
    network: 55,
  },
  trend: '+5 this month',
};

const skillGaps = [
  { skill: 'System Design', importance: 'High', currentLevel: 40, targetLevel: 80, courses: 3, icon: Brain },
  { skill: 'AWS', importance: 'High', currentLevel: 30, targetLevel: 75, courses: 5, icon: Zap },
  { skill: 'Docker', importance: 'Medium', currentLevel: 50, targetLevel: 80, courses: 2, icon: Target },
  { skill: 'GraphQL', importance: 'Medium', currentLevel: 60, targetLevel: 85, courses: 2, icon: TrendingUp },
  { skill: 'Leadership', importance: 'High', currentLevel: 45, targetLevel: 80, courses: 4, icon: Trophy },
];

const roadmap = {
  months: [
    {
      month: 'Month 1',
      title: 'Foundation Building',
      goals: [
        { task: 'Complete AWS Cloud Practitioner course', status: 'in-progress', hours: 20, progress: 65 },
        { task: 'System Design fundamentals', status: 'pending', hours: 15, progress: 0 },
        { task: 'Practice coding interviews', status: 'completed', hours: 10, progress: 100 },
      ],
    },
    {
      month: 'Month 2',
      title: 'Skill Enhancement',
      goals: [
        { task: 'AWS Solutions Architect prep', status: 'pending', hours: 25, progress: 0 },
        { task: 'Build 2 portfolio projects', status: 'pending', hours: 30, progress: 0 },
        { task: 'Docker & Kubernetes basics', status: 'pending', hours: 15, progress: 0 },
      ],
    },
    {
      month: 'Month 3',
      title: 'Interview Ready',
      goals: [
        { task: 'Complete AWS certification', status: 'pending', hours: 10, progress: 0 },
        { task: 'Mock interviews (5+)', status: 'pending', hours: 15, progress: 0 },
        { task: 'Update resume & LinkedIn', status: 'pending', hours: 5, progress: 0 },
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
    image: '🎓',
    price: 'Free',
  },
  {
    type: 'course',
    title: 'System Design Interview',
    provider: 'Educative',
    duration: '25 hours',
    rating: 4.9,
    match: 92,
    image: '📐',
    price: '$59',
  },
  {
    type: 'project',
    title: 'Build a Microservices App',
    duration: '20 hours',
    skills: ['Docker', 'Node.js', 'AWS'],
    match: 88,
    image: '🚀',
  },
  {
    type: 'certification',
    title: 'Docker Certified Associate',
    provider: 'Docker',
    duration: '30 hours',
    rating: 4.6,
    match: 85,
    image: '🐳',
    price: '$195',
  },
];

const jobMatches = [
  { title: 'Senior Software Engineer', company: 'TechCorp', match: 85, salary: '$150K-$180K', logo: 'TC' },
  { title: 'Staff Engineer', company: 'StartupX', match: 72, salary: '$170K-$200K', logo: 'SX' },
  { title: 'Engineering Manager', company: 'BigTech', match: 68, salary: '$180K-$220K', logo: 'BT' },
];

const weeklyGoals = [
  { id: '1', text: 'Complete 2 AWS modules', completed: true },
  { id: '2', text: 'Practice 5 coding problems', completed: true },
  { id: '3', text: 'Read System Design chapter', completed: false },
  { id: '4', text: 'Network with 3 professionals', completed: false },
];

const achievements = [
  { icon: Flame, label: '7 Day Streak', description: 'Learning consistently', color: 'text-orange-500' },
  { icon: Trophy, label: 'Skill Master', description: '5 skills verified', color: 'text-yellow-500' },
  { icon: Star, label: 'Top 10%', description: 'Career score ranking', color: 'text-accent' },
];

export const CareerInsights = () => {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'roadmap' | 'resources' | 'goals'>('overview');
  const [goals, setGoals] = useState(weeklyGoals);
  const [newGoal, setNewGoal] = useState('');

  const toggleGoal = (id: string) => {
    setGoals(goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const addGoal = () => {
    if (newGoal.trim()) {
      setGoals([...goals, { id: Date.now().toString(), text: newGoal, completed: false }]);
      setNewGoal('');
    }
  };

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary via-primary/90 to-accent text-white">
          <div className="container mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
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

              {/* Career Score Circle */}
              <div className="flex items-center gap-6">
                <div className="relative h-32 w-32">
                  <svg className="h-32 w-32 -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="rgba(255,255,255,0.2)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="white"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${careerScore.overall * 3.52} 352`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold">{careerScore.overall}</span>
                    <span className="text-xs text-white/70">Career Score</span>
                  </div>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm text-white/70 mb-1">Your Progress</p>
                  <p className="text-lg font-semibold text-success">{careerScore.trend}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-card border-b sticky top-16 z-40">
          <div className="container mx-auto px-4">
            <div className="flex gap-1 overflow-x-auto">
              {(['overview', 'roadmap', 'resources', 'goals'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={cn(
                    "px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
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
                {/* Achievements */}
                <div className="bg-card rounded-2xl border p-6">
                  <h2 className="text-xl font-semibold mb-4">Your Achievements</h2>
                  <div className="grid grid-cols-3 gap-4">
                    {achievements.map((achievement, index) => {
                      const Icon = achievement.icon;
                      return (
                        <div key={index} className="text-center p-4 rounded-xl bg-muted/50">
                          <Icon className={cn("h-8 w-8 mx-auto mb-2", achievement.color)} />
                          <p className="font-medium text-sm">{achievement.label}</p>
                          <p className="text-xs text-muted-foreground">{achievement.description}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Career Score Breakdown */}
                <div className="bg-card rounded-2xl border p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-semibold">Career Score Breakdown</h2>
                      <p className="text-sm text-muted-foreground">
                        Based on your profile, skills, and experience
                      </p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {Object.entries(careerScore.breakdown).map(([key, value]) => (
                      <div key={key} className="p-4 rounded-lg bg-muted/50">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm capitalize font-medium">{key}</span>
                          <span className="font-semibold text-accent">{value}%</span>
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
                    {skillGaps.map((gap, index) => {
                      const Icon = gap.icon;
                      return (
                        <div key={index}>
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Icon className="h-4 w-4 text-muted-foreground" />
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
                            <Button variant="ghost" size="sm" className="text-accent">
                              {gap.courses} courses
                              <ChevronRight className="h-4 w-4 ml-1" />
                            </Button>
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
                      );
                    })}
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
                      <Link key={index} to="/jobs" className="block">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center font-semibold text-sm text-primary">
                              {job.logo}
                            </div>
                            <div>
                              <h4 className="font-medium">{job.title}</h4>
                              <p className="text-sm text-muted-foreground">{job.company} • {job.salary}</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className="bg-accent/10 text-accent">
                            {job.match}% match
                          </Badge>
                        </div>
                      </Link>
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
                    <Link to="/network">
                      <Button variant="outline" className="w-full justify-start">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Network Feed
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Weekly Goals */}
                <div className="bg-card rounded-2xl border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-accent" />
                      <h3 className="font-semibold">Weekly Goals</h3>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {goals.filter(g => g.completed).length}/{goals.length}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {goals.map((goal) => (
                      <button
                        key={goal.id}
                        onClick={() => toggleGoal(goal.id)}
                        className="flex items-center gap-3 w-full text-left"
                      >
                        <div className={cn(
                          "h-5 w-5 rounded-full border-2 flex items-center justify-center transition-colors",
                          goal.completed
                            ? "bg-success border-success"
                            : "border-muted-foreground"
                        )}>
                          {goal.completed && <CheckCircle2 className="h-3 w-3 text-white" />}
                        </div>
                        <span className={cn(
                          "text-sm",
                          goal.completed && "line-through text-muted-foreground"
                        )}>
                          {goal.text}
                        </span>
                      </button>
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full mt-4 text-accent"
                    onClick={() => setSelectedTab('goals')}
                  >
                    Manage Goals
                  </Button>
                </div>

                {/* Recommendations */}
                <div className="bg-card rounded-2xl border p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Lightbulb className="h-5 w-5 text-accent" />
                    <h3 className="font-semibold">Top Recommendations</h3>
                  </div>
                  <div className="space-y-4">
                    {recommendations.slice(0, 2).map((rec, index) => (
                      <div key={index} className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-2xl">{rec.image}</span>
                          <div className="flex-1">
                            <Badge variant="secondary" className="text-xs mb-1">
                              {rec.match}% match
                            </Badge>
                            <h4 className="font-medium text-sm">{rec.title}</h4>
                            <p className="text-xs text-muted-foreground">
                              {rec.provider || rec.skills?.join(', ')} • {rec.duration}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    className="w-full mt-4 text-accent"
                    onClick={() => setSelectedTab('resources')}
                  >
                    View All Resources
                  </Button>
                </div>

                {/* Progress Tip */}
                <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl border border-accent/20 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Flame className="h-5 w-5 text-orange-500" />
                    <h3 className="font-semibold">Keep Your Streak!</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    You're on a 7-day learning streak! Complete today's goal to keep it going.
                  </p>
                  <Progress value={70} className="h-2 mb-2" />
                  <p className="text-xs text-muted-foreground">70% of daily goal completed</p>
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
                                  "p-4 rounded-lg border",
                                  goal.status === 'in-progress'
                                    ? "bg-accent/5 border-accent/30"
                                    : goal.status === 'completed'
                                    ? "bg-success/5 border-success/30"
                                    : "bg-muted/30"
                                )}
                              >
                                <div className="flex items-center gap-3 mb-2">
                                  {goal.status === 'completed' ? (
                                    <div className="h-6 w-6 rounded-full bg-success flex items-center justify-center">
                                      <CheckCircle2 className="h-4 w-4 text-white" />
                                    </div>
                                  ) : goal.status === 'in-progress' ? (
                                    <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center">
                                      <Play className="h-4 w-4 text-accent" />
                                    </div>
                                  ) : (
                                    <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center">
                                      <Clock className="h-4 w-4 text-muted-foreground" />
                                    </div>
                                  )}
                                  <div className="flex-1">
                                    <p className="font-medium text-sm">{goal.task}</p>
                                    <p className="text-xs text-muted-foreground">{goal.hours} hours estimated</p>
                                  </div>
                                  {goal.status === 'in-progress' && (
                                    <Badge className="bg-accent text-white">In Progress</Badge>
                                  )}
                                  {goal.status === 'completed' && (
                                    <Badge className="bg-success text-white">Completed</Badge>
                                  )}
                                </div>
                                {goal.status === 'in-progress' && (
                                  <div className="mt-3">
                                    <div className="flex justify-between text-xs mb-1">
                                      <span className="text-muted-foreground">Progress</span>
                                      <span className="font-medium">{goal.progress}%</span>
                                    </div>
                                    <Progress value={goal.progress} className="h-2" />
                                  </div>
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
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Learning Resources</h2>
                <div className="flex gap-2">
                  {['All', 'Courses', 'Projects', 'Certifications'].map((filter) => (
                    <Button
                      key={filter}
                      variant={filter === 'All' ? 'default' : 'outline'}
                      size="sm"
                    >
                      {filter}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map((rec, index) => (
                  <div key={index} className="bg-card rounded-2xl border p-6 hover:shadow-lg transition-shadow group">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-3xl">{rec.image}</span>
                      <Badge variant="secondary" className="ml-auto">{rec.match}% match</Badge>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      {rec.type === 'course' ? (
                        <BookOpen className="h-4 w-4 text-accent" />
                      ) : rec.type === 'project' ? (
                        <GraduationCap className="h-4 w-4 text-accent" />
                      ) : (
                        <Award className="h-4 w-4 text-accent" />
                      )}
                      <span className="text-xs text-muted-foreground uppercase">{rec.type}</span>
                    </div>
                    <h3 className="font-semibold mb-2 group-hover:text-accent transition-colors">{rec.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {rec.provider || rec.skills?.join(' • ')}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {rec.duration}
                      </span>
                      {rec.rating && (
                        <span className="text-sm flex items-center gap-1">
                          <Star className="h-4 w-4 text-warning fill-warning" />
                          {rec.rating}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      {rec.price && (
                        <span className="font-semibold">{rec.price}</span>
                      )}
                      <Button variant="outline" className="ml-auto">
                        Start Learning
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedTab === 'goals' && (
            <div className="max-w-2xl mx-auto">
              <div className="bg-card rounded-2xl border p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Target className="h-6 w-6 text-accent" />
                  <h2 className="text-2xl font-bold">Manage Your Goals</h2>
                </div>

                {/* Add New Goal */}
                <div className="flex gap-2 mb-6">
                  <Input
                    placeholder="Add a new goal..."
                    value={newGoal}
                    onChange={(e) => setNewGoal(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addGoal()}
                    className="flex-1"
                  />
                  <Button variant="gradient" onClick={addGoal}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Goal
                  </Button>
                </div>

                {/* Goals List */}
                <div className="space-y-3">
                  {goals.map((goal) => (
                    <div
                      key={goal.id}
                      className={cn(
                        "flex items-center gap-3 p-4 rounded-lg border transition-colors",
                        goal.completed ? "bg-success/5 border-success/30" : "bg-muted/30"
                      )}
                    >
                      <button
                        onClick={() => toggleGoal(goal.id)}
                        className={cn(
                          "h-6 w-6 rounded-full border-2 flex items-center justify-center transition-colors",
                          goal.completed
                            ? "bg-success border-success"
                            : "border-muted-foreground hover:border-accent"
                        )}
                      >
                        {goal.completed && <CheckCircle2 className="h-4 w-4 text-white" />}
                      </button>
                      <span className={cn(
                        "flex-1",
                        goal.completed && "line-through text-muted-foreground"
                      )}>
                        {goal.text}
                      </span>
                      <Button variant="ghost" size="icon">
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                <Separator className="my-6" />

                <div className="text-center text-sm text-muted-foreground">
                  <p>Completed {goals.filter(g => g.completed).length} of {goals.length} goals this week</p>
                  <Progress value={(goals.filter(g => g.completed).length / goals.length) * 100} className="h-2 mt-2" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default CareerInsights;
