import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Layout } from '@/components/layout/Layout';
import { useUser } from '@/contexts/UserContext';
import { Progress } from '@/components/ui/progress';
import { 
  User,
  MapPin,
  Briefcase,
  ArrowRight,
  Sparkles,
  Camera
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export const ProfileSetup = () => {
  const { updateProfile, selectedRole } = useUser();
  const navigate = useNavigate();
  
  const [fullName, setFullName] = useState('');
  const [headline, setHeadline] = useState('');
  const [location, setLocation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const progress = [fullName, headline, location].filter(Boolean).length * 33;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    updateProfile({
      fullName,
      headline,
      location,
      profileCompletion: 30,
    });
    
    navigate('/application/create');
    setIsLoading(false);
  };

  const getRoleSuggestion = () => {
    switch (selectedRole) {
      case 'student': return 'Computer Science Student | Aspiring Software Developer';
      case 'professional': return 'Senior Software Engineer | Tech Lead';
      case 'freelancer': return 'Freelance Full-Stack Developer | Available for Projects';
      case 'employer': return 'Talent Acquisition Manager | Hiring for Tech Roles';
      default: return 'Professional';
    }
  };

  return (
    <Layout showFooter={false}>
      <div className="min-h-[calc(100vh-4rem)] py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              <Sparkles className="h-4 w-4" />
              Step 3 of 3
            </div>
            <h1 className="text-3xl font-bold mb-2">Set up your profile</h1>
            <p className="text-muted-foreground">
              Let's create your professional identity
            </p>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">Profile completion</span>
              <span className="font-medium">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Form */}
          <div className="bg-card rounded-2xl border p-8">
            {/* Avatar Upload */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-2xl">
                    {fullName ? fullName.split(' ').map(n => n[0]).join('') : 'U'}
                  </AvatarFallback>
                </Avatar>
                <button className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-accent text-white flex items-center justify-center shadow-lg hover:bg-accent/90 transition-colors">
                  <Camera className="h-4 w-4" />
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="fullName"
                    placeholder="John Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="pl-10 h-12"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="headline">Professional Headline</Label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Textarea
                    id="headline"
                    placeholder={getRoleSuggestion()}
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    className="pl-10 min-h-[80px] resize-none"
                    required
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  This appears below your name on your profile
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="location"
                    placeholder="San Francisco, CA"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="pl-10 h-12"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="gradient"
                size="lg"
                className="w-full"
                disabled={isLoading || !fullName || !headline || !location}
              >
                {isLoading ? 'Setting up...' : 'Continue to Application'}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </form>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            You can always update your profile later
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default ProfileSetup;
