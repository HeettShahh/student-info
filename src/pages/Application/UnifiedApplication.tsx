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
  ArrowRight,
  ArrowLeft,
  Sparkles,
  User,
  GraduationCap,
  Briefcase,
  Code2,
  FolderOpen,
  Settings2,
  CheckCircle2,
  Plus,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const steps = [
  { id: 1, title: 'Personal Info', icon: User },
  { id: 2, title: 'Education', icon: GraduationCap },
  { id: 3, title: 'Experience', icon: Briefcase },
  { id: 4, title: 'Skills', icon: Code2 },
  { id: 5, title: 'Projects', icon: FolderOpen },
  { id: 6, title: 'Preferences', icon: Settings2 },
];

interface Skill {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

interface Education {
  institution: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
}

interface Experience {
  company: string;
  title: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

interface Project {
  name: string;
  description: string;
  url: string;
}

export const UnifiedApplication = () => {
  const { selectedRole, updateProfile } = useUser();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [github, setGithub] = useState('');
  const [summary, setSummary] = useState('');

  const [education, setEducation] = useState<Education[]>([
    { institution: '', degree: '', field: '', startYear: '', endYear: '' }
  ]);

  const [experience, setExperience] = useState<Experience[]>([
    { company: '', title: '', startDate: '', endDate: '', current: false, description: '' }
  ]);

  const [skills, setSkills] = useState<Skill[]>([]);
  const [newSkill, setNewSkill] = useState('');

  const [projects, setProjects] = useState<Project[]>([
    { name: '', description: '', url: '' }
  ]);

  const [workType, setWorkType] = useState('');
  const [availability, setAvailability] = useState('');
  const [salaryMin, setSalaryMin] = useState('');
  const [salaryMax, setSalaryMax] = useState('');
  const [remotePreference, setRemotePreference] = useState('');
  const [noticePeriod, setNoticePeriod] = useState('');

  const progress = (currentStep / steps.length) * 100;

  const addSkill = () => {
    if (newSkill.trim() && !skills.find(s => s.name.toLowerCase() === newSkill.toLowerCase())) {
      setSkills([...skills, { name: newSkill.trim(), level: 'intermediate' }]);
      setNewSkill('');
    }
  };

  const removeSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const addEducation = () => {
    setEducation([...education, { institution: '', degree: '', field: '', startYear: '', endYear: '' }]);
  };

  const addExperience = () => {
    setExperience([...experience, { company: '', title: '', startDate: '', endDate: '', current: false, description: '' }]);
  };

  const addProject = () => {
    setProjects([...projects, { name: '', description: '', url: '' }]);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    updateProfile({ profileCompletion: 100 });
    navigate('/jobs');
    setIsLoading(false);
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="ai-badge">
                <Sparkles className="h-3 w-3" />
                AI-assisted
              </span>
              <span className="text-sm text-muted-foreground">Some fields auto-filled from your profile</span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="website">Personal Website (Optional)</Label>
                <Input
                  id="website"
                  type="url"
                  placeholder="https://yourwebsite.com"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="linkedin">LinkedIn Profile</Label>
                <Input
                  id="linkedin"
                  placeholder="linkedin.com/in/yourprofile"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="github">GitHub Profile (Optional)</Label>
                <Input
                  id="github"
                  placeholder="github.com/yourusername"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  className="h-12"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="summary">Professional Summary</Label>
              <Textarea
                id="summary"
                placeholder="Write a brief summary about yourself, your experience, and career goals..."
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="min-h-[120px]"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            {selectedRole === 'student' && (
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 mb-6">
                <p className="text-sm text-accent">
                  <Sparkles className="h-4 w-4 inline mr-2" />
                  As a student, your education section is highlighted to employers.
                </p>
              </div>
            )}

            {education.map((edu, index) => (
              <div key={index} className="p-6 border rounded-xl bg-muted/30">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium">Education {index + 1}</h4>
                  {education.length > 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEducation(education.filter((_, i) => i !== index))}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Institution</Label>
                    <Input
                      placeholder="University/College name"
                      value={edu.institution}
                      onChange={(e) => {
                        const newEdu = [...education];
                        newEdu[index].institution = e.target.value;
                        setEducation(newEdu);
                      }}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Degree</Label>
                    <Select
                      value={edu.degree}
                      onValueChange={(value) => {
                        const newEdu = [...education];
                        newEdu[index].degree = value;
                        setEducation(newEdu);
                      }}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Select degree" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                        <SelectItem value="master">Master's Degree</SelectItem>
                        <SelectItem value="phd">Ph.D.</SelectItem>
                        <SelectItem value="associate">Associate Degree</SelectItem>
                        <SelectItem value="diploma">Diploma</SelectItem>
                        <SelectItem value="certificate">Certificate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Field of Study</Label>
                    <Input
                      placeholder="Computer Science"
                      value={edu.field}
                      onChange={(e) => {
                        const newEdu = [...education];
                        newEdu[index].field = e.target.value;
                        setEducation(newEdu);
                      }}
                      className="h-11"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Start Year</Label>
                      <Input
                        placeholder="2020"
                        value={edu.startYear}
                        onChange={(e) => {
                          const newEdu = [...education];
                          newEdu[index].startYear = e.target.value;
                          setEducation(newEdu);
                        }}
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>End Year</Label>
                      <Input
                        placeholder="2024"
                        value={edu.endYear}
                        onChange={(e) => {
                          const newEdu = [...education];
                          newEdu[index].endYear = e.target.value;
                          setEducation(newEdu);
                        }}
                        className="h-11"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Button variant="outline" onClick={addEducation} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Another Education
            </Button>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            {selectedRole === 'student' && (
              <div className="bg-muted/50 border rounded-lg p-4 mb-6">
                <p className="text-sm text-muted-foreground">
                  No work experience yet? That's okay! Add internships, part-time jobs, or skip this section.
                </p>
              </div>
            )}

            {experience.map((exp, index) => (
              <div key={index} className="p-6 border rounded-xl bg-muted/30">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium">Experience {index + 1}</h4>
                  {experience.length > 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setExperience(experience.filter((_, i) => i !== index))}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Company</Label>
                    <Input
                      placeholder="Company name"
                      value={exp.company}
                      onChange={(e) => {
                        const newExp = [...experience];
                        newExp[index].company = e.target.value;
                        setExperience(newExp);
                      }}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Job Title</Label>
                    <Input
                      placeholder="Software Engineer"
                      value={exp.title}
                      onChange={(e) => {
                        const newExp = [...experience];
                        newExp[index].title = e.target.value;
                        setExperience(newExp);
                      }}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Start Date</Label>
                    <Input
                      type="month"
                      value={exp.startDate}
                      onChange={(e) => {
                        const newExp = [...experience];
                        newExp[index].startDate = e.target.value;
                        setExperience(newExp);
                      }}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>End Date</Label>
                    <Input
                      type="month"
                      value={exp.endDate}
                      onChange={(e) => {
                        const newExp = [...experience];
                        newExp[index].endDate = e.target.value;
                        setExperience(newExp);
                      }}
                      className="h-11"
                      disabled={exp.current}
                      placeholder={exp.current ? 'Present' : ''}
                    />
                  </div>

                  <div className="md:col-span-2 space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      placeholder="Describe your responsibilities and achievements..."
                      value={exp.description}
                      onChange={(e) => {
                        const newExp = [...experience];
                        newExp[index].description = e.target.value;
                        setExperience(newExp);
                      }}
                      className="min-h-[100px]"
                    />
                  </div>
                </div>
              </div>
            ))}

            <Button variant="outline" onClick={addExperience} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Another Experience
            </Button>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="ai-badge">
                <Sparkles className="h-3 w-3" />
                AI-assisted
              </span>
              <span className="text-sm text-muted-foreground">Skills can be verified for trust badges</span>
            </div>

            <div className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Add a skill (e.g., JavaScript, Project Management)"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  className="h-12"
                />
                <Button onClick={addSkill} variant="gradient">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <div key={index} className="skill-badge group">
                    {skill.name}
                    <button
                      onClick={() => removeSkill(index)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity ml-1"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>

              {skills.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Code2 className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>Add your skills to help employers find you</p>
                </div>
              )}
            </div>

            <div className="bg-muted/50 rounded-lg p-4">
              <h4 className="font-medium mb-2">Suggested Skills</h4>
              <div className="flex flex-wrap gap-2">
                {['JavaScript', 'React', 'Python', 'SQL', 'Communication', 'Leadership'].map((skill) => (
                  <button
                    key={skill}
                    onClick={() => {
                      if (!skills.find(s => s.name === skill)) {
                        setSkills([...skills, { name: skill, level: 'intermediate' }]);
                      }
                    }}
                    className="px-3 py-1.5 rounded-full text-sm bg-background border hover:border-accent hover:text-accent transition-colors"
                    disabled={skills.some(s => s.name === skill)}
                  >
                    + {skill}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            {projects.map((project, index) => (
              <div key={index} className="p-6 border rounded-xl bg-muted/30">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium">Project {index + 1}</h4>
                  {projects.length > 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setProjects(projects.filter((_, i) => i !== index))}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Project Name</Label>
                    <Input
                      placeholder="My Awesome Project"
                      value={project.name}
                      onChange={(e) => {
                        const newProjects = [...projects];
                        newProjects[index].name = e.target.value;
                        setProjects(newProjects);
                      }}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      placeholder="Describe what the project does and your role..."
                      value={project.description}
                      onChange={(e) => {
                        const newProjects = [...projects];
                        newProjects[index].description = e.target.value;
                        setProjects(newProjects);
                      }}
                      className="min-h-[80px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Project URL (Optional)</Label>
                    <Input
                      placeholder="https://github.com/username/project"
                      value={project.url}
                      onChange={(e) => {
                        const newProjects = [...projects];
                        newProjects[index].url = e.target.value;
                        setProjects(newProjects);
                      }}
                      className="h-11"
                    />
                  </div>
                </div>
              </div>
            ))}

            <Button variant="outline" onClick={addProject} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Another Project
            </Button>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            {selectedRole === 'freelancer' && (
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 mb-6">
                <p className="text-sm text-accent">
                  <Sparkles className="h-4 w-4 inline mr-2" />
                  As a freelancer, your availability and rates are highlighted to clients.
                </p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Preferred Work Type</Label>
                <Select value={workType} onValueChange={setWorkType}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select work type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full-time">Full-time</SelectItem>
                    <SelectItem value="part-time">Part-time</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="freelance">Freelance</SelectItem>
                    <SelectItem value="internship">Internship</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Remote Preference</Label>
                <Select value={remotePreference} onValueChange={setRemotePreference}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select preference" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="remote">Remote Only</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                    <SelectItem value="onsite">On-site</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Availability</Label>
                <Select value={availability} onValueChange={setAvailability}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="When can you start?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="immediate">Immediately</SelectItem>
                    <SelectItem value="2-weeks">Within 2 weeks</SelectItem>
                    <SelectItem value="1-month">Within 1 month</SelectItem>
                    <SelectItem value="2-months">Within 2 months</SelectItem>
                    <SelectItem value="negotiable">Negotiable</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Notice Period</Label>
                <Select value={noticePeriod} onValueChange={setNoticePeriod}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Current notice period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No notice period</SelectItem>
                    <SelectItem value="1-week">1 week</SelectItem>
                    <SelectItem value="2-weeks">2 weeks</SelectItem>
                    <SelectItem value="1-month">1 month</SelectItem>
                    <SelectItem value="2-months">2 months</SelectItem>
                    <SelectItem value="3-months">3 months</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Salary Expectations (Annual, USD)</Label>
              <div className="grid grid-cols-2 gap-4">
                <Input
                  placeholder="Minimum"
                  value={salaryMin}
                  onChange={(e) => setSalaryMin(e.target.value)}
                  className="h-12"
                />
                <Input
                  placeholder="Maximum"
                  value={salaryMax}
                  onChange={(e) => setSalaryMax(e.target.value)}
                  className="h-12"
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Layout showFooter={false}>
      <div className="min-h-[calc(100vh-4rem)] py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Universal Application</h1>
            <p className="text-muted-foreground">
              Complete your application once, apply to thousands of jobs
            </p>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-sm mb-3">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2 mb-6" />

            {/* Step indicators */}
            <div className="flex justify-between">
              {steps.map((step) => {
                const Icon = step.icon;
                const isActive = step.id === currentStep;
                const isCompleted = step.id < currentStep;

                return (
                  <button
                    key={step.id}
                    onClick={() => setCurrentStep(step.id)}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div
                      className={cn(
                        "progress-step",
                        isActive && "active",
                        isCompleted && "completed",
                        !isActive && !isCompleted && "pending"
                      )}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        <Icon className="h-5 w-5" />
                      )}
                    </div>
                    <span className={cn(
                      "text-xs hidden md:block transition-colors",
                      isActive ? "text-foreground font-medium" : "text-muted-foreground"
                    )}>
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-card rounded-2xl border p-8 mb-8">
            <div className="flex items-center gap-3 mb-6">
              {(() => {
                const Icon = steps[currentStep - 1].icon;
                return <Icon className="h-6 w-6 text-accent" />;
              })()}
              <h2 className="text-xl font-semibold">{steps[currentStep - 1].title}</h2>
            </div>

            {renderStepContent()}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>

            {currentStep === steps.length ? (
              <Button
                variant="gradient"
                onClick={handleSubmit}
                disabled={isLoading}
              >
                {isLoading ? 'Submitting...' : 'Complete Application'}
                <CheckCircle2 className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button variant="gradient" onClick={nextStep}>
                Next Step
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default UnifiedApplication;
