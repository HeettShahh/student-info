import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/hooks/use-toast';
import { mockCommunities, type Community } from '@/lib/mock-data';
import { getCommunityRecommendations } from '@/lib/recommendation-engine';
import {
  Search, Plus, Users, MessageCircle, Sparkles, Globe, Lock,
  LogOut, Share2, Copy, ArrowLeft, Settings, MoreHorizontal
} from 'lucide-react';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter
} from '@/components/ui/dialog';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

export const Communities = () => {
  const { toast } = useToast();
  const [communities, setCommunities] = useLocalStorage('communities', mockCommunities);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('discover');
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const [newCommunity, setNewCommunity] = useState({
    name: '', description: '', purpose: '', topics: '', isPublic: true,
  });

  const userSkills = ['React', 'TypeScript', 'JavaScript', 'Node.js'];
  const recommendations = getCommunityRecommendations(
    userSkills, ['Career', 'AI'],
    communities.filter(c => !c.isJoined).map(c => ({ id: c.id, tags: c.tags, name: c.name }))
  );

  const joinCommunity = (id: string) => {
    setCommunities((prev: Community[]) =>
      prev.map(c => c.id === id ? { ...c, isJoined: true, memberCount: c.memberCount + 1 } : c)
    );
    toast({ title: 'Joined community!' });
  };

  const leaveCommunity = (id: string) => {
    setCommunities((prev: Community[]) =>
      prev.map(c => c.id === id ? { ...c, isJoined: false, memberCount: c.memberCount - 1 } : c)
    );
    toast({ title: 'Left community' });
  };

  const createCommunityHandler = () => {
    const community: Community = {
      id: Date.now().toString(),
      name: newCommunity.name,
      description: newCommunity.description,
      purpose: newCommunity.purpose,
      topics: newCommunity.topics.split(',').map(t => t.trim()).filter(Boolean),
      tags: newCommunity.topics.split(',').map(t => t.trim()).filter(Boolean),
      memberCount: 1,
      postCount: 0,
      avatar: newCommunity.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
      isJoined: true,
      createdBy: 'You',
      createdAt: new Date().toISOString().split('T')[0],
      isPublic: newCommunity.isPublic,
    };
    setCommunities((prev: Community[]) => [community, ...prev]);
    setCreateOpen(false);
    setNewCommunity({ name: '', description: '', purpose: '', topics: '', isPublic: true });
    toast({ title: 'Community created!', description: `${community.name} is now live.` });
  };

  const copyInviteLink = (community: Community) => {
    navigator.clipboard.writeText(`${window.location.origin}/communities/${community.id}`);
    toast({ title: 'Link copied!', description: 'Share this link to invite people.' });
  };

  const filtered = communities.filter(c =>
    !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const myCommunities = filtered.filter(c => c.isJoined);
  const discoverCommunities = filtered.filter(c => !c.isJoined);

  // Sort discover by recommendation score
  const recommendedIds = new Set(recommendations.slice(0, 3).map(r => r.id));
  const sortedDiscover = [
    ...discoverCommunities.filter(c => recommendedIds.has(c.id)),
    ...discoverCommunities.filter(c => !recommendedIds.has(c.id)),
  ];

  if (selectedCommunity) {
    return (
      <Layout>
        <div className="bg-muted/30 min-h-screen">
          <div className="container mx-auto px-4 py-8 max-w-4xl">
            <Button variant="ghost" className="mb-4" onClick={() => setSelectedCommunity(null)}>
              <ArrowLeft className="h-4 w-4 mr-2" /> Back to Communities
            </Button>
            <div className="bg-card rounded-2xl border overflow-hidden">
              <div className="h-32 bg-gradient-to-r from-primary via-primary/80 to-accent" />
              <div className="p-8">
                <div className="flex items-start gap-4 -mt-20 mb-6">
                  <Avatar className="h-20 w-20 border-4 border-background shadow-xl">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-xl">
                      {selectedCommunity.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="pt-10 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h1 className="text-2xl font-bold">{selectedCommunity.name}</h1>
                      {selectedCommunity.isPublic ? <Globe className="h-4 w-4 text-muted-foreground" /> : <Lock className="h-4 w-4 text-muted-foreground" />}
                    </div>
                    <p className="text-muted-foreground">{selectedCommunity.memberCount.toLocaleString()} members • {selectedCommunity.postCount.toLocaleString()} posts</p>
                  </div>
                  <div className="pt-10 flex gap-2">
                    {selectedCommunity.isJoined ? (
                      <>
                        <Button variant="outline" onClick={() => copyInviteLink(selectedCommunity)}>
                          <Share2 className="h-4 w-4 mr-2" /> Invite
                        </Button>
                        <Button variant="outline" className="text-destructive" onClick={() => { leaveCommunity(selectedCommunity.id); setSelectedCommunity(null); }}>
                          <LogOut className="h-4 w-4 mr-2" /> Leave
                        </Button>
                      </>
                    ) : (
                      <Button variant="gradient" onClick={() => joinCommunity(selectedCommunity.id)}>
                        <Plus className="h-4 w-4 mr-2" /> Join
                      </Button>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">About</h3>
                    <p className="text-muted-foreground">{selectedCommunity.description}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Purpose & Objective</h3>
                    <p className="text-muted-foreground">{selectedCommunity.purpose}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Topics</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCommunity.topics.map(topic => (
                        <Badge key={topic} variant="secondary">{topic}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCommunity.tags.map(tag => (
                        <span key={tag} className="skill-badge text-xs">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Created by {selectedCommunity.createdBy} on {selectedCommunity.createdAt}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-1">Communities</h1>
              <p className="text-muted-foreground">Connect with professionals who share your interests</p>
            </div>
            <Dialog open={createOpen} onOpenChange={setCreateOpen}>
              <DialogTrigger asChild>
                <Button variant="gradient"><Plus className="h-4 w-4 mr-2" /> Create Community</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Create a Community</DialogTitle></DialogHeader>
                <div className="space-y-4">
                  <div><Label>Name</Label><Input value={newCommunity.name} onChange={e => setNewCommunity({ ...newCommunity, name: e.target.value })} placeholder="e.g., React Developers" /></div>
                  <div><Label>Description</Label><Textarea value={newCommunity.description} onChange={e => setNewCommunity({ ...newCommunity, description: e.target.value })} placeholder="What is this community about?" /></div>
                  <div><Label>Purpose & Objective</Label><Textarea value={newCommunity.purpose} onChange={e => setNewCommunity({ ...newCommunity, purpose: e.target.value })} placeholder="What do members gain from joining?" /></div>
                  <div><Label>Topics (comma-separated)</Label><Input value={newCommunity.topics} onChange={e => setNewCommunity({ ...newCommunity, topics: e.target.value })} placeholder="React, Frontend, JavaScript" /></div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setNewCommunity({ ...newCommunity, isPublic: true })}
                      className={cn("flex items-center gap-2 px-4 py-2 rounded-lg border", newCommunity.isPublic ? 'border-accent bg-accent/10' : '')}
                    >
                      <Globe className="h-4 w-4" /> Public
                    </button>
                    <button
                      onClick={() => setNewCommunity({ ...newCommunity, isPublic: false })}
                      className={cn("flex items-center gap-2 px-4 py-2 rounded-lg border", !newCommunity.isPublic ? 'border-accent bg-accent/10' : '')}
                    >
                      <Lock className="h-4 w-4" /> Private
                    </button>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="gradient" onClick={createCommunityHandler} disabled={!newCommunity.name || !newCommunity.description}>
                    Create Community
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search communities..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-10 h-12" />
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6">
              <TabsTrigger value="discover">Discover</TabsTrigger>
              <TabsTrigger value="my">My Communities ({myCommunities.length})</TabsTrigger>
              <TabsTrigger value="recommended">
                <Sparkles className="h-4 w-4 mr-1" /> AI Recommended
              </TabsTrigger>
            </TabsList>

            <TabsContent value="discover">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedDiscover.map(community => (
                  <CommunityCard key={community.id} community={community} onJoin={joinCommunity} onLeave={leaveCommunity} onView={setSelectedCommunity} onCopyLink={copyInviteLink} isRecommended={recommendedIds.has(community.id)} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="my">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myCommunities.map(community => (
                  <CommunityCard key={community.id} community={community} onJoin={joinCommunity} onLeave={leaveCommunity} onView={setSelectedCommunity} onCopyLink={copyInviteLink} />
                ))}
                {myCommunities.length === 0 && (
                  <div className="col-span-full text-center py-12">
                    <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                    <p className="text-muted-foreground">You haven't joined any communities yet</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="recommended">
              <div className="mb-4 p-4 rounded-lg bg-accent/5 border border-accent/20">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="h-4 w-4 text-accent" />
                  <span className="font-medium text-sm">AI-Powered Recommendations</span>
                </div>
                <p className="text-xs text-muted-foreground">Based on your skills: {userSkills.join(', ')}</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map(rec => {
                  const community = communities.find(c => c.id === rec.id);
                  if (!community) return null;
                  return (
                    <CommunityCard key={community.id} community={community} onJoin={joinCommunity} onLeave={leaveCommunity} onView={setSelectedCommunity} onCopyLink={copyInviteLink} isRecommended matchReasons={rec.reasons} />
                  );
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

function CommunityCard({ community, onJoin, onLeave, onView, onCopyLink, isRecommended, matchReasons }: {
  community: Community; onJoin: (id: string) => void; onLeave: (id: string) => void;
  onView: (c: Community) => void; onCopyLink: (c: Community) => void;
  isRecommended?: boolean; matchReasons?: string[];
}) {
  return (
    <div className={cn("bg-card rounded-2xl border p-6 hover:shadow-lg transition-all", isRecommended && "border-accent/30")}>
      {isRecommended && (
        <div className="flex items-center gap-1 mb-3">
          <Sparkles className="h-3 w-3 text-accent" />
          <span className="text-xs text-accent font-medium">Recommended for you</span>
        </div>
      )}
      <div className="flex items-start gap-3 mb-4">
        <Avatar className="h-12 w-12 cursor-pointer" onClick={() => onView(community)}>
          <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">
            {community.avatar}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <h3 className="font-semibold truncate cursor-pointer hover:text-accent" onClick={() => onView(community)}>{community.name}</h3>
            {community.isPublic ? <Globe className="h-3 w-3 text-muted-foreground flex-shrink-0" /> : <Lock className="h-3 w-3 text-muted-foreground flex-shrink-0" />}
          </div>
          <p className="text-xs text-muted-foreground">{community.memberCount.toLocaleString()} members</p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onView(community)}>View Details</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onCopyLink(community)}><Copy className="h-4 w-4 mr-2" /> Copy Link</DropdownMenuItem>
            {community.isJoined && (
              <DropdownMenuItem className="text-destructive" onClick={() => onLeave(community.id)}>
                <LogOut className="h-4 w-4 mr-2" /> Leave
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{community.description}</p>
      <div className="flex flex-wrap gap-1 mb-4">
        {community.tags.slice(0, 3).map(tag => (
          <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
        ))}
        {community.tags.length > 3 && <span className="text-xs text-muted-foreground">+{community.tags.length - 3}</span>}
      </div>
      {matchReasons && matchReasons.length > 0 && (
        <p className="text-xs text-accent mb-3">{matchReasons[0]}</p>
      )}
      {community.isJoined ? (
        <Button variant="outline" className="w-full" onClick={() => onView(community)}>
          <MessageCircle className="h-4 w-4 mr-2" /> Open
        </Button>
      ) : (
        <Button variant="gradient" className="w-full" onClick={() => onJoin(community.id)}>
          <Plus className="h-4 w-4 mr-2" /> Join Community
        </Button>
      )}
    </div>
  );
}

export default Communities;
