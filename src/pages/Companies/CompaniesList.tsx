import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Building2,
  MapPin,
  Users,
  Briefcase,
  Star,
  TrendingUp,
  Globe,
  Filter,
  ChevronRight,
  CheckCircle2,
  Clock
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  description: string;
  location: string;
  size: string;
  rating: number;
  reviews: number;
  openJobs: number;
  responseTime: string;
  verified: boolean;
  featured?: boolean;
  benefits: string[];
}

const mockCompanies: Company[] = [
  {
    id: 'techcorp',
    name: 'TechCorp Inc.',
    logo: 'TC',
    industry: 'Technology',
    description: 'Leading technology company building innovative solutions for enterprise customers worldwide.',
    location: 'San Francisco, CA',
    size: '5,000-10,000',
    rating: 4.5,
    reviews: 1234,
    openJobs: 45,
    responseTime: '< 24 hours',
    verified: true,
    featured: true,
    benefits: ['Remote Work', 'Health Insurance', '401k Match'],
  },
  {
    id: 'designhub',
    name: 'DesignHub',
    logo: 'DH',
    industry: 'Design',
    description: 'Award-winning design agency creating beautiful digital experiences for global brands.',
    location: 'New York, NY',
    size: '500-1,000',
    rating: 4.8,
    reviews: 567,
    openJobs: 12,
    responseTime: '< 48 hours',
    verified: true,
    benefits: ['Unlimited PTO', 'Creative Freedom', 'Learning Budget'],
  },
  {
    id: 'cloudscale',
    name: 'CloudScale',
    logo: 'CS',
    industry: 'Cloud Computing',
    description: 'Cloud infrastructure company helping businesses scale their operations efficiently.',
    location: 'Seattle, WA',
    size: '1,000-5,000',
    rating: 4.3,
    reviews: 892,
    openJobs: 28,
    responseTime: '< 24 hours',
    verified: true,
    featured: true,
    benefits: ['Stock Options', 'Remote First', 'Parental Leave'],
  },
  {
    id: 'ailabs',
    name: 'AI Labs',
    logo: 'AL',
    industry: 'Artificial Intelligence',
    description: 'Cutting-edge AI research lab pushing the boundaries of machine learning and AI.',
    location: 'Boston, MA',
    size: '100-500',
    rating: 4.7,
    reviews: 234,
    openJobs: 8,
    responseTime: '< 72 hours',
    verified: true,
    benefits: ['Research Focus', 'Conference Attendance', 'Publish Papers'],
  },
  {
    id: 'fintech',
    name: 'FinTech Solutions',
    logo: 'FS',
    industry: 'Financial Technology',
    description: 'Innovative fintech startup revolutionizing digital payments and banking.',
    location: 'Austin, TX',
    size: '100-500',
    rating: 4.4,
    reviews: 156,
    openJobs: 15,
    responseTime: '< 48 hours',
    verified: false,
    benefits: ['Equity Package', 'Fast Growth', 'Mentorship'],
  },
  {
    id: 'healthplus',
    name: 'HealthPlus',
    logo: 'HP',
    industry: 'Healthcare',
    description: 'Digital health platform improving patient outcomes through technology.',
    location: 'Chicago, IL',
    size: '500-1,000',
    rating: 4.2,
    reviews: 345,
    openJobs: 22,
    responseTime: '< 24 hours',
    verified: true,
    benefits: ['Mission Driven', 'Health Benefits', 'Flexible Hours'],
  },
];

const industries = [
  'All Industries',
  'Technology',
  'Design',
  'Cloud Computing',
  'Artificial Intelligence',
  'Financial Technology',
  'Healthcare',
  'E-commerce',
  'Education',
];

