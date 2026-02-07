import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/hooks/use-toast';
import {
  Camera, Plus, Trash2, Save, ArrowLeft, ExternalLink, GraduationCap,
  Briefcase, Award, Languages, Heart, BookOpen, FileText, Link2,
  Globe, Github, Linkedin, X
} from 'lucide-react';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter
} from '@/components/ui/dialog';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select';

interface ProfileSection {
  id: string;
  type: string;
  data: any;
}

const sectionTypes = [
  { value: 'education', label: 'Education', icon: GraduationCap },
  { value: 'position', label: 'Position / Experience', icon: Briefcase },
  { value: 'certification', label: 'License & Certification', icon: Award },
  { value: 'skill', label: 'Skill', icon: Award },
  { value: 'language', label: 'Language', icon: Languages },
  { value: 'volunteering', label: 'Volunteering', icon: Heart },
  { value: 'publication', label: 'Publication', icon: BookOpen },
  { value: 'patent', label: 'Patent', icon: FileText },
  { value: 'honor', label: 'Honor & Award', icon: Award },
  { value: 'organization', label: 'Organization', icon: Briefcase },
  { value: 'cause', label: 'Cause', icon: Heart },
  { value: 'break', label: 'Career Break', icon: Briefcase },
  { value: 'service', label: 'Service', icon: Briefcase },
  { value: 'recommendation', label: 'Recommendation', icon: FileText },
  { value: 'endorsement', label: 'Endorsement', icon: Award },
  { value: 'test_score', label: 'Test Score', icon: FileText },
];

