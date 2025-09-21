import { Button } from "./ui/button";
import { Search, MapPin, Filter, Briefcase, Users, Globe, Apple } from "lucide-react";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeroSectionProps {
  onNavigate?: (page: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <>
      {/* Promo Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-medium">
              🎉 <strong>Special Launch Promo:</strong> Gratis biaya platform untuk 100 project pertama! 
              <span className="ml-2 underline cursor-pointer">Claim sekarang →</span>
            </p>
          </div>
        </div>
      </div>

      <section className="bg-gradient-to-br from-primary/5 via-secondary/5 to-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Temukan Jasa &{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Pekerjaan
              </span>{" "}
              Terbaik
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Platform freelance marketplace terpercaya yang menghubungkan talenta terbaik dengan peluang kerja yang tepat.
            </p>

            {/* Main Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-lg px-8 py-4 h-auto"
                onClick={() => onNavigate?.('freelancer-detail')}
              >
                <Briefcase className="w-6 h-6 mr-3" />
                Cari Jasa
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-secondary text-secondary hover:bg-secondary hover:text-white text-lg px-8 py-4 h-auto"
                onClick={() => onNavigate?.('job-detail')}
              >
                <Users className="w-6 h-6 mr-3" />
                Cari Kerja
              </Button>
            </div>

            {/* Login Options */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Button variant="ghost" className="justify-start">
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Sign in with Google
              </Button>
              <Button variant="ghost" className="justify-start">
                <Apple className="w-5 h-5 mr-2" />
                Sign in with Apple
              </Button>
            </div>

            {/* Search & Filter */}
            <div className="bg-white rounded-xl shadow-lg border p-6">
              <h3 className="mb-4 flex items-center gap-2">
                <Search className="w-5 h-5" />
                Pencarian Cepat
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-4">
                  <Input 
                    placeholder="Cari pekerjaan atau jasa..." 
                    className="w-full"
                  />
                </div>
                <div className="md:col-span-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="web-dev">Web Development</SelectItem>
                      <SelectItem value="mobile-dev">Mobile Development</SelectItem>
                      <SelectItem value="design">UI/UX Design</SelectItem>
                      <SelectItem value="writing">Content Writing</SelectItem>
                      <SelectItem value="marketing">Digital Marketing</SelectItem>
                      <SelectItem value="video">Video Editing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Lokasi" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="jakarta">Jakarta</SelectItem>
                      <SelectItem value="bandung">Bandung</SelectItem>
                      <SelectItem value="surabaya">Surabaya</SelectItem>
                      <SelectItem value="yogyakarta">Yogyakarta</SelectItem>
                      <SelectItem value="remote">Remote</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-500k">Rp 0 - 500K</SelectItem>
                      <SelectItem value="500k-1jt">Rp 500K - 1JT</SelectItem>
                      <SelectItem value="1jt-5jt">Rp 1JT - 5JT</SelectItem>
                      <SelectItem value="5jt+">Rp 5JT+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2">
                  <Button className="w-full" onClick={() => onNavigate?.('job-detail')}>
                    <Search className="w-4 h-4 mr-2" />
                    Cari
                  </Button>
                </div>
              </div>
              
              {/* Popular Categories */}
              <div className="mt-6">
                <p className="text-sm text-muted-foreground mb-3">Kategori Populer:</p>
                <div className="flex flex-wrap gap-2">
                  {['Web Development', 'Mobile App', 'Logo Design', 'Content Writing', 'SEO'].map((category) => (
                    <Button key={category} variant="outline" size="sm" className="text-xs">
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="relative">
            <div className="relative z-10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1630522790545-67ad2cb700fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVlbGFuY2VyJTIwd29ya2luZyUyMGxhcHRvcCUyMG1vZGVybnxlbnwxfHx8fDE3NTgzNjQyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Freelancer working"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-4 -left-4 w-48 h-48 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}