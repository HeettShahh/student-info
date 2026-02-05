import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Filter,
  Building2,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  MessageSquare,
  ChevronRight,
  Briefcase,
  Eye,
  MoreHorizontal
} from 'lucide-react';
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
import { cn } from '@/lib/utils';

type ApplicationStatus = 'pending' | 'reviewing' | 'interview' | 'offer' | 'rejected' | 'withdrawn';

interface Application {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  appliedDate: string;
  status: ApplicationStatus;
  lastUpdate: string;
  nextStep?: string;
  interviewDate?: string;
}

const mockApplications: Application[] = [
  {
    id: '1',
    jobTitle: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$120K - $180K',
    appliedDate: '2 days ago',
    status: 'interview',
    lastUpdate: '1 hour ago',
    nextStep: 'Technical Interview',
    interviewDate: 'Tomorrow, 2:00 PM',
  },
  {
    id: '2',
    jobTitle: 'Product Designer',
    company: 'DesignHub',
    location: 'Remote',
    type: 'Full-time',
    salary: '$90K - $130K',
    appliedDate: '5 days ago',
    status: 'reviewing',
    lastUpdate: '3 hours ago',
  },
  {
    id: '3',
    jobTitle: 'Backend Engineer',
    company: 'CloudScale',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$130K - $170K',
    appliedDate: '1 week ago',
    status: 'pending',
    lastUpdate: '1 week ago',
  },
  {
    id: '4',
    jobTitle: 'Data Science Intern',
    company: 'AI Labs',
    location: 'Boston, MA',
    type: 'Internship',
    salary: '$30/hr',
    appliedDate: '2 weeks ago',
    status: 'offer',
    lastUpdate: '2 days ago',
    nextStep: 'Review offer details',
  },
  {
    id: '5',
    jobTitle: 'DevOps Engineer',
    company: 'FastDeploy',
    location: 'Austin, TX',
    type: 'Contract',
    salary: '$80/hr',
    appliedDate: '2 weeks ago',
    status: 'rejected',
    lastUpdate: '5 days ago',
  },
  {
    id: '6',
    jobTitle: 'Mobile Developer',
    company: 'AppVenture',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$110K - $150K',
    appliedDate: '3 weeks ago',
    status: 'withdrawn',
    lastUpdate: '1 week ago',
  },
];

const statusConfig: Record<ApplicationStatus, { label: string; color: string; icon: React.ElementType }> = {
  pending: { label: 'Pending Review', color: 'bg-muted text-muted-foreground', icon: Clock },
  reviewing: { label: 'Under Review', color: 'bg-warning/10 text-warning', icon: Eye },
  interview: { label: 'Interview', color: 'bg-accent/10 text-accent', icon: MessageSquare },
  offer: { label: 'Offer Received', color: 'bg-success/10 text-success', icon: CheckCircle2 },
  rejected: { label: 'Not Selected', color: 'bg-destructive/10 text-destructive', icon: XCircle },
  withdrawn: { label: 'Withdrawn', color: 'bg-muted text-muted-foreground', icon: AlertCircle },
};

const stats = [
  { label: 'Total Applications', value: 6, icon: Briefcase },
  { label: 'In Progress', value: 3, icon: Clock },
  { label: 'Interviews', value: 1, icon: MessageSquare },
  { label: 'Offers', value: 1, icon: CheckCircle2 },
];

export const ApplicationsTracker = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredApplications = mockApplications.filter(app => {
    if (searchQuery && !app.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !app.company.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (statusFilter !== 'all' && app.status !== statusFilter) {
      return false;
    }
    return true;
  });

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">My Applications</h1>
            <p className="text-muted-foreground">
              Track and manage all your job applications in one place
            </p>
          </div>

          {/* Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-card rounded-xl border p-5">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search applications..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="reviewing">Under Review</SelectItem>
                <SelectItem value="interview">Interview</SelectItem>
                <SelectItem value="offer">Offer</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="withdrawn">Withdrawn</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Applications List */}
          <div className="space-y-4">
            {filteredApplications.map((app) => {
              const status = statusConfig[app.status];
              const StatusIcon = status.icon;

              return (
                <div key={app.id} className="bg-card rounded-xl border p-6 hover:shadow-lg transition-shadow">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex gap-4">
                      <div className="h-14 w-14 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                        <Building2 className="h-7 w-7 text-primary" />
                      </div>

                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-semibold text-lg">{app.jobTitle}</h3>
                          <Badge className={cn("border-0", status.color)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {status.label}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground">{app.company}</p>

                        <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {app.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Briefcase className="h-4 w-4" />
                            {app.type}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            Applied {app.appliedDate}
                          </span>
                        </div>

                        {app.nextStep && (
                          <div className="mt-3 p-3 rounded-lg bg-accent/5 border border-accent/20">
                            <div className="flex items-center gap-2 text-sm">
                              <CheckCircle2 className="h-4 w-4 text-accent" />
                              <span className="font-medium text-accent">Next: {app.nextStep}</span>
                              {app.interviewDate && (
                                <span className="text-muted-foreground">• {app.interviewDate}</span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 lg:flex-col lg:items-end">
                      <span className="text-sm text-muted-foreground">
                        Updated {app.lastUpdate}
                      </span>
                      <div className="flex items-center gap-2">
                        {app.status === 'rejected' && (
                          <Link to={`/applications/${app.id}/feedback`}>
                            <Button variant="outline" size="sm">
                              View Feedback
                            </Button>
                          </Link>
                        )}
                        {app.status === 'offer' && (
                          <Button variant="gradient" size="sm">
                            Review Offer
                          </Button>
                        )}
                        {app.status === 'interview' && (
                          <Link to="/messages">
                            <Button variant="gradient" size="sm">
                              <MessageSquare className="h-4 w-4 mr-2" />
                              Messages
                            </Button>
                          </Link>
                        )}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-5 w-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Job Details</DropdownMenuItem>
                            <DropdownMenuItem>View Company</DropdownMenuItem>
                            {app.status !== 'withdrawn' && app.status !== 'rejected' && (
                              <DropdownMenuItem className="text-destructive">
                                Withdraw Application
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredApplications.length === 0 && (
            <div className="text-center py-12">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Briefcase className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold mb-2">No applications found</h3>
              <p className="text-muted-foreground mb-4">Start applying to jobs to track them here</p>
              <Link to="/jobs">
                <Button variant="gradient">
                  Browse Jobs
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default ApplicationsTracker;
