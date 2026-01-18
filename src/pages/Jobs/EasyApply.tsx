import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { useUser } from '@/contexts/UserContext';
import {
  Sparkles,
  CheckCircle2,
  Edit2,
  ArrowLeft,
  Send,
  Building2,
  MapPin,
  Briefcase,
  DollarSign
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export const EasyApply = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useUser();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <Layout showFooter={false}>
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
          <div className="max-w-md text-center">
            <div className="h-20 w-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-10 w-10 text-success" />
            </div>
            <h1 className="text-3xl font-bold mb-4">Application Submitted!</h1>
            <p className="text-muted-foreground mb-8">
              Your application for Senior Frontend Developer at TechCorp Inc. has been successfully submitted.
            </p>
            <div className="space-y-3">
              <Button variant="gradient" onClick={() => navigate('/jobs')} className="w-full">
                Browse More Jobs
              </Button>
              <Button variant="outline" onClick={() => navigate('/applications')} className="w-full">
                View My Applications
              </Button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout showFooter={false}>
      <div className="min-h-[calc(100vh-4rem)] py-8 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Back Button */}
          <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Job Details
          </Button>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Review Your Application</h1>
            <p className="text-muted-foreground">
              Confirm your details before applying
            </p>
          </div>

          {/* Job Summary */}
          <div className="bg-card rounded-2xl border p-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <Building2 className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Senior Frontend Developer</h2>
                <p className="text-muted-foreground">TechCorp Inc.</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                San Francisco, CA
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="h-4 w-4" />
                Full-time
              </span>
              <span className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                $120K - $180K
              </span>
            </div>
          </div>

          {/* Application Preview */}
          <div className="bg-card rounded-2xl border p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Your Application</h3>
              <Button variant="outline" size="sm" onClick={() => navigate('/profile/edit')}>
                <Edit2 className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            </div>

            <div className="space-y-6">
              {/* Personal Info */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <h4 className="font-medium">Personal Information</h4>
                  <span className="ai-badge">
                    <Sparkles className="h-3 w-3" />
                    AI auto-filled
                  </span>
                </div>
                <div className="grid md:grid-cols-2 gap-4 p-4 rounded-lg bg-muted/50">
                  <div>
                    <p className="text-sm text-muted-foreground">Full Name</p>
                    <p className="font-medium">{user?.fullName || 'Alex Johnson'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{user?.email || 'alex@example.com'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">{user?.location || 'San Francisco, CA'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Experience */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <h4 className="font-medium">Experience</h4>
                  <span className="ai-badge">
                    <Sparkles className="h-3 w-3" />
                    AI auto-filled
                  </span>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium">Senior Software Engineer</p>
                      <p className="text-sm text-muted-foreground">Previous Corp Inc.</p>
                    </div>
                    <span className="text-sm text-muted-foreground">2020 - Present</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Led frontend development for enterprise applications, mentored junior developers, and implemented best practices.
                  </p>
                </div>
              </div>

              <Separator />

              {/* Skills */}
              <div>
                <h4 className="font-medium mb-3">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {['React', 'TypeScript', 'JavaScript', 'Node.js', 'GraphQL', 'CSS'].map((skill) => (
                    <span key={skill} className="skill-badge verified">
                      <CheckCircle2 className="h-3 w-3" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Submit */}
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-4">
                By submitting, you agree to share your profile information with TechCorp Inc.
              </p>
              <Button
                variant="gradient"
                size="xl"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="min-w-[200px]"
              >
                {isSubmitting ? (
                  <>Submitting...</>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" />
                    Confirm & Apply
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default EasyApply;
