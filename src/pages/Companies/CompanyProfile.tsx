import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { Progress } from '@/components/ui/progress';
import {
  Building2,
  MapPin,
  Users,
  Globe,
  Calendar,
  Star,
  Clock,
  CheckCircle2,
  Briefcase,
  TrendingUp,
  Shield,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const mockCompany = {
  id: '1',
  name: 'TechCorp Inc.',
  logo: '',
  tagline: 'Building the future of enterprise technology',
  description: `TechCorp is a leading technology company focused on building innovative solutions for the modern enterprise. With over 5,000 employees worldwide, we are committed to creating a diverse and inclusive workplace.

Founded in 2010, we have grown from a small startup to a global leader in enterprise software. Our products are used by millions of users across 50+ countries.

We believe in empowering our employees to do their best work through flexible work arrangements, continuous learning opportunities, and a culture of innovation.`,
  industry: 'Technology',
  size: '5,000-10,000 employees',
  founded: '2010',
  headquarters: 'San Francisco, CA',
  website: 'https://techcorp.example.com',
  linkedin: 'https://linkedin.com/company/techcorp',
  
  // Trust & Response Metrics
  trustScore: 92,
  responseRate: 94,
  avgResponseTime: '2.3 hours',
  interviewRate: 28,
  offerRate: 12,
  
  // Ratings
  overallRating: 4.2,
  ratings: {
    workLifeBalance: 4.1,
    compensation: 4.0,
    culture: 4.3,
    management: 3.9,
    careerGrowth: 4.4,
  },
  
  totalReviews: 342,
  recommendToFriend: 85,
};

const reviews = [
  {
    id: '1',
    title: 'Great place to grow your career',
    rating: 5,
    role: 'Software Engineer',
    status: 'Current Employee',
    date: '2024-01-15',
    pros: 'Excellent work-life balance, great benefits, smart colleagues, and lots of opportunities to learn new technologies.',
    cons: 'Sometimes projects can be slow to get approved. Decision making can be bureaucratic at times.',
    helpful: 45,
    notHelpful: 3,
  },
  {
    id: '2',
    title: 'Good company with room for improvement',
    rating: 4,
    role: 'Product Manager',
    status: 'Current Employee',
    date: '2024-01-10',
    pros: 'Competitive salary, flexible remote work policy, and a strong focus on employee wellbeing.',
    cons: 'Communication between teams could be better. Some processes are outdated.',
    helpful: 32,
    notHelpful: 5,
  },
  {
    id: '3',
    title: 'Solid experience overall',
    rating: 4,
    role: 'UX Designer',
    status: 'Former Employee',
    date: '2023-12-20',
    pros: 'Creative freedom, good design tools, supportive team environment.',
    cons: 'Limited advancement opportunities in some departments.',
    helpful: 28,
    notHelpful: 2,
  },
];

const openPositions = [
  { id: '1', title: 'Senior Frontend Developer', location: 'San Francisco, CA', type: 'Full-time', applicants: 45 },
  { id: '2', title: 'Product Designer', location: 'Remote', type: 'Full-time', applicants: 78 },
  { id: '3', title: 'Backend Engineer', location: 'New York, NY', type: 'Full-time', applicants: 32 },
];

const benefits = [
  'Health, dental, and vision insurance',
  'Unlimited PTO',
  '401(k) matching',
  'Remote-friendly work',
  'Professional development budget',
  'Parental leave',
];

const RatingBar = ({ label, value }: { label: string; value: number }) => (
  <div className="flex items-center gap-4">
    <span className="text-sm text-muted-foreground w-32">{label}</span>
    <div className="flex-1">
      <Progress value={value * 20} className="h-2" />
    </div>
    <span className="text-sm font-medium w-8">{value.toFixed(1)}</span>
  </div>
);

export const CompanyProfile = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews' | 'jobs'>('overview');

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        {/* Header */}
        <div className="bg-card border-b">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <Building2 className="h-10 w-10 text-primary" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold">{mockCompany.name}</h1>
                  <Badge className="bg-success/10 text-success border-0">
                    <Shield className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                </div>
                <p className="text-muted-foreground mb-3">{mockCompany.tagline}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {mockCompany.headquarters}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {mockCompany.size}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" />
                    {mockCompany.industry}
                  </span>
                  <a href={mockCompany.website} className="flex items-center gap-1 text-accent hover:underline">
                    <Globe className="h-4 w-4" />
                    Website
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline">Follow</Button>
                <Button variant="gradient">View Jobs</Button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mt-8 border-b -mb-px">
              {(['overview', 'reviews', 'jobs'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-4 py-3 text-sm font-medium border-b-2 transition-colors",
                    activeTab === tab
                      ? "border-accent text-accent"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  {tab === 'jobs' && (
                    <Badge variant="secondary" className="ml-2 text-xs">
                      {openPositions.length}
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {activeTab === 'overview' && (
                <>
                  {/* About */}
                  <div className="bg-card rounded-2xl border p-6">
                    <h2 className="text-xl font-semibold mb-4">About {mockCompany.name}</h2>
                    <p className="text-muted-foreground whitespace-pre-line">{mockCompany.description}</p>
                  </div>

                  {/* Benefits */}
                  <div className="bg-card rounded-2xl border p-6">
                    <h2 className="text-xl font-semibold mb-4">Benefits & Perks</h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                          <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0" />
                          <span className="text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="bg-card rounded-2xl border p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold">{review.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {review.role} • {review.status} • {review.date}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={cn(
                                "h-4 w-4",
                                i < review.rating ? "text-warning fill-warning" : "text-muted"
                              )}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3 mb-4">
                        <div>
                          <p className="text-sm font-medium text-success mb-1">Pros</p>
                          <p className="text-sm text-muted-foreground">{review.pros}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-destructive mb-1">Cons</p>
                          <p className="text-sm text-muted-foreground">{review.cons}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Was this helpful?</span>
                        <button className="flex items-center gap-1 hover:text-foreground">
                          <ThumbsUp className="h-4 w-4" />
                          {review.helpful}
                        </button>
                        <button className="flex items-center gap-1 hover:text-foreground">
                          <ThumbsDown className="h-4 w-4" />
                          {review.notHelpful}
                        </button>
                      </div>
                    </div>
                  ))}

                  <Button variant="outline" className="w-full">
                    Load More Reviews
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              )}

              {activeTab === 'jobs' && (
                <div className="space-y-4">
                  {openPositions.map((job) => (
                    <Link key={job.id} to={`/jobs/${job.id}`}>
                      <div className="bg-card rounded-xl border p-6 hover:shadow-lg hover:border-accent/30 transition-all">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-lg mb-1">{job.title}</h3>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                {job.location}
                              </span>
                              <span>{job.type}</span>
                              <span className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                {job.applicants} applicants
                              </span>
                            </div>
                          </div>
                          <Button variant="gradient" size="sm">Apply</Button>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Trust Score */}
              <div className="bg-card rounded-2xl border p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold">Trust Score</h3>
                </div>
                <div className="text-center mb-6">
                  <div className="text-5xl font-bold text-accent mb-1">{mockCompany.trustScore}</div>
                  <p className="text-sm text-muted-foreground">out of 100</p>
                </div>
                <div className="space-y-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <MessageSquare className="h-4 w-4" />
                      Response Rate
                    </span>
                    <span className="font-medium text-success">{mockCompany.responseRate}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      Avg. Response Time
                    </span>
                    <span className="font-medium">{mockCompany.avgResponseTime}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <TrendingUp className="h-4 w-4" />
                      Interview Rate
                    </span>
                    <span className="font-medium">{mockCompany.interviewRate}%</span>
                  </div>
                </div>
              </div>

              {/* Ratings */}
              <div className="bg-card rounded-2xl border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Ratings</h3>
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 text-warning fill-warning" />
                    <span className="font-bold">{mockCompany.overallRating}</span>
                    <span className="text-sm text-muted-foreground">({mockCompany.totalReviews})</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <RatingBar label="Work-Life Balance" value={mockCompany.ratings.workLifeBalance} />
                  <RatingBar label="Compensation" value={mockCompany.ratings.compensation} />
                  <RatingBar label="Culture" value={mockCompany.ratings.culture} />
                  <RatingBar label="Management" value={mockCompany.ratings.management} />
                  <RatingBar label="Career Growth" value={mockCompany.ratings.careerGrowth} />
                </div>
                <Separator className="my-4" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Recommend to a friend</span>
                  <span className="font-medium text-success">{mockCompany.recommendToFriend}%</span>
                </div>
              </div>

              {/* Company Info */}
              <div className="bg-card rounded-2xl border p-6">
                <h3 className="font-semibold mb-4">Company Info</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Founded {mockCompany.founded}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{mockCompany.size}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Briefcase className="h-4 w-4 text-muted-foreground" />
                    <span>{mockCompany.industry}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{mockCompany.headquarters}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CompanyProfile;