const defaultProfile = {
  fullName: 'Alex Johnson',
  headline: 'Senior Software Engineer | React & TypeScript Expert',
  location: 'San Francisco, CA',
  email: 'alex@example.com',
  phone: '+1 (555) 123-4567',
  about: 'Passionate software engineer with 6+ years of experience building scalable web applications.',
  openToWork: true,
  openToWorkTypes: ['Full-time', 'Contract'],
  externalLinks: [
    { label: 'GitHub', url: 'https://github.com/alexjohnson', icon: 'github' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/alexjohnson', icon: 'linkedin' },
    { label: 'Portfolio', url: 'https://alexjohnson.dev', icon: 'globe' },
  ],
  sections: [
    {
      id: '1', type: 'position', data: {
        title: 'Senior Software Engineer', company: 'TechCorp Inc.', location: 'San Francisco, CA',
        startDate: '2021-01', endDate: '', current: true,
        description: 'Leading frontend development for enterprise applications.',
        skills: ['React', 'TypeScript', 'GraphQL'],
      }
    },
    {
      id: '2', type: 'position', data: {
        title: 'Software Engineer', company: 'StartupX', location: 'New York, NY',
        startDate: '2019-03', endDate: '2020-12', current: false,
        description: 'Built core product features serving 100K+ users.',
        skills: ['React', 'Node.js', 'MongoDB'],
      }
    },
    {
      id: '3', type: 'education', data: {
        institution: 'Stanford University', degree: "Bachelor's", field: 'Computer Science', year: '2017',
      }
    },
    {
      id: '4', type: 'certification', data: {
        name: 'AWS Certified Developer', issuer: 'Amazon', date: '2023', verified: true,
      }
    },
    {
      id: '5', type: 'skill', data: { name: 'React', level: 'Expert', endorsements: 42 }
    },
    {
      id: '6', type: 'language', data: { name: 'English', proficiency: 'Native' }
    },
  ] as ProfileSection[],
};

export const ProfileEdit = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [profile, setProfile] = useLocalStorage('user_profile', defaultProfile);
  const [addSectionType, setAddSectionType] = useState('');
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [newLink, setNewLink] = useState({ label: '', url: '', icon: 'globe' });
  const [linkDialogOpen, setLinkDialogOpen] = useState(false);
  const [newSectionData, setNewSectionData] = useState<any>({});

  const update = (field: string, value: any) => {
    setProfile((prev: typeof defaultProfile) => ({ ...prev, [field]: value }));
  };

  const addSection = () => {
    if (!addSectionType) return;
    const newSection: ProfileSection = {
      id: Date.now().toString(),
      type: addSectionType,
      data: newSectionData,
    };
    setProfile((prev: typeof defaultProfile) => ({ ...prev, sections: [...prev.sections, newSection] }));
    setAddDialogOpen(false);
    setNewSectionData({});
    setAddSectionType('');
    toast({ title: 'Section added', description: `${addSectionType} section added to your profile.` });
  };

  const removeSection = (id: string) => {
    setProfile((prev: typeof defaultProfile) => ({ ...prev, sections: prev.sections.filter((s: ProfileSection) => s.id !== id) }));
    toast({ title: 'Section removed' });
  };

  const addLink = () => {
    if (!newLink.label || !newLink.url) return;
    setProfile((prev: typeof defaultProfile) => ({ ...prev, externalLinks: [...prev.externalLinks, newLink] }));
    setNewLink({ label: '', url: '', icon: 'globe' });
    setLinkDialogOpen(false);
    toast({ title: 'Link added' });
  };

  const removeLink = (index: number) => {
    setProfile((prev: typeof defaultProfile) => ({
      ...prev,
      externalLinks: prev.externalLinks.filter((_: any, i: number) => i !== index),
    }));
  };

  const handleSave = () => {
    // Profile is already saved via useLocalStorage, just show confirmation
    toast({ title: 'Profile saved!', description: 'Your profile has been updated successfully.' });
    navigate('/profile');
  };

  const getLinkIcon = (icon: string) => {
    switch (icon) {
      case 'github': return <Github className="h-4 w-4" />;
      case 'linkedin': return <Linkedin className="h-4 w-4" />;
      default: return <Globe className="h-4 w-4" />;
    }
  };

  const renderSectionForm = () => {
    switch (addSectionType) {
      case 'education':
        return (
          <div className="space-y-3">
            <div><Label>Institution</Label><Input value={newSectionData.institution || ''} onChange={e => setNewSectionData({ ...newSectionData, institution: e.target.value })} /></div>
            <div><Label>Degree</Label><Input value={newSectionData.degree || ''} onChange={e => setNewSectionData({ ...newSectionData, degree: e.target.value })} /></div>
            <div><Label>Field of Study</Label><Input value={newSectionData.field || ''} onChange={e => setNewSectionData({ ...newSectionData, field: e.target.value })} /></div>
            <div><Label>Year</Label><Input value={newSectionData.year || ''} onChange={e => setNewSectionData({ ...newSectionData, year: e.target.value })} /></div>
          </div>
        );
      case 'position':
        return (
          <div className="space-y-3">
            <div><Label>Title</Label><Input value={newSectionData.title || ''} onChange={e => setNewSectionData({ ...newSectionData, title: e.target.value })} /></div>
            <div><Label>Company</Label><Input value={newSectionData.company || ''} onChange={e => setNewSectionData({ ...newSectionData, company: e.target.value })} /></div>
            <div><Label>Location</Label><Input value={newSectionData.location || ''} onChange={e => setNewSectionData({ ...newSectionData, location: e.target.value })} /></div>
            <div><Label>Description</Label><Textarea value={newSectionData.description || ''} onChange={e => setNewSectionData({ ...newSectionData, description: e.target.value })} /></div>
            <div className="flex items-center gap-2"><Switch checked={newSectionData.current || false} onCheckedChange={v => setNewSectionData({ ...newSectionData, current: v })} /><Label>Currently working here</Label></div>
          </div>
        );
      case 'certification':
        return (
          <div className="space-y-3">
            <div><Label>Certification Name</Label><Input value={newSectionData.name || ''} onChange={e => setNewSectionData({ ...newSectionData, name: e.target.value })} /></div>
            <div><Label>Issuing Organization</Label><Input value={newSectionData.issuer || ''} onChange={e => setNewSectionData({ ...newSectionData, issuer: e.target.value })} /></div>
            <div><Label>Date</Label><Input value={newSectionData.date || ''} onChange={e => setNewSectionData({ ...newSectionData, date: e.target.value })} /></div>
          </div>
        );
      case 'skill':
        return (
          <div className="space-y-3">
            <div><Label>Skill Name</Label><Input value={newSectionData.name || ''} onChange={e => setNewSectionData({ ...newSectionData, name: e.target.value })} /></div>
            <div><Label>Level</Label>
              <Select value={newSectionData.level || ''} onValueChange={v => setNewSectionData({ ...newSectionData, level: v })}>
                <SelectTrigger><SelectValue placeholder="Select level" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                  <SelectItem value="Expert">Expert</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );
      case 'language':
        return (
          <div className="space-y-3">
            <div><Label>Language</Label><Input value={newSectionData.name || ''} onChange={e => setNewSectionData({ ...newSectionData, name: e.target.value })} /></div>
            <div><Label>Proficiency</Label>
              <Select value={newSectionData.proficiency || ''} onValueChange={v => setNewSectionData({ ...newSectionData, proficiency: v })}>
                <SelectTrigger><SelectValue placeholder="Select proficiency" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Native">Native</SelectItem>
                  <SelectItem value="Fluent">Fluent</SelectItem>
                  <SelectItem value="Professional">Professional</SelectItem>
                  <SelectItem value="Conversational">Conversational</SelectItem>
                  <SelectItem value="Basic">Basic</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-3">
            <div><Label>Title / Name</Label><Input value={newSectionData.name || ''} onChange={e => setNewSectionData({ ...newSectionData, name: e.target.value })} /></div>
            <div><Label>Description</Label><Textarea value={newSectionData.description || ''} onChange={e => setNewSectionData({ ...newSectionData, description: e.target.value })} /></div>
            <div><Label>Date / Period</Label><Input value={newSectionData.date || ''} onChange={e => setNewSectionData({ ...newSectionData, date: e.target.value })} /></div>
          </div>
        );
    }
  };

  const renderSectionDisplay = (section: ProfileSection) => {
    const Icon = sectionTypes.find(s => s.value === section.type)?.icon || Briefcase;
    const label = sectionTypes.find(s => s.value === section.type)?.label || section.type;
    return (
      <div key={section.id} className="flex items-start gap-4 p-4 rounded-lg border bg-muted/30">
        <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
          <Icon className="h-5 w-5 text-accent" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="secondary" className="text-xs">{label}</Badge>
          </div>
          {section.type === 'position' && (
            <>
              <p className="font-medium">{section.data.title}</p>
              <p className="text-sm text-muted-foreground">{section.data.company} • {section.data.location}</p>
              {section.data.current && <Badge className="bg-success/10 text-success border-0 mt-1">Current</Badge>}
            </>
          )}
          {section.type === 'education' && (
            <>
              <p className="font-medium">{section.data.institution}</p>
              <p className="text-sm text-muted-foreground">{section.data.degree} in {section.data.field} • {section.data.year}</p>
            </>
          )}
          {section.type === 'certification' && (
            <>
              <p className="font-medium">{section.data.name}</p>
              <p className="text-sm text-muted-foreground">{section.data.issuer} • {section.data.date}</p>
            </>
          )}
          {section.type === 'skill' && (
            <p className="font-medium">{section.data.name} — {section.data.level}</p>
          )}
          {section.type === 'language' && (
            <p className="font-medium">{section.data.name} — {section.data.proficiency}</p>
          )}
          {!['position', 'education', 'certification', 'skill', 'language'].includes(section.type) && (
            <>
              <p className="font-medium">{section.data.name || section.data.title}</p>
              {section.data.description && <p className="text-sm text-muted-foreground">{section.data.description}</p>}
            </>
          )}
        </div>
        <Button variant="ghost" size="icon" onClick={() => removeSection(section.id)}>
          <Trash2 className="h-4 w-4 text-destructive" />
        </Button>
      </div>
    );
  };

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        <div className="container mx-auto px-4 py-8 max-w-3xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => navigate('/profile')}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Edit Profile</h1>
                <p className="text-muted-foreground text-sm">Changes are saved automatically</p>
              </div>
            </div>
            <Button variant="gradient" onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Save & View
            </Button>
          </div>

          <div className="space-y-6">
            {/* Avatar & Basic Info */}
            <div className="bg-card rounded-2xl border p-6">
              <div className="flex items-center gap-6 mb-6">
                <div className="relative">
                  <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-2xl">
                      {profile.fullName.split(' ').map((n: string) => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <button className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center shadow-lg">
                    <Camera className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex-1 space-y-3">
                  <div><Label>Full Name</Label><Input value={profile.fullName} onChange={e => update('fullName', e.target.value)} /></div>
                  <div><Label>Headline</Label><Input value={profile.headline} onChange={e => update('headline', e.target.value)} /></div>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div><Label>Location</Label><Input value={profile.location} onChange={e => update('location', e.target.value)} /></div>
                <div><Label>Email</Label><Input value={profile.email} onChange={e => update('email', e.target.value)} /></div>
                <div><Label>Phone</Label><Input value={profile.phone} onChange={e => update('phone', e.target.value)} /></div>
              </div>
            </div>

            {/* Open to Work */}
            <div className="bg-card rounded-2xl border p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold">Open to Work</h3>
                  <p className="text-sm text-muted-foreground">Let recruiters know you're available</p>
                </div>
                <Switch checked={profile.openToWork} onCheckedChange={v => update('openToWork', v)} />
              </div>
              {profile.openToWork && (
                <div className="flex flex-wrap gap-2">
                  {['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'].map(type => (
                    <button
                      key={type}
                      onClick={() => {
                        const types = profile.openToWorkTypes.includes(type)
                          ? profile.openToWorkTypes.filter((t: string) => t !== type)
                          : [...profile.openToWorkTypes, type];
                        update('openToWorkTypes', types);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                        profile.openToWorkTypes.includes(type)
                          ? 'bg-accent text-accent-foreground border-accent'
                          : 'bg-muted text-muted-foreground border-border hover:border-accent/50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* About */}
            <div className="bg-card rounded-2xl border p-6">
              <Label className="text-lg font-semibold mb-3 block">About</Label>
              <Textarea
                value={profile.about}
                onChange={e => update('about', e.target.value)}
                className="min-h-[120px]"
                placeholder="Tell people about yourself..."
              />
            </div>

            {/* External Links */}
            <div className="bg-card rounded-2xl border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">External Links</h3>
                <Dialog open={linkDialogOpen} onOpenChange={setLinkDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm"><Plus className="h-4 w-4 mr-1" /> Add Link</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader><DialogTitle>Add External Link</DialogTitle></DialogHeader>
                    <div className="space-y-3">
                      <div><Label>Label</Label><Input placeholder="e.g., GitHub, Figma, Portfolio" value={newLink.label} onChange={e => setNewLink({ ...newLink, label: e.target.value })} /></div>
                      <div><Label>URL</Label><Input placeholder="https://..." value={newLink.url} onChange={e => setNewLink({ ...newLink, url: e.target.value })} /></div>
                      <div><Label>Type</Label>
                        <Select value={newLink.icon} onValueChange={v => setNewLink({ ...newLink, icon: v })}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="github">GitHub</SelectItem>
                            <SelectItem value="linkedin">LinkedIn</SelectItem>
                            <SelectItem value="globe">Website / Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="gradient" onClick={addLink} disabled={!newLink.label || !newLink.url}>Add Link</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="space-y-2">
                {profile.externalLinks.map((link: any, i: number) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg border bg-muted/30">
                    {getLinkIcon(link.icon)}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{link.label}</p>
                      <p className="text-xs text-muted-foreground truncate">{link.url}</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => removeLink(i)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3">Add links to GitHub, Figma, Framer, Adobe, Canva, personal website, etc.</p>
            </div>

            {/* Resume Import */}
            <div className="bg-card rounded-2xl border p-6">
              <h3 className="font-semibold mb-3">Resume / CV</h3>
              <div className="border-2 border-dashed rounded-xl p-8 text-center">
                <FileText className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-3">Drag & drop your resume or click to upload</p>
                <Button variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Upload Resume (PDF, DOCX)
                </Button>
                <p className="text-xs text-muted-foreground mt-2">Your profile sections will be auto-populated from your resume</p>
              </div>
            </div>

            {/* Profile Sections */}
            <div className="bg-card rounded-2xl border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Profile Sections</h3>
                <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm"><Plus className="h-4 w-4 mr-1" /> Add Section</Button>
                  </DialogTrigger>
                  <DialogContent className="max-h-[80vh] overflow-y-auto">
                    <DialogHeader><DialogTitle>Add Section</DialogTitle></DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Section Type</Label>
                        <Select value={addSectionType} onValueChange={v => { setAddSectionType(v); setNewSectionData({}); }}>
                          <SelectTrigger><SelectValue placeholder="Choose section type" /></SelectTrigger>
                          <SelectContent>
                            {sectionTypes.map(st => (
                              <SelectItem key={st.value} value={st.value}>{st.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      {addSectionType && renderSectionForm()}
                    </div>
                    <DialogFooter>
                      <Button variant="gradient" onClick={addSection} disabled={!addSectionType}>Add to Profile</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="space-y-3">
                {profile.sections.map((section: ProfileSection) => renderSectionDisplay(section))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProfileEdit;
