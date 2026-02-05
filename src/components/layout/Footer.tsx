import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gradient">CareerAI</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              AI-powered career platform connecting talent with opportunity.
            </p>
          </div>

          {/* For Job Seekers */}
          <div>
            <h4 className="font-semibold mb-4">For Job Seekers</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/jobs" className="hover:text-foreground transition-colors">Browse Jobs</Link></li>
              <li><Link to="/companies" className="hover:text-foreground transition-colors">Companies</Link></li>
              <li><Link to="/career-insights" className="hover:text-foreground transition-colors">Career Insights</Link></li>
              <li><Link to="/skill-verification" className="hover:text-foreground transition-colors">Skill Verification</Link></li>
              <li><Link to="/network" className="hover:text-foreground transition-colors">Network</Link></li>
              <li><Link to="/applications" className="hover:text-foreground transition-colors">My Applications</Link></li>
            </ul>
          </div>

          {/* For Employers */}
          <div>
            <h4 className="font-semibold mb-4">For Employers</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/employer/dashboard" className="hover:text-foreground transition-colors">Post Jobs</Link></li>
              <li><Link to="/employer/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link></li>
              <li><Link to="/companies" className="hover:text-foreground transition-colors">Company Directory</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Account</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/profile" className="hover:text-foreground transition-colors">My Profile</Link></li>
              <li><Link to="/messages" className="hover:text-foreground transition-colors">Messages</Link></li>
              <li><Link to="/notifications" className="hover:text-foreground transition-colors">Notifications</Link></li>
              <li><Link to="/settings" className="hover:text-foreground transition-colors">Settings</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 CareerAI. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Made with AI-powered innovation</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
