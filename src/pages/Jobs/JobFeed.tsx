import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Layout } from '@/components/layout/Layout';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/hooks/use-toast';
import { allJobs, type Job } from '@/lib/mock-data';
import {
  Search, MapPin, Briefcase, Clock, DollarSign, Building2, Bookmark,
  Filter, ChevronDown, Sparkles, Users, TrendingUp
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

export const JobFeed = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [savedJobs, setSavedJobs] = useLocalStorage<string[]>('saved_jobs', []);
  const [visibleCount, setVisibleCount] = useState(6);
  const [sortBy, setSortBy] = useState('relevance');

  const toggleSaveJob = (e: React.MouseEvent, jobId: string) => {
    e.preventDefault();
    e.stopPropagation();
    const wasSaved = savedJobs.includes(jobId);
    setSavedJobs((prev: string[]) =>
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
    toast({ title: wasSaved ? 'Job removed from saved' : 'Job saved!' });
  };

  const filteredJobs = useMemo(() => {
    let jobs = allJobs.filter(job => {
      if (searchQuery && !job.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !job.company.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !job.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))) {
        return false;
      }
      if (locationFilter && locationFilter !== 'all' && !job.location.toLowerCase().includes(locationFilter.toLowerCase())) return false;
      if (typeFilter && typeFilter !== 'all' && job.type.toLowerCase() !== typeFilter.toLowerCase()) return false;
      return true;
    });

    // Smart sorting algorithm
    if (sortBy === 'relevance' && searchQuery) {
      jobs = jobs.sort((a, b) => {
        const aScore = a.skills.filter(s => s.toLowerCase().includes(searchQuery.toLowerCase())).length * 2
          + (a.title.toLowerCase().includes(searchQuery.toLowerCase()) ? 3 : 0)
          + (a.isHot ? 1 : 0) + (a.isNew ? 1 : 0);
        const bScore = b.skills.filter(s => s.toLowerCase().includes(searchQuery.toLowerCase())).length * 2
          + (b.title.toLowerCase().includes(searchQuery.toLowerCase()) ? 3 : 0)
          + (b.isHot ? 1 : 0) + (b.isNew ? 1 : 0);
        return bScore - aScore;
      });
    } else if (sortBy === 'salary') {
      jobs = jobs.sort((a, b) => {
        const aNum = parseInt(a.salary.replace(/[^0-9]/g, '')) || 0;
        const bNum = parseInt(b.salary.replace(/[^0-9]/g, '')) || 0;
        return bNum - aNum;
      });
    }
    return jobs;
  }, [searchQuery, locationFilter, typeFilter, sortBy]);

  const visibleJobs = filteredJobs.slice(0, visibleCount);
  const hasMore = visibleCount < filteredJobs.length;

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 6, filteredJobs.length));
  };

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        <div className="bg-card border-b sticky top-16 z-40">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Job title, company, or skills" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-10 h-12" />
              </div>
              <div className="flex gap-2 flex-wrap">
                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger className="w-[160px] h-12"><MapPin className="h-4 w-4 mr-2 text-muted-foreground" /><SelectValue placeholder="Location" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="remote">Remote</SelectItem>
                    <SelectItem value="san francisco">San Francisco</SelectItem>
                    <SelectItem value="new york">New York</SelectItem>
                    <SelectItem value="seattle">Seattle</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[160px] h-12"><Clock className="h-4 w-4 mr-2 text-muted-foreground" /><SelectValue placeholder="Job Type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="full-time">Full-time</SelectItem>
                    <SelectItem value="part-time">Part-time</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="internship">Internship</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold mb-1">Recommended Jobs</h1>
              <p className="text-muted-foreground">
                <Sparkles className="h-4 w-4 inline mr-1 text-accent" />
                {filteredJobs.length} jobs matched {searchQuery && `for "${searchQuery}"`}
              </p>
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]"><SelectValue placeholder="Sort by" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Most Relevant</SelectItem>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="salary">Highest Salary</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4">
            {visibleJobs.map(job => (
              <Link key={job.id} to={`/jobs/${job.id}`}>
                <div className="bg-card rounded-xl border p-6 hover:shadow-lg hover:border-accent/30 transition-all duration-300 group">
                  <div className="flex gap-4">
                    <div className="hidden sm:flex h-14 w-14 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 items-center justify-center flex-shrink-0">
                      <Building2 className="h-7 w-7 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg group-hover:text-accent transition-colors">{job.title}</h3>
                            {job.isNew && <Badge variant="secondary" className="bg-accent/10 text-accent border-0">New</Badge>}
                            {job.isHot && <Badge variant="secondary" className="bg-destructive/10 text-destructive border-0"><TrendingUp className="h-3 w-3 mr-1" />Hot</Badge>}
                          </div>
                          <p className="text-muted-foreground">{job.company}</p>
                        </div>
                        <Button variant="ghost" size="icon" className={cn("flex-shrink-0", savedJobs.includes(job.id) && "text-accent")} onClick={e => toggleSaveJob(e, job.id)}>
                          <Bookmark className={cn("h-5 w-5", savedJobs.includes(job.id) && "fill-current")} />
                        </Button>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{job.location}</span>
                        <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" />{job.type}</span>
                        <span className="flex items-center gap-1"><DollarSign className="h-4 w-4" />{job.salary}</span>
                        <span className="flex items-center gap-1"><Users className="h-4 w-4" />{job.applicants} applicants</span>
                      </div>
                      <p className="text-muted-foreground mt-3 line-clamp-2">{job.description}</p>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {job.skills.slice(0, 4).map((skill, i) => <span key={i} className="skill-badge text-xs">{skill}</span>)}
                        {job.skills.length > 4 && <span className="text-xs text-muted-foreground">+{job.skills.length - 4} more</span>}
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t">
                        <span className="text-sm text-muted-foreground"><Clock className="h-4 w-4 inline mr-1" />Posted {job.posted}</span>
                        <Button variant="gradient" size="sm" onClick={e => { e.preventDefault(); }}>Apply with Common Application</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {hasMore && (
            <div className="text-center mt-8">
              <Button variant="outline" size="lg" onClick={loadMore}>
                Load More Jobs ({filteredJobs.length - visibleCount} remaining)
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default JobFeed;
