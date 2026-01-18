import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { 
  Briefcase, 
  Users, 
  Sparkles, 
  Shield, 
  TrendingUp, 
  CheckCircle2,
  ArrowRight,
  Building2,
  GraduationCap,
  Code2,
  Target
} from 'lucide-react';

const stats = [
  { value: '10M+', label: 'Active Users' },
  { value: '500K+', label: 'Jobs Posted' },
  { value: '50K+', label: 'Companies' },
  { value: '95%', label: 'Success Rate' },
];

const features = [
  {
    icon: Sparkles,
    title: 'AI-Powered Matching',
    description: 'Our AI analyzes your profile and preferences to find the perfect job matches.',
  },
  {
    icon: Shield,
    title: 'Verified Skills',
    description: 'Stand out with skill badges verified through assessments and certifications.',
  },
  {
    icon: Target,
    title: 'One Application',
    description: 'Apply to thousands of jobs with a single, unified application form.',
  },
  {
    icon: TrendingUp,
    title: 'Career Insights',
    description: 'Get personalized recommendations to grow your career trajectory.',
  },
];

const testimonials = [
  {
    quote: "CareerAI helped me land my dream job at a top tech company. The unified application saved me hours!",
    author: "Sarah Chen",
    role: "Software Engineer at TechCorp",
    avatar: "SC",
  },
  {
    quote: "As a recruiter, finding qualified candidates has never been easier. The AI matching is incredibly accurate.",
    author: "Michael Rodriguez",
    role: "HR Director at InnovateCo",
    avatar: "MR",
  },
  {
    quote: "The skill verification feature gave me credibility as a freelancer. My client inquiries doubled!",
    author: "Emily Watson",
    role: "Freelance Designer",
    avatar: "EW",
  },
];

export const Landing = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 hero-gradient opacity-95" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 animate-fade-in">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-white/90">AI-Powered Career Platform</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-slide-up">
              Your Career Journey,
              <span className="block mt-2 bg-gradient-to-r from-white via-accent/80 to-accent bg-clip-text text-transparent">
                Powered by AI
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
              One unified application. Thousands of opportunities. 
              Let AI match you with your perfect career path.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Link to="/role-selection">
                <Button variant="heroOutline" size="xl" className="w-full sm:w-auto group">
                  I'm a Job Seeker
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/role-selection?type=employer">
                <Button variant="hero" size="xl" className="w-full sm:w-auto bg-white text-primary hover:bg-white/90">
                  I'm an Employer
                  <Building2 className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Wave Decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto fill-background">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <span className="text-gradient">CareerAI</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're revolutionizing the way talent meets opportunity with cutting-edge AI technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group p-6 rounded-2xl bg-card border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Everyone Section */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Everyone</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether you're starting out or scaling your team, CareerAI adapts to your needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="role-card group">
              <div className="h-12 w-12 rounded-lg bg-role-student/10 flex items-center justify-center mb-4">
                <GraduationCap className="h-6 w-6 text-role-student" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Students & Freshers</h3>
              <p className="text-sm text-muted-foreground">
                Launch your career with AI-guided job matching and skill development.
              </p>
            </div>

            <div className="role-card group">
              <div className="h-12 w-12 rounded-lg bg-role-professional/10 flex items-center justify-center mb-4">
                <Briefcase className="h-6 w-6 text-role-professional" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Professionals</h3>
              <p className="text-sm text-muted-foreground">
                Advance your career with personalized insights and premium opportunities.
              </p>
            </div>

            <div className="role-card group">
              <div className="h-12 w-12 rounded-lg bg-role-freelancer/10 flex items-center justify-center mb-4">
                <Code2 className="h-6 w-6 text-role-freelancer" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Freelancers</h3>
              <p className="text-sm text-muted-foreground">
                Find contract work and build your portfolio with verified clients.
              </p>
            </div>

            <div className="role-card group">
              <div className="h-12 w-12 rounded-lg bg-role-employer/10 flex items-center justify-center mb-4">
                <Building2 className="h-6 w-6 text-role-employer" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Employers</h3>
              <p className="text-sm text-muted-foreground">
                Access top talent with AI-powered candidate matching and insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Application Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
                <Target className="h-4 w-4" />
                Core Feature
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                One Application,<br />
                <span className="text-gradient">Unlimited Possibilities</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Fill out your unified application once and apply to thousands of jobs instantly. 
                Our AI auto-fills and optimizes your application for each position.
              </p>
              
              <ul className="space-y-4">
                {[
                  'Single form for all job applications',
                  'AI-powered auto-fill and optimization',
                  'Adaptive sections based on your role',
                  'Track all applications in one place',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link to="/role-selection">
                  <Button variant="gradient" size="lg">
                    Create Your Application
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="bg-card rounded-2xl border shadow-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Universal Application</h4>
                    <p className="text-sm text-muted-foreground">AI-Enhanced</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {['Personal Info', 'Education', 'Experience', 'Skills', 'Preferences'].map((step, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        index < 3 ? 'bg-success text-white' : 'bg-muted text-muted-foreground'
                      }`}>
                        {index < 3 ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
                      </div>
                      <span className={index < 3 ? 'text-foreground' : 'text-muted-foreground'}>{step}</span>
                      {index < 2 && (
                        <span className="ml-auto ai-badge">
                          <Sparkles className="h-3 w-3" />
                          AI-assisted
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 h-20 w-20 bg-accent/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 h-24 w-24 bg-primary/20 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by Thousands</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See what our users have to say about their CareerAI experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-card rounded-2xl p-8 border shadow-sm">
                <p className="text-lg mb-6 text-foreground/90">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-95" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Join millions of professionals and employers already using CareerAI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/role-selection">
              <Button variant="heroOutline" size="xl">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Landing;
