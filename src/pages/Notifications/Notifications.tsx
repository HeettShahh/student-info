import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Bell,
  Briefcase,
  MessageSquare,
  Lightbulb,
  CheckCircle2,
  Clock,
  XCircle,
  Sparkles,
  MoreHorizontal,
  Check,
  Trash2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Notification {
  id: string;
  type: 'application' | 'message' | 'tip';
  title: string;
  description: string;
  time: string;
  read: boolean;
  icon?: React.ElementType;
  status?: 'success' | 'pending' | 'rejected';
  actionUrl?: string;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'application',
    title: 'Application Viewed',
    description: 'TechCorp Inc. viewed your application for Senior Frontend Developer',
    time: '2 hours ago',
    read: false,
    status: 'pending',
  },
  {
    id: '2',
    type: 'message',
    title: 'New message from Sarah',
    description: 'Hi! I saw your profile and would love to discuss a potential opportunity...',
    time: '3 hours ago',
    read: false,
  },
  {
    id: '3',
    type: 'application',
    title: 'Interview Scheduled!',
    description: 'DesignHub has scheduled an interview for Product Designer role on Jan 25',
    time: '5 hours ago',
    read: false,
    status: 'success',
  },
  {
    id: '4',
    type: 'tip',
    title: 'Complete your skill verification',
    description: 'Verified skills get 3x more profile views. Verify your React skills now!',
    time: '1 day ago',
    read: true,
  },
  {
    id: '5',
    type: 'application',
    title: 'Application Not Selected',
    description: 'CloudScale has decided to move forward with other candidates for Backend Engineer',
    time: '2 days ago',
    read: true,
    status: 'rejected',
  },
  {
    id: '6',
    type: 'tip',
    title: 'Trending skill: AI/ML',
    description: 'AI/ML skills are in high demand. Consider adding relevant courses to your profile.',
    time: '3 days ago',
    read: true,
  },
  {
    id: '7',
    type: 'message',
    title: 'Message from Michael',
    description: 'Thanks for applying! We\'ll review your application and get back to you soon.',
    time: '4 days ago',
    read: true,
  },
];

export const Notifications = () => {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [activeTab, setActiveTab] = useState('all');

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === 'all') return true;
    if (activeTab === 'unread') return !n.read;
    return n.type === activeTab;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="h-5 w-5 text-success" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-warning" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-destructive" />;
      default:
        return null;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'application':
        return <Briefcase className="h-5 w-5" />;
      case 'message':
        return <MessageSquare className="h-5 w-5" />;
      case 'tip':
        return <Lightbulb className="h-5 w-5" />;
      default:
        return <Bell className="h-5 w-5" />;
    }
  };

  return (
    <Layout>
      <div className="bg-muted/30 min-h-screen">
        <div className="container mx-auto px-4 py-8 max-w-3xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-1">Notifications</h1>
              <p className="text-muted-foreground">
                {unreadCount > 0 ? `You have ${unreadCount} unread notifications` : 'You\'re all caught up!'}
              </p>
            </div>
            {unreadCount > 0 && (
              <Button variant="outline" onClick={markAllAsRead}>
                <Check className="h-4 w-4 mr-2" />
                Mark all as read
              </Button>
            )}
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6 bg-card border">
              <TabsTrigger value="all" className="gap-2">
                <Bell className="h-4 w-4" />
                All
              </TabsTrigger>
              <TabsTrigger value="unread" className="gap-2">
                Unread
                {unreadCount > 0 && (
                  <Badge className="bg-accent text-white ml-1">{unreadCount}</Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="application" className="gap-2">
                <Briefcase className="h-4 w-4" />
                Applications
              </TabsTrigger>
              <TabsTrigger value="message" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                Messages
              </TabsTrigger>
              <TabsTrigger value="tip" className="gap-2">
                <Sparkles className="h-4 w-4" />
                Tips
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-0">
              <div className="bg-card rounded-2xl border overflow-hidden">
                {filteredNotifications.length === 0 ? (
                  <div className="text-center py-12">
                    <Bell className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                    <p className="text-muted-foreground">No notifications</p>
                  </div>
                ) : (
                  <div className="divide-y">
                    {filteredNotifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={cn(
                          "p-4 hover:bg-muted/30 transition-colors cursor-pointer",
                          !notification.read && "bg-accent/5"
                        )}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <div className="flex gap-4">
                          <div className={cn(
                            "h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0",
                            notification.type === 'application' && "bg-primary/10 text-primary",
                            notification.type === 'message' && "bg-accent/10 text-accent",
                            notification.type === 'tip' && "bg-warning/10 text-warning"
                          )}>
                            {getTypeIcon(notification.type)}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <h4 className={cn(
                                  "font-medium",
                                  !notification.read && "text-foreground"
                                )}>
                                  {notification.title}
                                </h4>
                                {!notification.read && (
                                  <div className="h-2 w-2 rounded-full bg-accent" />
                                )}
                                {notification.status && getStatusIcon(notification.status)}
                              </div>

                              <DropdownMenu>
                                <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  {!notification.read && (
                                    <DropdownMenuItem onClick={() => markAsRead(notification.id)}>
                                      <Check className="h-4 w-4 mr-2" />
                                      Mark as read
                                    </DropdownMenuItem>
                                  )}
                                  <DropdownMenuItem
                                    className="text-destructive"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      deleteNotification(notification.id);
                                    }}
                                  >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>

                            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                              {notification.description}
                            </p>
                            <span className="text-xs text-muted-foreground mt-2 block">
                              {notification.time}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default Notifications;
