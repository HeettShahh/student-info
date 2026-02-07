import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/hooks/use-toast';
import {
  Image, Video, FileText, Send, MessageCircle, Share2, Bookmark,
  MoreHorizontal, ThumbsUp, Sparkles, TrendingUp, Users, Target,
  Award, Briefcase, PartyPopper, CheckCircle2, Copy, X, File
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle
} from '@/components/ui/dialog';

interface Post {
  id: string;
  author: { name: string; headline: string; avatar: string; isVerified?: boolean };
  content: string;
  type: 'update' | 'achievement' | 'goal' | 'job' | 'article';
  timestamp: string;
  likes: number;
  comments: Comment[];
  shares: number;
  isLiked: boolean;
  isSaved: boolean;
  tags?: string[];
  attachments?: { type: string; name: string }[];
}

interface Comment {
  id: string;
  author: { name: string; avatar: string };
  content: string;
  timestamp: string;
  likes: number;
  isLiked: boolean;
  replies?: Comment[];
}

const initialPosts: Post[] = [
  {
    id: '1',
    author: { name: 'Sarah Chen', headline: 'Senior Software Engineer at TechCorp', avatar: 'SC', isVerified: true },
    content: "🎉 Excited to announce that I've just been promoted to Senior Software Engineer! It's been an incredible journey of growth over the past 2 years.\n\n#CareerGrowth #Engineering",
    type: 'achievement', timestamp: '2h ago', likes: 234, shares: 12, isLiked: false, isSaved: false,
    tags: ['React', 'TypeScript', 'Leadership'],
    comments: [
      { id: 'c1', author: { name: 'John Doe', avatar: 'JD' }, content: 'Congratulations! Well deserved! 🎉', timestamp: '1h ago', likes: 12, isLiked: false },
      { id: 'c2', author: { name: 'Jane Smith', avatar: 'JS' }, content: 'This is so inspiring! Thanks for sharing.', timestamp: '2h ago', likes: 8, isLiked: false },
    ],
  },
  {
    id: '2',
    author: { name: 'Michael Rodriguez', headline: 'Product Designer | UX Enthusiast', avatar: 'MR' },
    content: "Just completed my 30-day design challenge! 🎨 Each day, I designed a new UI component from scratch.\n\n1. Consistency is key\n2. Constraints breed creativity\n3. Feedback loops are invaluable",
    type: 'update', timestamp: '5h ago', likes: 156, shares: 8, isLiked: false, isSaved: false,
    comments: [],
  },
  {
    id: '3',
    author: { name: 'Emily Watson', headline: 'Career Coach', avatar: 'EW', isVerified: true },
    content: "Setting my Q1 goals:\n\n🎯 Help 50 professionals with resume reviews\n📚 Launch my new career coaching course\n💪 Speak at 3 industry events\n\nWhat are your professional goals this quarter? 👇",
    type: 'goal', timestamp: '8h ago', likes: 89, shares: 5, isLiked: false, isSaved: false,
    comments: [],
  },
  {
    id: '4',
    author: { name: 'David Kim', headline: 'Hiring Manager at CloudScale', avatar: 'DK' },
    content: "We're hiring! 🚀 Looking for Backend Engineers.\n\n• $130K-$170K\n• Remote-first\n• Unlimited PTO\n\nDM me or apply through CareerAI!",
    type: 'job', timestamp: '1d ago', likes: 67, shares: 45, isLiked: false, isSaved: false,
    tags: ['Hiring', 'Backend', 'Remote'],
    comments: [],
  },
  {
    id: '5',
    author: { name: 'Lisa Park', headline: 'Data Scientist | ML Researcher', avatar: 'LP' },
    content: "Just earned my AWS Machine Learning Specialty certification! 🏆\n\nKey study tips:\n- Hands-on practice with SageMaker\n- Understanding the ML pipeline end-to-end\n- Focus on real-world use cases",
    type: 'achievement', timestamp: '1d ago', likes: 198, shares: 15, isLiked: false, isSaved: false,
    comments: [],
  },
];

const trendingTopics = [
  { tag: '#TechCareers', posts: '2.3K posts' },
  { tag: '#RemoteWork', posts: '1.8K posts' },
  { tag: '#AIJobs', posts: '1.2K posts' },
  { tag: '#CareerGrowth', posts: '956 posts' },
  { tag: '#Hiring2024', posts: '834 posts' },
];

