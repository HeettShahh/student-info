import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/hooks/use-toast';
import { allJobs } from '@/lib/mock-data';
import { getJobSimilarity } from '@/lib/recommendation-engine';
import {
  MapPin, Briefcase, Clock, DollarSign, Building2, Bookmark, Share2,
  CheckCircle2, Users, Globe, Calendar, Sparkles, ArrowLeft, ExternalLink, Copy, TrendingUp
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

export const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [savedJobs, setSavedJobs] = useLocalStorage<string[]>('saved_jobs', []);

  const job = allJobs.find(j => j.id === id) || allJobs[0];
  const isSaved = savedJobs.includes(job.id);

  const toggleSave = () => {
    setSavedJobs((prev: string[]) =>
      prev.includes(job.id) ? prev.filter(jid => jid !== job.id) : [...prev, job.id]
    );
    toast({ title: isSaved ? 'Removed from saved' : 'Job saved!' });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/jobs/${job.id}`);
    toast({ title: 'Link copied!' });
  };

  // Similar jobs using recommendation engine
  const similarJobs = useMemo(() => {
    const otherJobs = allJobs.filter(j => j.id !== job.id);
    const scores = getJobSimilarity(
      { title: job.title, skills: job.skills, description: job.description },
      otherJobs.map(j => ({ id: j.id, title: j.title, skills: j.skills, description: j.description }))
    );
    return scores.slice(0, 4).map(s => ({
      ...allJobs.find(j => j.id === s.id)!,
      matchReasons: s.reasons,
      matchScore: Math.round(s.score * 100),
    }));
  }, [job]);

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Jobs
          </Button>
        </div>

        <div className="container mx-auto px-4 pb-12">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Header */}
              <div className="bg-card rounded-2xl border p-8">
                <div className="flex items-start gap-4">
                  <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                    <Building2 className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h1 className="text-2xl font-bold">{job.title}</h1>
                      {job.isNew && <Badge variant="secondary" className="bg-accent/10 text-accent border-0">New</Badge>}
                    </div>
                    <p className="text-lg text-muted-foreground mb-4">{job.company}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{job.location}</span>
                      <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" />{job.type}</span>
                      <span className="flex items-center gap-1"><DollarSign className="h-4 w-4" />{job.salary}</span>
                      <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{job.experience}</span>
                    </div>
                  </div>
                </div>
                <Separator className="my-6" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Users className="h-4 w-4" />{job.applicants} applicants</span>
                    <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />Posted {job.posted}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={toggleSave} className={cn(isSaved && "text-accent")}>
                      <Bookmark className={cn("h-5 w-5", isSaved && "fill-current")} />
                    </Button>
                    <Button variant="outline" size="icon" onClick={handleShare}>
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-card rounded-2xl border p-8">
                <h2 className="text-xl font-semibold mb-4">About the Role</h2>
                <p className="text-muted-foreground whitespace-pre-line">{job.description}</p>

                {job.responsibilities && (
                  <>
                    <h3 className="text-lg font-semibold mt-8 mb-4">Responsibilities</h3>
                    <ul className="space-y-3">
                      {job.responsibilities.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {job.requirements && (
                  <>
                    <h3 className="text-lg font-semibold mt-8 mb-4">Requirements</h3>
                    <ul className="space-y-3">
                      {job.requirements.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {job.niceToHave && (
                  <>
                    <h3 className="text-lg font-semibold mt-8 mb-4">Nice to Have</h3>
                    <ul className="space-y-3">
                      {job.niceToHave.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Sparkles className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {job.benefits && (
                  <>
                    <h3 className="text-lg font-semibold mt-8 mb-4">Benefits</h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {job.benefits.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Similar Jobs */}
              <div className="bg-card rounded-2xl border p-8">
                <div className="flex items-center gap-2 mb-6">
                  <Sparkles className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-semibold">Similar Jobs</h2>
                  <Badge variant="secondary" className="text-xs">AI Matched</Badge>
                </div>
                <div className="space-y-4">
                  {similarJobs.map(sj => (
                    <Link key={sj.id} to={`/jobs/${sj.id}`}>
                      <div className="p-4 rounded-xl border hover:border-accent/30 hover:shadow-md transition-all group">
                        <div className="flex items-start gap-3">
                          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                            <Building2 className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium group-hover:text-accent transition-colors">{sj.title}</h4>
                              {sj.matchScore > 50 && (
                                <Badge variant="secondary" className="text-xs bg-accent/10 text-accent border-0">
                                  {sj.matchScore}% match
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{sj.company} • {sj.location}</p>
                            <p className="text-sm text-muted-foreground">{sj.salary}</p>
                            {sj.matchReasons.length > 0 && (
                              <p className="text-xs text-accent mt-1">{sj.matchReasons[0]}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl border p-6 sticky top-24">
                <div className="text-center mb-6">
                  <div className="text-2xl font-bold mb-1">{job.salary}</div>
                  <p className="text-sm text-muted-foreground">per year</p>
                </div>
                <Link to={`/jobs/${id}/apply`}>
                  <Button variant="gradient" size="lg" className="w-full mb-4">
                    <Sparkles className="mr-2 h-5 w-5" /> Apply with Common Application
                  </Button>
                </Link>
                <p className="text-xs text-center text-muted-foreground">Auto-filled with your profile data</p>
                <Separator className="my-6" />
                <div className="space-y-4">
                  <h4 className="font-medium">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, i) => <span key={i} className="skill-badge text-xs">{skill}</span>)}
                  </div>
                </div>
              </div>

              {job.companyInfo && (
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
                  {job.companyDescription && (
                    <p className="text-sm text-muted-foreground mb-4">{job.companyDescription.slice(0, 150)}...</p>
                  )}
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2"><Users className="h-4 w-4 text-muted-foreground" /><span>{job.companyInfo.size}</span></div>
                    <div className="flex items-center gap-2"><Calendar className="h-4 w-4 text-muted-foreground" /><span>Founded {job.companyInfo.founded}</span></div>
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <span className="text-accent">{job.companyInfo.website}</span>
                    </div>
                  </div>
                  <Link to={`/companies/techcorp`}>
                    <Button variant="outline" className="w-full mt-4">View Company Profile</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default JobDetails;
