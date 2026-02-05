import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Image,
  Video,
  FileText,
  Send,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  ThumbsUp,
  Sparkles,
  TrendingUp,
  Users,
  Target,
  Award,
  Briefcase,
  GraduationCap,
  PartyPopper,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface Post {
  id: string;
  author: {
    name: string;
    headline: string;
    avatar: string;
    isVerified?: boolean;
  };
  content: string;
  type: 'update' | 'achievement' | 'goal' | 'job' | 'article';
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  isLiked?: boolean;
  isSaved?: boolean;
  image?: string;
  tags?: string[];
}

interface Comment {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  content: string;
  timestamp: string;
  likes: number;
}

const mockPosts: Post[] = [
  {
    id: '1',
    author: {
      name: 'Sarah Chen',
      headline: 'Senior Software Engineer at TechCorp',
      avatar: 'SC',
      isVerified: true,
    },
    content: "🎉 Excited to announce that I've just been promoted to Senior Software Engineer! It's been an incredible journey of growth over the past 2 years. Thank you to my amazing team and mentors who believed in me.\n\n#CareerGrowth #Engineering #Milestone",
    type: 'achievement',
    timestamp: '2h ago',
    likes: 234,
    comments: 42,
    shares: 12,
    isLiked: true,
    tags: ['React', 'TypeScript', 'Leadership'],
  },
  {
    id: '2',
    author: {
      name: 'Michael Rodriguez',
      headline: 'Product Designer | UX Enthusiast',
      avatar: 'MR',
    },
    content: "Just completed my 30-day design challenge! 🎨 Each day, I designed a new UI component from scratch. Here are my key learnings:\n\n1. Consistency is key\n2. Constraints breed creativity\n3. Feedback loops are invaluable\n\nWhat challenges are you working on?",
    type: 'update',
    timestamp: '5h ago',
    likes: 156,
    comments: 28,
    shares: 8,
  },
  {
    id: '3',
    author: {
      name: 'Emily Watson',
      headline: 'Career Coach | Helping professionals land their dream jobs',
      avatar: 'EW',
      isVerified: true,
    },
    content: "Setting my Q1 goals:\n\n🎯 Help 50 professionals with resume reviews\n📚 Launch my new career coaching course\n💪 Speak at 3 industry events\n✍️ Write 12 career advice articles\n\nWhat are your professional goals this quarter? Share below! 👇",
    type: 'goal',
    timestamp: '8h ago',
    likes: 89,
    comments: 34,
    shares: 5,
  },
  {
    id: '4',
    author: {
      name: 'David Kim',
      headline: 'Hiring Manager at CloudScale',
      avatar: 'DK',
    },
    content: "We're hiring! 🚀 Looking for passionate Backend Engineers to join our team.\n\nWhat we offer:\n• Competitive salary ($130K-$170K)\n• Remote-first culture\n• Unlimited PTO\n• Learning budget\n\nDM me or apply through CareerAI!",
    type: 'job',
    timestamp: '1d ago',
    likes: 67,
    comments: 23,
    shares: 45,
    tags: ['Hiring', 'Backend', 'Remote'],
  },
  {
    id: '5',
    author: {
      name: 'Lisa Park',
      headline: 'Data Scientist | ML Researcher',
      avatar: 'LP',
    },
    content: "Just earned my AWS Machine Learning Specialty certification! 🏆\n\nKey study tips that helped me:\n- Hands-on practice with SageMaker\n- Understanding the ML pipeline end-to-end\n- Focus on real-world use cases\n\n#AWS #MachineLearning #Certification",
    type: 'achievement',
    timestamp: '1d ago',
    likes: 198,
    comments: 31,
    shares: 15,
  },
];

