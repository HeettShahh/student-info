import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Layout } from '@/components/layout/Layout';
import { useUser } from '@/contexts/UserContext';
import {
  Search,
  MapPin,
  Briefcase,
  Clock,
  DollarSign,
  Building2,
  Bookmark,
  Filter,
  ChevronDown,
  Sparkles,
  Users,
  TrendingUp
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  type: string;
  salary: string;
  experience: string;
  posted: string;
  description: string;
  skills: string[];
  applicants: number;
  isHot?: boolean;
  isNew?: boolean;
}

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$120K - $180K',
    experience: '5+ years',
    posted: '2 hours ago',
    description: 'We are looking for a Senior Frontend Developer to join our team and help build the next generation of our product...',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
    applicants: 45,
    isNew: true,
    isHot: true,
  },
  {
    id: '2',
    title: 'Product Designer',
    company: 'DesignHub',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$90K - $130K',
    experience: '3+ years',
    posted: '5 hours ago',
    description: 'Join our design team to create beautiful and intuitive user experiences for millions of users...',
    skills: ['Figma', 'UI/UX', 'Design Systems', 'Prototyping'],
    applicants: 78,
    isNew: true,
  },
  {
    id: '3',
    title: 'Backend Engineer',
    company: 'CloudScale',
    location: 'Remote',
    type: 'Full-time',
    salary: '$130K - $170K',
    experience: '4+ years',
    posted: '1 day ago',
    description: 'Build scalable backend systems that power our cloud infrastructure serving millions of requests...',
    skills: ['Python', 'AWS', 'Kubernetes', 'PostgreSQL'],
    applicants: 62,
  },
  {
    id: '4',
    title: 'Data Science Intern',
    company: 'AI Labs',
    location: 'Boston, MA',
    type: 'Internship',
    salary: '$30/hr',
    experience: '0-1 years',
    posted: '2 days ago',
    description: 'Great opportunity for students to learn and apply machine learning in real-world projects...',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL'],
    applicants: 156,
    isHot: true,
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    company: 'FastDeploy',
    location: 'Austin, TX',
    type: 'Contract',
    salary: '$80/hr',
    experience: '3+ years',
    posted: '3 days ago',
    description: 'Help us automate and improve our deployment pipeline with modern DevOps practices...',
    skills: ['Docker', 'CI/CD', 'Terraform', 'Linux'],
    applicants: 34,
  },
  {
    id: '6',
    title: 'Mobile Developer',
    company: 'AppVenture',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$110K - $150K',
    experience: '3+ years',
    posted: '4 days ago',
    description: 'Build cross-platform mobile applications that delight millions of users worldwide...',
    skills: ['React Native', 'iOS', 'Android', 'JavaScript'],
    applicants: 89,
  },
];

export const JobFeed = () => {
  const { selectedRole } = useUser();
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [experienceFilter, setExperienceFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [savedJobs, setSavedJobs] = useState<string[]>([]);

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const filteredJobs = mockJobs.filter(job => {
    if (searchQuery && !job.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !job.company.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (locationFilter && locationFilter !== 'all' && !job.location.toLowerCase().includes(locationFilter.toLowerCase())) {
      return false;
    }
    if (typeFilter && typeFilter !== 'all' && job.type.toLowerCase() !== typeFilter.toLowerCase()) {
      return false;
    }
    return true;
  });

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        {/* Search Header */}
        <div className="bg-card border-b sticky top-16 z-40">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Job title, company, or keywords"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>

              {/* Filters */}
              <div className="flex gap-2 flex-wrap">
                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger className="w-[160px] h-12">
                    <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="remote">Remote</SelectItem>
                    <SelectItem value="san francisco">San Francisco</SelectItem>
                    <SelectItem value="new york">New York</SelectItem>
                    <SelectItem value="seattle">Seattle</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={experienceFilter} onValueChange={setExperienceFilter}>
                  <SelectTrigger className="w-[160px] h-12">
                    <Briefcase className="h-4 w-4 mr-2 text-muted-foreground" />
                    <SelectValue placeholder="Experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="entry">Entry Level</SelectItem>
                    <SelectItem value="mid">Mid Level</SelectItem>
                    <SelectItem value="senior">Senior Level</SelectItem>
                    <SelectItem value="executive">Executive</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[160px] h-12">
                    <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                    <SelectValue placeholder="Job Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="full-time">Full-time</SelectItem>
                    <SelectItem value="part-time">Part-time</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="internship">Internship</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" className="h-12">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold mb-1">Recommended Jobs</h1>
              <p className="text-muted-foreground">
                <Sparkles className="h-4 w-4 inline mr-1 text-accent" />
                {filteredJobs.length} jobs matched to your profile
              </p>
            </div>
            <Select defaultValue="relevance">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Most Relevant</SelectItem>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="salary">Highest Salary</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Job Cards */}
          <div className="grid gap-4">
            {filteredJobs.map((job) => (
              <Link key={job.id} to={`/jobs/${job.id}`}>
                <div className="bg-card rounded-xl border p-6 hover:shadow-lg hover:border-accent/30 transition-all duration-300 group">
                  <div className="flex gap-4">
                    {/* Company Logo */}
                    <div className="hidden sm:flex h-14 w-14 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 items-center justify-center flex-shrink-0">
                      <Building2 className="h-7 w-7 text-primary" />
                    </div>

                    {/* Job Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg group-hover:text-accent transition-colors">
                              {job.title}
                            </h3>
                            {job.isNew && (
                              <Badge variant="secondary" className="bg-accent/10 text-accent border-0">
                                New
                              </Badge>
                            )}
                            {job.isHot && (
                              <Badge variant="secondary" className="bg-destructive/10 text-destructive border-0">
                                <TrendingUp className="h-3 w-3 mr-1" />
                                Hot
                              </Badge>
                            )}
                          </div>
                          <p className="text-muted-foreground">{job.company}</p>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          className={cn(
                            "flex-shrink-0",
                            savedJobs.includes(job.id) && "text-accent"
                          )}
                          onClick={(e) => {
                            e.preventDefault();
                            toggleSaveJob(job.id);
                          }}
                        >
                          <Bookmark className={cn(
                            "h-5 w-5",
                            savedJobs.includes(job.id) && "fill-current"
                          )} />
                        </Button>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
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
                          <Users className="h-4 w-4" />
                          {job.applicants} applicants
                        </span>
                      </div>

                      <p className="text-muted-foreground mt-3 line-clamp-2">
                        {job.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-4">
                        {job.skills.slice(0, 4).map((skill, index) => (
                          <span key={index} className="skill-badge text-xs">
                            {skill}
                          </span>
                        ))}
                        {job.skills.length > 4 && (
                          <span className="text-xs text-muted-foreground">
                            +{job.skills.length - 4} more
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-4 border-t">
                        <span className="text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 inline mr-1" />
                          Posted {job.posted}
                        </span>
                        <Button variant="gradient" size="sm">
                          Apply with Common Application
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-8">
            <Button variant="outline" size="lg">
              Load More Jobs
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default JobFeed;
