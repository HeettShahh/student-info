import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { useUser, UserRole } from '@/contexts/UserContext';
import { 
  GraduationCap, 
  Briefcase, 
  Code2, 
  Building2,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface RoleOption {
  id: UserRole;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  features: string[];
}

const jobSeekerRoles: RoleOption[] = [
  {
    id: 'student',
    title: 'Student / Fresher',
    description: 'New to the workforce, looking for internships or entry-level positions.',
    icon: GraduationCap,
    color: 'text-role-student',
    bgColor: 'bg-role-student/10',
    features: ['Internship matching', 'Campus placement', 'Skill building'],
  },
  {
    id: 'professional',
    title: 'Experienced Professional',
    description: 'Have work experience and looking for career advancement opportunities.',
    icon: Briefcase,
    color: 'text-role-professional',
    bgColor: 'bg-role-professional/10',
    features: ['Senior roles', 'Executive positions', 'Career growth'],
  },
  {
    id: 'freelancer',
    title: 'Freelancer / Contractor',
    description: 'Independent professional seeking project-based or contract work.',
    icon: Code2,
    color: 'text-role-freelancer',
    bgColor: 'bg-role-freelancer/10',
    features: ['Contract jobs', 'Project work', 'Remote opportunities'],
  },
];

const employerRoles: RoleOption[] = [
  {
    id: 'employer',
    title: 'Employer / Recruiter',
    description: 'Hiring for your company or recruiting for clients.',
    icon: Building2,
    color: 'text-role-employer',
    bgColor: 'bg-role-employer/10',
    features: ['Post jobs', 'Access talent pool', 'AI matching'],
  },
];

export const RoleSelection = () => {
  const [searchParams] = useSearchParams();
  const isEmployer = searchParams.get('type') === 'employer';
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const { setSelectedRole: setContextRole } = useUser();
  const navigate = useNavigate();

  const roles = isEmployer ? employerRoles : jobSeekerRoles;

  const handleContinue = () => {
    if (selectedRole) {
      setContextRole(selectedRole);
      navigate('/signup');
    }
  };

  return (
    <Layout showFooter={false}>
      <div className="min-h-[calc(100vh-4rem)] flex flex-col">
        <div className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              <Sparkles className="h-4 w-4" />
              Step 1 of 3
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {isEmployer ? 'Welcome, Employer!' : 'Tell us about yourself'}
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              {isEmployer 
                ? 'Set up your employer account to start finding top talent.'
                : 'Select the option that best describes your current career stage.'
              }
            </p>
          </div>

          {/* Role Selection Cards */}
          <div className={cn(
            "grid gap-6 mb-12",
            isEmployer ? "max-w-md mx-auto" : "md:grid-cols-3"
          )}>
            {roles.map((role) => {
              const Icon = role.icon;
              const isSelected = selectedRole === role.id;
              
              return (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={cn(
                    "role-card text-left relative",
                    isSelected && "ring-2 ring-accent border-accent"
                  )}
                >
                  {isSelected && (
                    <div className="absolute top-4 right-4">
                      <CheckCircle2 className="h-6 w-6 text-accent" />
                    </div>
                  )}
                  
                  <div className={cn("h-14 w-14 rounded-xl flex items-center justify-center mb-5", role.bgColor)}>
                    <Icon className={cn("h-7 w-7", role.color)} />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2">{role.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{role.description}</p>
                  
                  <div className="space-y-2">
                    {role.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-success" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Toggle between job seeker and employer */}
          {!isEmployer && (
            <div className="text-center mb-8">
              <p className="text-muted-foreground mb-2">Looking to hire?</p>
              <Button 
                variant="link" 
                onClick={() => navigate('/role-selection?type=employer')}
                className="text-accent"
              >
                Continue as an Employer
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          )}

          {isEmployer && (
            <div className="text-center mb-8">
              <p className="text-muted-foreground mb-2">Looking for a job?</p>
              <Button 
                variant="link" 
                onClick={() => navigate('/role-selection')}
                className="text-accent"
              >
                Continue as a Job Seeker
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          )}

          {/* Continue Button */}
          <div className="flex justify-center">
            <Button
              variant="gradient"
              size="xl"
              disabled={!selectedRole}
              onClick={handleContinue}
              className="min-w-[200px]"
            >
              Continue
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RoleSelection;