const mockComments: Comment[] = [
  {
    id: '1',
    author: { name: 'John Doe', avatar: 'JD' },
    content: 'Congratulations! Well deserved! 🎉',
    timestamp: '1h ago',
    likes: 12,
  },
  {
    id: '2',
    author: { name: 'Jane Smith', avatar: 'JS' },
    content: 'This is so inspiring! Thanks for sharing your journey.',
    timestamp: '2h ago',
    likes: 8,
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
  { name: 'Alex Johnson', headline: 'Software Engineer', avatar: 'AJ', mutual: 12 },
  { name: 'Maria Garcia', headline: 'Product Manager', avatar: 'MG', mutual: 8 },
  { name: 'Chris Lee', headline: 'UX Designer', avatar: 'CL', mutual: 5 },
];

export const NetworkFeed = () => {
  const [newPost, setNewPost] = useState('');
  const [posts, setPosts] = useState(mockPosts);
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  const handleSave = (postId: string) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, isSaved: !post.isSaved }
        : post
    ));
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

  const filteredPosts = activeFilter === 'all' 
    ? posts 
    : posts.filter(p => p.type === activeFilter);

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Feed */}
            <div className="lg:col-span-3 space-y-6">
              {/* Create Post */}
              <div className="bg-card rounded-2xl border p-6">
                <div className="flex gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">
                      AJ
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <Textarea
                      placeholder="Share an update, achievement, or career goal..."
                      value={newPost}
                      onChange={(e) => setNewPost(e.target.value)}
                      className="min-h-[80px] resize-none border-0 focus-visible:ring-0 p-0 text-base"
                    />
                    <Separator className="my-4" />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Image className="h-4 w-4 mr-2 text-accent" />
                          Photo
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Video className="h-4 w-4 mr-2 text-accent" />
                          Video
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Target className="h-4 w-4 mr-2 text-accent" />
                          Goal
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Award className="h-4 w-4 mr-2 text-accent" />
                          Achievement
                        </Button>
                      </div>
                      <Button variant="gradient" disabled={!newPost.trim()}>
                        <Send className="h-4 w-4 mr-2" />
                        Post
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
                ].map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeFilter === filter.id
                        ? "bg-accent text-accent-foreground"
                        : "bg-card border hover:border-accent/50"
                    )}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              {/* Posts */}
              <div className="space-y-6">
                {filteredPosts.map((post) => {
                  const PostIcon = getPostIcon(post.type);

                  return (
                    <div key={post.id} className="bg-card rounded-2xl border overflow-hidden">
                      {/* Post Header */}
                      <div className="p-6 pb-0">
                        <div className="flex items-start justify-between">
                          <div className="flex gap-3">
                            <Link to="/profile">
                              <Avatar className="h-12 w-12">
                                <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">
                                  {post.author.avatar}
                                </AvatarFallback>
                              </Avatar>
                            </Link>
                            <div>
                              <div className="flex items-center gap-2">
                                <Link to="/profile" className="font-semibold hover:text-accent transition-colors">
                                  {post.author.name}
                                </Link>
                                {post.author.isVerified && (
                                  <CheckCircle2 className="h-4 w-4 text-accent" />
                                )}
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
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-5 w-5" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>Save Post</DropdownMenuItem>
                              <DropdownMenuItem>Copy Link</DropdownMenuItem>
                              <DropdownMenuItem>Report</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>

                      {/* Post Content */}
                      <div className="p-6">
                        <p className="whitespace-pre-line">{post.content}</p>

                        {post.tags && (
                          <div className="flex flex-wrap gap-2 mt-4">
                            {post.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Post Stats */}
                      <div className="px-6 py-2 flex items-center justify-between text-sm text-muted-foreground border-t border-b">
                        <div className="flex items-center gap-1">
                          <ThumbsUp className="h-4 w-4 text-accent" />
                          <span>{post.likes} likes</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span>{post.comments} comments</span>
                          <span>{post.shares} shares</span>
                        </div>
                      </div>

                      {/* Post Actions */}
                      <div className="p-3 flex items-center justify-around">
                        <Button
                          variant="ghost"
                          className={cn("flex-1", post.isLiked && "text-accent")}
                          onClick={() => handleLike(post.id)}
                        >
                          <ThumbsUp className={cn("h-5 w-5 mr-2", post.isLiked && "fill-current")} />
                          Like
                        </Button>
                        <Button
                          variant="ghost"
                          className="flex-1"
                          onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
                        >
                          <MessageCircle className="h-5 w-5 mr-2" />
                          Comment
                        </Button>
                        <Button variant="ghost" className="flex-1">
                          <Share2 className="h-5 w-5 mr-2" />
                          Share
                        </Button>
                        <Button
                          variant="ghost"
                          className={cn("flex-1", post.isSaved && "text-accent")}
                          onClick={() => handleSave(post.id)}
                        >
                          <Bookmark className={cn("h-5 w-5 mr-2", post.isSaved && "fill-current")} />
                          Save
                        </Button>
                      </div>

                      {/* Comments Section */}
                      {expandedPost === post.id && (
                        <div className="px-6 pb-6 space-y-4">
                          <div className="flex gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-xs">
                                AJ
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 flex gap-2">
                              <Input placeholder="Write a comment..." className="flex-1" />
                              <Button variant="gradient" size="icon">
                                <Send className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>

                          {mockComments.map((comment) => (
                            <div key={comment.id} className="flex gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-muted text-xs">
                                  {comment.author.avatar}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="bg-muted/50 rounded-lg p-3">
                                  <span className="font-medium text-sm">{comment.author.name}</span>
                                  <p className="text-sm">{comment.content}</p>
                                </div>
                                <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                                  <button className="hover:text-foreground">Like ({comment.likes})</button>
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
              {/* Trending */}
              <div className="bg-card rounded-2xl border p-6">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold">Trending Topics</h3>
                </div>
                <div className="space-y-3">
                  {trendingTopics.map((topic, index) => (
                    <button key={index} className="block w-full text-left hover:bg-muted/50 -mx-2 px-2 py-1 rounded transition-colors">
                      <span className="text-accent font-medium">{topic.tag}</span>
                      <span className="text-xs text-muted-foreground block">{topic.posts}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Suggested Connections */}
              <div className="bg-card rounded-2xl border p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold">People to Connect</h3>
                </div>
                <div className="space-y-4">
                  {suggestedConnections.map((person, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-sm">
                          {person.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{person.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{person.headline}</p>
                        <p className="text-xs text-muted-foreground">{person.mutual} mutual</p>
                      </div>
                      <Button variant="outline" size="sm">
                        Connect
                      </Button>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" className="w-full mt-4 text-accent">
                  View More
                </Button>
              </div>

              {/* Your Goals */}
              <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl border border-accent/20 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold">Your Goals</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Set and track your career goals to stay motivated
                </p>
                <Link to="/career-insights">
                  <Button variant="gradient" className="w-full">
                    <Sparkles className="h-4 w-4 mr-2" />
                    View Career Insights
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default NetworkFeed;
