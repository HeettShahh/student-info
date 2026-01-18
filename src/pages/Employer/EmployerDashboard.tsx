import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Layout } from '@/components/layout/Layout';
import { useUser } from '@/contexts/UserContext';
import { Progress } from '@/components/ui/progress';
import {
  Plus,
  Users,
  Briefcase,
  Eye,
  MoreHorizontal,
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  Building2,
  DollarSign,
  BarChart3,
  FileText,
  Sparkles
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface JobPost {
  id: string;
  title: string;
  type: string;
  location: string;
  applicants: number;
  newApplicants: number;
  views: number;
  status: 'active' | 'paused' | 'closed';
  posted: string;
  matchScore?: number;
}

const mockJobs: JobPost[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    type: 'Full-time',
    location: 'San Francisco, CA',
    applicants: 45,
    newApplicants: 12,
    views: 1234,
    status: 'active',
    posted: '2 days ago',
    matchScore: 85,
  },
  {
    id: '2',
    title: 'Product Designer',
    type: 'Full-time',
    location: 'Remote',
    applicants: 78,
    newApplicants: 5,
    views: 2341,
    status: 'active',
    posted: '5 days ago',
    matchScore: 72,
  },
  {
    id: '3',
    title: 'Backend Engineer',
    type: 'Contract',
    location: 'New York, NY',
    applicants: 32,
    newApplicants: 0,
    views: 890,
    status: 'paused',
    posted: '1 week ago',
    matchScore: 68,
  },
  {
    id: '4',
    title: 'Data Science Intern',
    type: 'Internship',
    location: 'Boston, MA',
    applicants: 156,
    newApplicants: 23,
    views: 3456,
    status: 'active',
    posted: '3 days ago',
    matchScore: 91,
  },
];

const stats = [
  { label: 'Active Jobs', value: 4, icon: Briefcase, change: '+2 this month' },
  { label: 'Total Applicants', value: 311, icon: Users, change: '+45 this week' },
  { label: 'Profile Views', value: '8.2K', icon: Eye, change: '+12% vs last month' },
  { label: 'Avg. Response Time', value: '2.3h', icon: Clock, change: '-30min improved' },
];

export const EmployerDashboard = () => {
  const { user } = useUser();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredJobs = mockJobs.filter(job => {
    if (searchQuery && !job.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (statusFilter !== 'all' && job.status !== statusFilter) {
      return false;
    }
    return true;
  });

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        {/* Header */}
        <div className="bg-card border-b">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-1">Employer Dashboard</h1>
                <p className="text-muted-foreground">
                  Welcome back! Here's what's happening with your job posts.
                </p>
              </div>
              <Link to="/employer/post-job">
                <Button variant="gradient" size="lg">
                  <Plus className="mr-2 h-5 w-5" />
                  Post New Job
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-card rounded-xl border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <TrendingUp className="h-4 w-4 text-success" />
                  </div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                  <div className="text-xs text-success mt-2">{stat.change}</div>
                </div>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <Link to="/employer/post-job" className="bg-card rounded-xl border p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Post a Job</h3>
                  <p className="text-sm text-muted-foreground">Create a new listing</p>
                </div>
              </div>
            </Link>

            <Link to="/employer/candidates" className="bg-card rounded-xl border p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">View Candidates</h3>
                  <p className="text-sm text-muted-foreground">Browse applicants</p>
                </div>
              </div>
            </Link>

            <Link to="/employer/analytics" className="bg-card rounded-xl border p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Analytics</h3>
                  <p className="text-sm text-muted-foreground">View performance</p>
                </div>
              </div>
            </Link>
          </div>

          {/* Job Listings */}
          <div className="bg-card rounded-2xl border">
            <div className="p-6 border-b">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <h2 className="text-xl font-semibold">Your Job Posts</h2>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search jobs..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 w-[200px]"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="paused">Paused</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="divide-y">
              {filteredJobs.map((job) => (
                <div key={job.id} className="p-6 hover:bg-muted/30 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg">{job.title}</h3>
                        <Badge
                          variant="secondary"
                          className={
                            job.status === 'active'
                              ? 'bg-success/10 text-success'
                              : job.status === 'paused'
                              ? 'bg-warning/10 text-warning'
                              : 'bg-muted text-muted-foreground'
                          }
                        >
                          {job.status}
                        </Badge>
                        {job.newApplicants > 0 && (
                          <Badge className="bg-accent text-white">
                            {job.newApplicants} new
                          </Badge>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                        <span>{job.type}</span>
                        <span>•</span>
                        <span>{job.location}</span>
                        <span>•</span>
                        <span>Posted {job.posted}</span>
                      </div>

                      <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{job.applicants} applicants</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Eye className="h-4 w-4 text-muted-foreground" />
                          <span>{job.views} views</span>
                        </div>
                        {job.matchScore && (
                          <div className="flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-accent" />
                            <span className="text-accent">{job.matchScore}% match quality</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link to={`/employer/jobs/${job.id}/applicants`}>
                        <Button variant="outline" size="sm">
                          View Applicants
                        </Button>
                      </Link>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-5 w-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit Job</DropdownMenuItem>
                          <DropdownMenuItem>
                            {job.status === 'active' ? 'Pause Job' : 'Activate Job'}
                          </DropdownMenuItem>
                          <DropdownMenuItem>Duplicate</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Close Job
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default EmployerDashboard;