export const CompaniesList = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [industryFilter, setIndustryFilter] = useState('all');
  const [sizeFilter, setSizeFilter] = useState('all');

  const filteredCompanies = mockCompanies.filter(company => {
    if (searchQuery && !company.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !company.industry.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (industryFilter !== 'all' && company.industry.toLowerCase() !== industryFilter.toLowerCase()) {
      return false;
    }
    return true;
  });

  const featuredCompanies = filteredCompanies.filter(c => c.featured);
  const regularCompanies = filteredCompanies.filter(c => !c.featured);

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary via-primary/90 to-accent text-white py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4">Discover Top Companies</h1>
            <p className="text-white/80 text-lg max-w-2xl mb-8">
              Explore thousands of companies hiring on CareerAI. Find your next employer based on culture, benefits, and reviews.
            </p>

            {/* Search */}
            <div className="flex flex-col md:flex-row gap-4 max-w-3xl">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search companies or industries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 bg-white text-foreground"
                />
              </div>
              <Select value={industryFilter} onValueChange={setIndustryFilter}>
                <SelectTrigger className="w-full md:w-[200px] h-12 bg-white text-foreground">
                  <SelectValue placeholder="Industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Industries</SelectItem>
                  {industries.slice(1).map((industry) => (
                    <SelectItem key={industry} value={industry.toLowerCase()}>{industry}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sizeFilter} onValueChange={setSizeFilter}>
                <SelectTrigger className="w-full md:w-[180px] h-12 bg-white text-foreground">
                  <SelectValue placeholder="Company Size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sizes</SelectItem>
                  <SelectItem value="small">1-100</SelectItem>
                  <SelectItem value="medium">100-1,000</SelectItem>
                  <SelectItem value="large">1,000+</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Featured Companies */}
          {featuredCompanies.length > 0 && (
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-6">
                <Star className="h-5 w-5 text-warning" />
                <h2 className="text-xl font-semibold">Featured Companies</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {featuredCompanies.map((company) => (
                  <Link key={company.id} to={`/companies/${company.id}`}>
                    <div className="bg-card rounded-2xl border p-6 hover:shadow-xl hover:border-accent/30 transition-all duration-300 group">
                      <div className="flex gap-4">
                        <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0 text-xl font-bold text-primary">
                          {company.logo}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg group-hover:text-accent transition-colors truncate">
                              {company.name}
                            </h3>
                            {company.verified && (
                              <CheckCircle2 className="h-4 w-4 text-accent flex-shrink-0" />
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                            <span>{company.industry}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {company.location}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                            {company.description}
                          </p>
                          <div className="flex items-center gap-4 text-sm">
                            <span className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-warning fill-warning" />
                              {company.rating} ({company.reviews} reviews)
                            </span>
                            <span className="flex items-center gap-1 text-accent font-medium">
                              <Briefcase className="h-4 w-4" />
                              {company.openJobs} open jobs
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {company.benefits.map((benefit, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {benefit}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* All Companies */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">All Companies</h2>
              <span className="text-muted-foreground">{filteredCompanies.length} companies</span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularCompanies.map((company) => (
                <Link key={company.id} to={`/companies/${company.id}`}>
                  <div className="bg-card rounded-xl border p-5 hover:shadow-lg hover:border-accent/30 transition-all duration-300 group h-full">
                    <div className="flex gap-4 mb-4">
                      <div className="h-14 w-14 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0 text-lg font-bold text-primary">
                        {company.logo}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold group-hover:text-accent transition-colors truncate">
                            {company.name}
                          </h3>
                          {company.verified && (
                            <CheckCircle2 className="h-4 w-4 text-accent flex-shrink-0" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{company.industry}</p>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                      {company.description}
                    </p>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-warning fill-warning" />
                        <span>{company.rating}</span>
                        <span className="text-muted-foreground">({company.reviews})</span>
                      </div>
                      <span className="text-accent font-medium">{company.openJobs} jobs</span>
                    </div>

                    <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>Responds {company.responseTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {filteredCompanies.length === 0 && (
            <div className="text-center py-12">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Building2 className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold mb-2">No companies found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default CompaniesList;
