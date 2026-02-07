import { useState, useEffect, useRef } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/hooks/use-toast';
import {
  Search, Send, Paperclip, MoreVertical, Phone, Video, Star, Archive,
  Trash2, CheckCheck, Building2, Smile, Check
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';

interface Conversation {
  id: string;
  name: string;
  company?: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
  isEmployer: boolean;
}

interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

const initialConversations: Conversation[] = [
  { id: '1', name: 'Sarah Chen', company: 'TechCorp Inc.', avatar: 'SC', lastMessage: 'We reviewed your application and would love to schedule an interview.', timestamp: '2m ago', unread: 2, online: true, isEmployer: true },
  { id: '2', name: 'Michael Rodriguez', company: 'DesignHub', avatar: 'MR', lastMessage: 'Can you share more about your portfolio?', timestamp: '1h ago', unread: 0, online: false, isEmployer: true },
  { id: '3', name: 'Emily Watson', avatar: 'EW', lastMessage: 'Hey! How did your interview go?', timestamp: '3h ago', unread: 1, online: true, isEmployer: false },
  { id: '4', name: 'David Kim', company: 'CloudScale', avatar: 'DK', lastMessage: 'We have an exciting opportunity that matches your profile.', timestamp: '1d ago', unread: 0, online: false, isEmployer: true },
  { id: '5', name: 'Lisa Park', avatar: 'LP', lastMessage: 'Congratulations on the new role!', timestamp: '2d ago', unread: 0, online: false, isEmployer: false },
];

const initialMessages: Record<string, Message[]> = {
  '1': [
    { id: '1', senderId: 'them', content: 'Hi! Thank you for applying to the Senior Frontend Developer position.', timestamp: '10:30 AM', read: true },
    { id: '2', senderId: 'them', content: 'We were impressed with your experience. Would you be available for a video interview this week?', timestamp: '10:31 AM', read: true },
    { id: '3', senderId: 'me', content: "Hi Sarah! Thank you for reaching out. I'm very excited about this opportunity!", timestamp: '10:45 AM', read: true },
    { id: '4', senderId: 'me', content: "Yes, I'm available this week. What times work best?", timestamp: '10:45 AM', read: true },
    { id: '5', senderId: 'them', content: 'Great! How about Thursday at 2 PM PST? About 45 minutes.', timestamp: '11:00 AM', read: true },
    { id: '6', senderId: 'them', content: 'We reviewed your application and would love to schedule an interview.', timestamp: 'Just now', read: false },
  ],
  '3': [
    { id: '1', senderId: 'them', content: 'Hey! How did your interview go?', timestamp: '3h ago', read: false },
  ],
};

export const Messages = () => {
  const { toast } = useToast();
  const [conversations, setConversations] = useLocalStorage('conversations', initialConversations);
  const [allMessages, setAllMessages] = useLocalStorage('messages', initialMessages);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConv, setSelectedConv] = useState<Conversation | null>(conversations[0]);
  const [newMessage, setNewMessage] = useState('');
  const [filter, setFilter] = useState<'all' | 'unread' | 'employers'>('all');
  const [typingIndicator, setTypingIndicator] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const messages = selectedConv ? (allMessages[selectedConv.id] || []) : [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConv) return;
    const msg: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
    };

    setAllMessages((prev: Record<string, Message[]>) => ({
      ...prev,
      [selectedConv.id]: [...(prev[selectedConv.id] || []), msg],
    }));

    setConversations((prev: Conversation[]) =>
      prev.map(c => c.id === selectedConv.id ? { ...c, lastMessage: newMessage, timestamp: 'Just now' } : c)
    );

    setNewMessage('');

    // Simulate typing indicator + auto-reply
    setTypingIndicator(true);
    setTimeout(() => {
      setTypingIndicator(false);
      const replies = [
        "Thanks for your message! I'll get back to you shortly.",
        "That sounds great! Let me check and confirm.",
        "Interesting! Could you elaborate a bit more?",
        "Perfect, I'll send you more details soon.",
      ];
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        senderId: 'them',
        content: replies[Math.floor(Math.random() * replies.length)],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false,
      };
      setAllMessages((prev: Record<string, Message[]>) => ({
        ...prev,
        [selectedConv.id]: [...(prev[selectedConv.id] || []), reply],
      }));
    }, 2000);
  };

  const markAsRead = (convId: string) => {
    setConversations((prev: Conversation[]) =>
      prev.map(c => c.id === convId ? { ...c, unread: 0 } : c)
    );
    setAllMessages((prev: Record<string, Message[]>) => ({
      ...prev,
      [convId]: (prev[convId] || []).map((m: Message) => ({ ...m, read: true })),
    }));
  };

  const selectConversation = (conv: Conversation) => {
    setSelectedConv(conv);
    if (conv.unread > 0) markAsRead(conv.id);
  };

  const filteredConversations = conversations.filter((conv: Conversation) => {
    if (searchQuery && !conv.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (filter === 'unread' && conv.unread === 0) return false;
    if (filter === 'employers' && !conv.isEmployer) return false;
    return true;
  });

  return (
    <Layout showFooter={false}>
      <div className="h-[calc(100vh-4rem)] flex">
        {/* Sidebar */}
        <div className="w-80 border-r bg-card flex flex-col">
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search messages..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-9" />
            </div>
            <div className="flex gap-2 mt-3">
              {(['all', 'unread', 'employers'] as const).map(f => (
                <button key={f} onClick={() => setFilter(f)} className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                  filter === f ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
                )}>
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="divide-y">
              {filteredConversations.map((conv: Conversation) => (
                <button key={conv.id} onClick={() => selectConversation(conv)} className={cn(
                  "w-full p-4 text-left hover:bg-muted/50 transition-colors",
                  selectedConv?.id === conv.id && "bg-muted"
                )}>
                  <div className="flex gap-3">
                    <div className="relative">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">{conv.avatar}</AvatarFallback>
                      </Avatar>
                      {conv.online && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-success border-2 border-background" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium truncate">{conv.name}</span>
                          {conv.isEmployer && <Building2 className="h-3 w-3 text-accent" />}
                        </div>
                        <span className="text-xs text-muted-foreground">{conv.timestamp}</span>
                      </div>
                      {conv.company && <p className="text-xs text-accent mb-1">{conv.company}</p>}
                      <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                    </div>
                    {conv.unread > 0 && (
                      <Badge className="bg-accent text-accent-foreground h-5 w-5 p-0 flex items-center justify-center rounded-full">{conv.unread}</Badge>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Chat Area */}
        {selectedConv ? (
          <div className="flex-1 flex flex-col bg-background">
            {/* Header */}
            <div className="h-16 border-b bg-card px-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">{selectedConv.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{selectedConv.name}</span>
                    {selectedConv.online && <span className="text-xs text-success">Online</span>}
                  </div>
                  {selectedConv.company && <p className="text-sm text-muted-foreground">{selectedConv.company}</p>}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon"><Phone className="h-5 w-5" /></Button>
                <Button variant="ghost" size="icon"><Video className="h-5 w-5" /></Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreVertical className="h-5 w-5" /></Button></DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem><Star className="h-4 w-4 mr-2" />Star</DropdownMenuItem>
                    <DropdownMenuItem><Archive className="h-4 w-4 mr-2" />Archive</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive"><Trash2 className="h-4 w-4 mr-2" />Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-4 max-w-3xl mx-auto">
                {messages.map((msg: Message) => (
                  <div key={msg.id} className={cn("flex", msg.senderId === 'me' ? "justify-end" : "justify-start")}>
                    <div className={cn(
                      "max-w-[70%] px-4 py-3 rounded-2xl",
                      msg.senderId === 'me' ? "bg-accent text-accent-foreground rounded-br-none" : "bg-muted rounded-bl-none"
                    )}>
                      <p className="text-sm">{msg.content}</p>
                      <div className={cn("flex items-center gap-1 mt-1", msg.senderId === 'me' ? "justify-end" : "justify-start")}>
                        <span className="text-xs opacity-70">{msg.timestamp}</span>
                        {msg.senderId === 'me' && (
                          <CheckCheck className={cn("h-3 w-3", msg.read ? "text-accent-foreground opacity-100" : "opacity-50")} />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {typingIndicator && (
                  <div className="flex justify-start">
                    <div className="bg-muted rounded-2xl rounded-bl-none px-4 py-3">
                      <div className="flex items-center gap-1">
                        <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t bg-card">
              <div className="flex items-center gap-2 max-w-3xl mx-auto">
                <Button variant="ghost" size="icon"><Paperclip className="h-5 w-5" /></Button>
                <Button variant="ghost" size="icon"><Smile className="h-5 w-5" /></Button>
                <Input
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                />
                <Button variant="gradient" size="icon" onClick={handleSendMessage} disabled={!newMessage.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-muted/30">
            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Send className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold mb-2">Select a conversation</h3>
              <p className="text-muted-foreground">Choose from your existing conversations</p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Messages;