const suggestedConnections = [
  { name: 'Alex Johnson', headline: 'Software Engineer', avatar: 'AJ', mutual: 12, connected: false },
  { name: 'Maria Garcia', headline: 'Product Manager', avatar: 'MG', mutual: 8, connected: false },
  { name: 'Chris Lee', headline: 'UX Designer', avatar: 'CL', mutual: 5, connected: false },
];

export const NetworkFeed = () => {
  const { toast } = useToast();
  const [posts, setPosts] = useLocalStorage('network_posts', initialPosts);
  const [connections, setConnections] = useLocalStorage('connections', suggestedConnections);
  const [newPost, setNewPost] = useState('');
  const [postType, setPostType] = useState<Post['type']>('update');
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [shareDialogPost, setShareDialogPost] = useState<Post | null>(null);
  const [attachments, setAttachments] = useState<{ type: string; name: string }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCreatePost = () => {
    if (!newPost.trim()) return;
    const post: Post = {
      id: Date.now().toString(),
      author: { name: 'Alex Johnson', headline: 'Software Engineer', avatar: 'AJ', isVerified: true },
      content: newPost,
      type: postType,
      timestamp: 'Just now',
      likes: 0, shares: 0, isLiked: false, isSaved: false,
      comments: [],
      attachments: attachments.length > 0 ? attachments : undefined,
    };
    setPosts((prev: Post[]) => [post, ...prev]);
    setNewPost('');
    setAttachments([]);
    setPostType('update');
    toast({ title: 'Post published!' });
  };

  const handleLike = (postId: string) => {
    setPosts((prev: Post[]) => prev.map(post =>
      post.id === postId
        ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  const handleSave = (postId: string) => {
    setPosts((prev: Post[]) => prev.map(post =>
      post.id === postId ? { ...post, isSaved: !post.isSaved } : post
    ));
    toast({ title: posts.find(p => p.id === postId)?.isSaved ? 'Removed from saved' : 'Post saved!' });
  };

  const handleComment = (postId: string) => {
    const content = commentInputs[postId];
    if (!content?.trim()) return;
    const comment: Comment = {
      id: Date.now().toString(),
      author: { name: 'Alex Johnson', avatar: 'AJ' },
      content,
      timestamp: 'Just now',
      likes: 0,
      isLiked: false,
    };
    setPosts((prev: Post[]) => prev.map(post =>
      post.id === postId
        ? { ...post, comments: [...post.comments, comment] }
        : post
    ));
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  const handleLikeComment = (postId: string, commentId: string) => {
    setPosts((prev: Post[]) => prev.map(post =>
      post.id === postId
        ? {
            ...post,
            comments: post.comments.map(c =>
              c.id === commentId ? { ...c, isLiked: !c.isLiked, likes: c.isLiked ? c.likes - 1 : c.likes + 1 } : c
            ),
          }
        : post
    ));
  };

  const handleShare = (post: Post) => {
    setShareDialogPost(post);
  };

  const copyPostLink = (postId: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/network/post/${postId}`);
    toast({ title: 'Link copied!' });
    setShareDialogPost(null);
  };

  const handleFileAttach = (type: string) => {
    if (fileInputRef.current) {
      fileInputRef.current.accept = type === 'image' ? 'image/*' : type === 'video' ? 'video/*' : '*/*';
      fileInputRef.current.click();
    }
  };

  const onFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newAttachments = Array.from(files).map(f => ({
        type: f.type.startsWith('image') ? 'image' : f.type.startsWith('video') ? 'video' : 'document',
        name: f.name,
      }));
      setAttachments(prev => [...prev, ...newAttachments]);
      toast({ title: `${files.length} file(s) attached` });
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleConnect = (index: number) => {
    setConnections((prev: typeof suggestedConnections) =>
      prev.map((c, i) => i === index ? { ...c, connected: !c.connected } : c)
    );
    toast({ title: connections[index].connected ? 'Connection removed' : 'Connection request sent!' });
  };

  const handleSaveFromDropdown = (postId: string) => {
    handleSave(postId);
  };

  const handleCopyFromDropdown = (postId: string) => {
    copyPostLink(postId);
  };

  const getPostIcon = (type: Post['type']) => {
    switch (type) {
      case 'achievement': return PartyPopper;
      case 'goal': return Target;
      case 'job': return Briefcase;
      case 'article': return FileText;
      default: return null;
    }
  };

  const filteredPosts = activeFilter === 'all' ? posts : posts.filter((p: Post) => p.type === activeFilter);

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3 space-y-6">
              {/* Create Post */}
              <div className="bg-card rounded-2xl border p-6">
                <div className="flex gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">AJ</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <Textarea
                      placeholder="Share an update, achievement, or career goal..."
                      value={newPost}
                      onChange={e => setNewPost(e.target.value)}
                      className="min-h-[80px] resize-none border-0 focus-visible:ring-0 p-0 text-base"
                    />
                    {attachments.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {attachments.map((att, i) => (
                          <Badge key={i} variant="secondary" className="gap-1">
                            <File className="h-3 w-3" />
                            {att.name}
                            <button onClick={() => setAttachments(prev => prev.filter((_, idx) => idx !== i))}>
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    )}
                    <Separator className="my-4" />
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-1">
                        <input ref={fileInputRef} type="file" className="hidden" onChange={onFileSelected} multiple />
                        <Button variant="ghost" size="sm" onClick={() => handleFileAttach('image')}>
                          <Image className="h-4 w-4 mr-1 text-accent" /> Photo
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleFileAttach('video')}>
                          <Video className="h-4 w-4 mr-1 text-accent" /> Video
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleFileAttach('document')}>
                          <FileText className="h-4 w-4 mr-1 text-accent" /> Document
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => setPostType('goal')}>
                          <Target className={cn("h-4 w-4 mr-1", postType === 'goal' ? 'text-accent' : 'text-muted-foreground')} /> Goal
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => setPostType('achievement')}>
                          <Award className={cn("h-4 w-4 mr-1", postType === 'achievement' ? 'text-accent' : 'text-muted-foreground')} /> Achievement
                        </Button>
                      </div>
                      <Button variant="gradient" disabled={!newPost.trim()} onClick={handleCreatePost}>
                        <Send className="h-4 w-4 mr-2" /> Post
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Filters */}
              <div className="flex gap-2 overflow-x-auto pb-2">
                {[
                  { id: 'all', label: 'All Posts' },
                  { id: 'update', label: 'Updates' },
                  { id: 'achievement', label: 'Achievements' },
                  { id: 'goal', label: 'Goals' },
                  { id: 'job', label: 'Jobs' },
                ].map(filter => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeFilter === filter.id ? "bg-accent text-accent-foreground" : "bg-card border hover:border-accent/50"
                    )}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              {/* Posts */}
              <div className="space-y-6">
                {filteredPosts.map((post: Post) => {
                  const PostIcon = getPostIcon(post.type);
                  return (
                    <div key={post.id} className="bg-card rounded-2xl border overflow-hidden">
                      <div className="p-6 pb-0">
                        <div className="flex items-start justify-between">
                          <div className="flex gap-3">
                            <Link to="/profile">
                              <Avatar className="h-12 w-12">
                                <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">{post.author.avatar}</AvatarFallback>
                              </Avatar>
                            </Link>
                            <div>
                              <div className="flex items-center gap-2">
                                <Link to="/profile" className="font-semibold hover:text-accent transition-colors">{post.author.name}</Link>
                                {post.author.isVerified && <CheckCircle2 className="h-4 w-4 text-accent" />}
                                {PostIcon && (
                                  <Badge variant="secondary" className="text-xs">
                                    <PostIcon className="h-3 w-3 mr-1" />
                                    {post.type.charAt(0).toUpperCase() + post.type.slice(1)}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">{post.author.headline}</p>
                              <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon"><MoreHorizontal className="h-5 w-5" /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleSaveFromDropdown(post.id)}>
                                <Bookmark className="h-4 w-4 mr-2" /> {post.isSaved ? 'Unsave' : 'Save'} Post
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleCopyFromDropdown(post.id)}>
                                <Copy className="h-4 w-4 mr-2" /> Copy Link
                              </DropdownMenuItem>
                              <DropdownMenuItem>Report</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>

                      <div className="p-6">
                        <p className="whitespace-pre-line">{post.content}</p>
                        {post.attachments && post.attachments.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-3">
                            {post.attachments.map((att, i) => (
                              <Badge key={i} variant="secondary" className="gap-1">
                                {att.type === 'image' ? <Image className="h-3 w-3" /> : att.type === 'video' ? <Video className="h-3 w-3" /> : <File className="h-3 w-3" />}
                                {att.name}
                              </Badge>
                            ))}
                          </div>
                        )}
                        {post.tags && (
                          <div className="flex flex-wrap gap-2 mt-4">
                            {post.tags.map(tag => <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>)}
                          </div>
                        )}
                      </div>

                      <div className="px-6 py-2 flex items-center justify-between text-sm text-muted-foreground border-t border-b">
                        <div className="flex items-center gap-1">
                          <ThumbsUp className="h-4 w-4 text-accent" />
                          <span>{post.likes} likes</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span>{post.comments.length} comments</span>
                          <span>{post.shares} shares</span>
                        </div>
                      </div>

                      <div className="p-3 flex items-center justify-around">
                        <Button variant="ghost" className={cn("flex-1", post.isLiked && "text-accent")} onClick={() => handleLike(post.id)}>
                          <ThumbsUp className={cn("h-5 w-5 mr-2", post.isLiked && "fill-current")} /> Like
                        </Button>
                        <Button variant="ghost" className="flex-1" onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}>
                          <MessageCircle className="h-5 w-5 mr-2" /> Comment
                        </Button>
                        <Button variant="ghost" className="flex-1" onClick={() => handleShare(post)}>
                          <Share2 className="h-5 w-5 mr-2" /> Share
                        </Button>
                        <Button variant="ghost" className={cn("flex-1", post.isSaved && "text-accent")} onClick={() => handleSave(post.id)}>
                          <Bookmark className={cn("h-5 w-5 mr-2", post.isSaved && "fill-current")} /> Save
                        </Button>
                      </div>

                      {expandedPost === post.id && (
                        <div className="px-6 pb-6 space-y-4">
                          <div className="flex gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-xs">AJ</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 flex gap-2">
                              <Input
                                placeholder="Write a comment..."
                                value={commentInputs[post.id] || ''}
                                onChange={e => setCommentInputs(prev => ({ ...prev, [post.id]: e.target.value }))}
                                onKeyDown={e => e.key === 'Enter' && handleComment(post.id)}
                              />
                              <Button variant="gradient" size="icon" onClick={() => handleComment(post.id)} disabled={!commentInputs[post.id]?.trim()}>
                                <Send className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          {post.comments.map(comment => (
                            <div key={comment.id} className="flex gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-muted text-xs">{comment.author.avatar}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="bg-muted/50 rounded-lg p-3">
                                  <span className="font-medium text-sm">{comment.author.name}</span>
                                  <p className="text-sm">{comment.content}</p>
                                </div>
                                <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                                  <button className={cn("hover:text-foreground", comment.isLiked && "text-accent")} onClick={() => handleLikeComment(post.id, comment.id)}>
                                    Like ({comment.likes})
                                  </button>
                                  <button className="hover:text-foreground">Reply</button>
                                  <span>{comment.timestamp}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl border p-6">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold">Trending Topics</h3>
                </div>
                <div className="space-y-3">
                  {trendingTopics.map((topic, i) => (
                    <button key={i} className="block w-full text-left hover:bg-muted/50 -mx-2 px-2 py-1 rounded transition-colors">
                      <span className="text-accent font-medium">{topic.tag}</span>
                      <span className="text-xs text-muted-foreground block">{topic.posts}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-2xl border p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold">People to Connect</h3>
                </div>
                <div className="space-y-4">
                  {connections.map((person: typeof suggestedConnections[0], i: number) => (
                    <div key={i} className="flex items-center gap-3">
                      <Link to="/profile">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-sm">{person.avatar}</AvatarFallback>
                        </Avatar>
                      </Link>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{person.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{person.headline}</p>
                        <p className="text-xs text-muted-foreground">{person.mutual} mutual</p>
                      </div>
                      <Button variant={person.connected ? "outline" : "outline"} size="sm" onClick={() => handleConnect(i)}>
                        {person.connected ? 'Connected' : 'Connect'}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl border border-accent/20 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold">Your Goals</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">Set and track your career goals</p>
                <Link to="/career-insights">
                  <Button variant="gradient" className="w-full">
                    <Sparkles className="h-4 w-4 mr-2" /> View Career Insights
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Share Dialog */}
      <Dialog open={!!shareDialogPost} onOpenChange={() => setShareDialogPost(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Share Post</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start" onClick={() => { if (shareDialogPost) copyPostLink(shareDialogPost.id); }}>
              <Copy className="h-4 w-4 mr-2" /> Copy Link
            </Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => {
              if (shareDialogPost) {
                setPosts((prev: Post[]) => prev.map(p =>
                  p.id === shareDialogPost.id ? { ...p, shares: p.shares + 1 } : p
                ));
                toast({ title: 'Post shared to your feed!' });
                setShareDialogPost(null);
              }
            }}>
              <Share2 className="h-4 w-4 mr-2" /> Share to Feed
            </Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => {
              toast({ title: 'Sent via message!' });
              setShareDialogPost(null);
            }}>
              <Send className="h-4 w-4 mr-2" /> Send as Message
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default NetworkFeed;
