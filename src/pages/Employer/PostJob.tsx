import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Layout } from '@/components/layout/Layout';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Briefcase,
  GraduationCap,
  TrendingUp,
  Users,
  Code2,
  Plus,
  X,
  CheckCircle2
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface JobTypeOption {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

const jobTypes: JobTypeOption[] = [
  {
    id: 'internship',
    title: 'Internship / Fresher',
    description: 'Entry-level positions for students and recent graduates',
    icon: GraduationCap,
  },
  {
    id: 'early-career',
    title: 'Early Career',
    description: '1-3 years of experience required',
    icon: TrendingUp,
  },
  {
    id: 'mid-level',
    title: 'Mid-Level',
    description: '3-5 years of experience required',
    icon: Briefcase,
  },
  {
    id: 'senior',
    title: 'Senior / Executive',
    description: '5+ years of experience, leadership roles',
    icon: Users,
  },
  {
    id: 'freelance',
    title: 'Freelance / Contract',
    description: 'Project-based or temporary positions',
    icon: Code2,
  },
];

export const PostJob = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedJobType, setSelectedJobType] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState('');
  const [location, setLocation] = useState('');
  const [workType, setWorkType] = useState('');
  const [salaryMin, setSalaryMin] = useState('');
  const [salaryMax, setSalaryMax] = useState('');
  const [description, setDescription] = useState('');
  const [responsibilities, setResponsibilities] = useState('');
  const [requirements, setRequirements] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState('');
  const [hiringTimeline, setHiringTimeline] = useState('');

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    navigate('/employer/dashboard');
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">What type of role are you hiring for?</h2>
              <p className="text-muted-foreground">
                This helps us show your job to the right candidates
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {jobTypes.map((type) => {
                const Icon = type.icon;
                const isSelected = selectedJobType === type.id;

                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedJobType(type.id)}
                    className={cn(
                      "role-card text-left",
                      isSelected && "ring-2 ring-accent border-accent"
                    )}
                  >
                    {isSelected && (
                      <div className="absolute top-4 right-4">
                        <CheckCircle2 className="h-5 w-5 text-accent" />
                      </div>
                    )}
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{type.title}</h3>
                        <p className="text-sm text-muted-foreground">{type.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="title">Job Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., Senior Frontend Developer"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Select value={department} onValueChange={setDepartment}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="engineering">Engineering</SelectItem>
                    <SelectItem value="design">Design</SelectItem>
                    <SelectItem value="product">Product</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="operations">Operations</SelectItem>
                    <SelectItem value="hr">Human Resources</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  placeholder="e.g., San Francisco, CA or Remote"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label>Work Type *</Label>
                <Select value={workType} onValueChange={setWorkType}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select work type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="onsite">On-site</SelectItem>
                    <SelectItem value="remote">Remote</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2">
                <Label>Salary Range (Annual, USD)</Label>
                <div className="grid grid-cols-2 gap-4 mt-2">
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
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor="description">Job Description *</Label>
                <span className="ai-badge">
                  <Sparkles className="h-3 w-3" />
                  AI-enhanced
                </span>
              </div>
              <Textarea
                id="description"
                placeholder="Describe the role, team, and what makes this opportunity exciting..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[150px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="responsibilities">Key Responsibilities</Label>
              <Textarea
                id="responsibilities"
                placeholder="List the main responsibilities (one per line)..."
                value={responsibilities}
                onChange={(e) => setResponsibilities(e.target.value)}
                className="min-h-[120px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="requirements">Requirements</Label>
              <Textarea
                id="requirements"
                placeholder="List the required qualifications (one per line)..."
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                className="min-h-[120px]"
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <Label>Required Skills</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Add a skill (e.g., React, Python, Leadership)"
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
                    {skill}
                    <button
                      onClick={() => removeSkill(skill)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity ml-1"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>

              {skills.length === 0 && (
                <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
                  <Code2 className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>Add skills to find the best candidates</p>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label>Hiring Timeline</Label>
              <Select value={hiringTimeline} onValueChange={setHiringTimeline}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="When do you need to hire?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="urgent">Urgently (within 2 weeks)</SelectItem>
                  <SelectItem value="soon">Soon (within 1 month)</SelectItem>
                  <SelectItem value="flexible">Flexible (1-3 months)</SelectItem>
                  <SelectItem value="planning">Just planning ahead</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const totalSteps = 4;

  return (
    <Layout showFooter={false}>
      <div className="min-h-[calc(100vh-4rem)] py-8 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Back Button */}
          <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Post a New Job</h1>
            <p className="text-muted-foreground">
              Step {step} of {totalSteps}
            </p>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {Array.from({ length: totalSteps }).map((_, index) => (
              <div
                key={index}
                className={cn(
                  "flex-1 h-2 rounded-full transition-colors",
                  index < step ? "bg-accent" : "bg-muted"
                )}
              />
            ))}
          </div>

          {/* Form */}
          <div className="bg-card rounded-2xl border p-8 mb-8">
            {renderStep()}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>

            {step === totalSteps ? (
              <Button
                variant="gradient"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Publishing...' : 'Publish Job'}
                <CheckCircle2 className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button
                variant="gradient"
                onClick={() => setStep(step + 1)}
                disabled={step === 1 && !selectedJobType}
              >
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

export default PostJob;
