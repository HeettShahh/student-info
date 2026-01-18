import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { Progress } from '@/components/ui/progress';
import {
  CheckCircle2,
  Clock,
  Play,
  Award,
  Sparkles,
  ArrowRight,
  Lock,
  Star,
  Trophy,
  Shield,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface Skill {
  id: string;
  name: string;
  category: string;
  status: 'verified' | 'in-progress' | 'available' | 'locked';
  score?: number;
  attempts?: number;
  lastAttempt?: string;
  expiresAt?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
  questions: number;
}

const skills: Skill[] = [
  {
    id: '1',
    name: 'React',
    category: 'Frontend',
    status: 'verified',
    score: 92,
    lastAttempt: '2024-01-10',
    expiresAt: '2025-01-10',
    difficulty: 'intermediate',
    estimatedTime: '30 min',
    questions: 25,
  },
  {
    id: '2',
    name: 'TypeScript',
    category: 'Frontend',
    status: 'verified',
    score: 88,
    lastAttempt: '2024-01-05',
    expiresAt: '2025-01-05',
    difficulty: 'intermediate',
    estimatedTime: '30 min',
    questions: 25,
  },
  {
    id: '3',
    name: 'JavaScript',
    category: 'Frontend',
    status: 'verified',
    score: 95,
    lastAttempt: '2023-12-20',
    expiresAt: '2024-12-20',
    difficulty: 'intermediate',
    estimatedTime: '30 min',
    questions: 30,
  },
  {
    id: '4',
    name: 'Node.js',
    category: 'Backend',
    status: 'in-progress',
    attempts: 1,
    difficulty: 'intermediate',
    estimatedTime: '35 min',
    questions: 28,
  },
  {
    id: '5',
    name: 'GraphQL',
    category: 'API',
    status: 'available',
    difficulty: 'advanced',
    estimatedTime: '25 min',
    questions: 20,
  },
  {
    id: '6',
    name: 'Python',
    category: 'Backend',
    status: 'available',
    difficulty: 'intermediate',
    estimatedTime: '30 min',
    questions: 25,
  },
  {
    id: '7',
    name: 'AWS',
    category: 'Cloud',
    status: 'available',
    difficulty: 'advanced',
    estimatedTime: '40 min',
    questions: 30,
  },
  {
    id: '8',
    name: 'Docker',
    category: 'DevOps',
    status: 'locked',
    difficulty: 'advanced',
    estimatedTime: '35 min',
    questions: 25,
  },
];

const badges = [
  { name: 'React Expert', icon: Trophy, earned: true, date: '2024-01-10' },
  { name: 'TypeScript Pro', icon: Star, earned: true, date: '2024-01-05' },
  { name: 'JavaScript Master', icon: Award, earned: true, date: '2023-12-20' },
  { name: 'Full Stack Developer', icon: Shield, earned: false, requirements: 'Verify 5 skills' },
];

const getStatusColor = (status: Skill['status']) => {
  switch (status) {
    case 'verified':
      return 'bg-success/10 text-success border-success/20';
    case 'in-progress':
      return 'bg-warning/10 text-warning border-warning/20';
    case 'available':
      return 'bg-accent/10 text-accent border-accent/20';
    case 'locked':
      return 'bg-muted text-muted-foreground border-border';
  }
};

const getStatusIcon = (status: Skill['status']) => {
  switch (status) {
    case 'verified':
      return CheckCircle2;
    case 'in-progress':
      return Clock;
    case 'available':
      return Play;
    case 'locked':
      return Lock;
  }
};

const getDifficultyColor = (difficulty: Skill['difficulty']) => {
  switch (difficulty) {
    case 'beginner':
      return 'text-success';
    case 'intermediate':
      return 'text-warning';
    case 'advanced':
      return 'text-destructive';
  }
};

export const SkillVerification = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = ['all', ...new Set(skills.map(s => s.category))];
  const verifiedCount = skills.filter(s => s.status === 'verified').length;

  const filteredSkills = selectedCategory === 'all' 
    ? skills 
    : skills.filter(s => s.category === selectedCategory);

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        {/* Header */}
        <div className="bg-card border-b">
          <div className="container mx-auto px-4 py-8">
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-3xl font-bold">Skill Verification</h1>
              <Badge className="bg-accent/10 text-accent border-0">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Powered
              </Badge>
            </div>
            <p className="text-muted-foreground">
              Verify your skills through assessments and earn trust badges for your profile
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Progress Overview */}
              <div className="bg-card rounded-2xl border p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-semibold">Your Progress</h2>
                    <p className="text-muted-foreground text-sm">
                      {verifiedCount} of {skills.length} skills verified
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-accent">{Math.round((verifiedCount / skills.length) * 100)}%</div>
                    <p className="text-xs text-muted-foreground">Complete</p>
                  </div>
                </div>
                <Progress value={(verifiedCount / skills.length) * 100} className="h-3" />
              </div>

              {/* Category Filter */}
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      selectedCategory === category && 'bg-accent hover:bg-accent/90'
                    )}
                  >
                    {category === 'all' ? 'All Skills' : category}
                  </Button>
                ))}
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {filteredSkills.map((skill) => {
                  const StatusIcon = getStatusIcon(skill.status);
                  
                  return (
                    <div
                      key={skill.id}
                      className={cn(
                        "bg-card rounded-xl border p-6 transition-all",
                        skill.status !== 'locked' && "hover:shadow-lg hover:border-accent/30"
                      )}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-lg">{skill.name}</h3>
                            <Badge variant="outline" className={getStatusColor(skill.status)}>
                              <StatusIcon className="h-3 w-3 mr-1" />
                              {skill.status === 'verified' && 'Verified'}
                              {skill.status === 'in-progress' && 'In Progress'}
                              {skill.status === 'available' && 'Available'}
                              {skill.status === 'locked' && 'Locked'}
                            </Badge>
                          </div>

                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                            <span>{skill.category}</span>
                            <span>•</span>
                            <span className={getDifficultyColor(skill.difficulty)}>
                              {skill.difficulty.charAt(0).toUpperCase() + skill.difficulty.slice(1)}
                            </span>
                            <span>•</span>
                            <span>{skill.estimatedTime}</span>
                            <span>•</span>
                            <span>{skill.questions} questions</span>
                          </div>

                          {skill.status === 'verified' && (
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">Score:</span>
                                <span className="font-semibold text-success">{skill.score}%</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                Expires: {skill.expiresAt}
                              </div>
                            </div>
                          )}

                          {skill.status === 'in-progress' && (
                            <div className="flex items-center gap-2 text-sm text-warning">
                              <AlertCircle className="h-4 w-4" />
                              Assessment paused - {skill.attempts} attempt(s) used
                            </div>
                          )}
                        </div>

                        <div>
                          {skill.status === 'verified' && (
                            <Button variant="outline" size="sm">
                              <RefreshCw className="h-4 w-4 mr-2" />
                              Retake
                            </Button>
                          )}
                          {skill.status === 'in-progress' && (
                            <Button variant="gradient" size="sm">
                              <Play className="h-4 w-4 mr-2" />
                              Resume
                            </Button>
                          )}
                          {skill.status === 'available' && (
                            <Button variant="gradient" size="sm">
                              Start Assessment
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                          )}
                          {skill.status === 'locked' && (
                            <Button variant="outline" size="sm" disabled>
                              <Lock className="h-4 w-4 mr-2" />
                              Unlock
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Badges Earned */}
              <div className="bg-card rounded-2xl border p-6">
                <h3 className="font-semibold mb-4">Your Badges</h3>
                <div className="space-y-4">
                  {badges.map((badge, index) => {
                    const Icon = badge.icon;
                    return (
                      <div
                        key={index}
                        className={cn(
                          "flex items-center gap-3 p-3 rounded-lg",
                          badge.earned ? "bg-accent/5" : "bg-muted/50 opacity-60"
                        )}
                      >
                        <div className={cn(
                          "h-10 w-10 rounded-full flex items-center justify-center",
                          badge.earned 
                            ? "bg-gradient-to-br from-accent to-primary text-white"
                            : "bg-muted"
                        )}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{badge.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {badge.earned ? `Earned ${badge.date}` : badge.requirements}
                          </p>
                        </div>
                        {badge.earned && (
                          <CheckCircle2 className="h-5 w-5 text-success" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* How It Works */}
              <div className="bg-card rounded-2xl border p-6">
                <h3 className="font-semibold mb-4">How It Works</h3>
                <div className="space-y-4">
                  {[
                    { step: 1, title: 'Take Assessment', desc: 'Complete timed skill tests' },
                    { step: 2, title: 'Score 80%+', desc: 'Pass the verification threshold' },
                    { step: 3, title: 'Earn Badge', desc: 'Display on your profile' },
                    { step: 4, title: 'Stand Out', desc: 'Get noticed by employers' },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-3">
                      <div className="h-8 w-8 rounded-full bg-accent/10 text-accent flex items-center justify-center text-sm font-semibold flex-shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl border border-accent/20 p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold">Pro Tips</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Verified skills get 3x more profile views</li>
                  <li>• Employers filter candidates by verified skills</li>
                  <li>• Badges expire after 1 year - stay current!</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SkillVerification;
