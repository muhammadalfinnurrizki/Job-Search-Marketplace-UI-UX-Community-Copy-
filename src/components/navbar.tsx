import { Button } from "./ui/button";
import { Search, Menu, User, Bell, MessageSquare, Briefcase, ArrowLeft, Globe } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import freelanceHubLogo from 'figma:asset/71b5b3fd39b4684c13b6826a77b15e60f2730f66.png';

interface NavbarProps {
  showBackButton?: boolean;
  onBackClick?: () => void;
  onNavigate?: (page: string) => void;
  currentPage?: string;
}

export function Navbar({ showBackButton, onBackClick, onNavigate, currentPage }: NavbarProps) {
  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            {showBackButton && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onBackClick}
                className="mr-3"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            )}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate?.('home')}>
              <img src={freelanceHubLogo} alt="FreelanceHub" className="h-8 w-auto" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => onNavigate?.('home')}
              className={`transition-colors ${currentPage === 'home' ? 'text-primary font-medium' : 'text-foreground hover:text-primary'}`}
            >
              Home
            </button>
            <button 
              onClick={() => onNavigate?.('freelancer-detail')}
              className={`transition-colors ${currentPage === 'freelancer-detail' ? 'text-primary font-medium' : 'text-foreground hover:text-primary'}`}
            >
              Freelancers
            </button>
            <button 
              onClick={() => onNavigate?.('my-project')}
              className={`transition-colors ${currentPage === 'my-project' ? 'text-primary font-medium' : 'text-foreground hover:text-primary'}`}
            >
              My Projects
            </button>
            <button 
              onClick={() => onNavigate?.('payment')}
              className={`transition-colors flex items-center gap-2 ${currentPage === 'payment' ? 'text-primary font-medium' : 'text-foreground hover:text-primary'}`}
            >
              Payment
            </button>
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language/Currency Selector */}
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-muted-foreground" />
              <Select defaultValue="id">
                <SelectTrigger className="w-auto border-none shadow-none">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="id">🇮🇩 ID - IDR</SelectItem>
                  <SelectItem value="en">🇺🇸 EN - USD</SelectItem>
                  <SelectItem value="my">🇲🇾 MY - MYR</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Button variant="ghost" size="sm">
              <Bell className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm">
              Login
            </Button>
            <Button size="sm">
              Sign Up
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}