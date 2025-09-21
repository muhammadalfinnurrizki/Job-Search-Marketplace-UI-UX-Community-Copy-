import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Separator } from "./ui/separator";
import { Star, CheckCircle, Clock, Trophy, Heart, MessageSquare, Phone, Mail, Download, Globe, MapPin, Calendar, Award, Bookmark } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

interface FreelancerDetailPageProps {
  onNavigate?: (page: string) => void;
}

export function FreelancerDetailPage({ onNavigate }: FreelancerDetailPageProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const portfolioItems = [
    {
      id: 1,
      title: "E-commerce Website Redesign",
      category: "Web Design",
      image: "https://images.unsplash.com/photo-1710799885122-428e63eff691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBwb3J0Zm9saW8lMjBtb2NrdXB8ZW58MXx8fHwxNzU4NDM0MDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      completedDate: "Nov 2024"
    },
    {
      id: 2,
      title: "Mobile Banking App UI",
      category: "Mobile Design",
      image: "https://images.unsplash.com/photo-1697292859784-c319e612ea15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBzaG93Y2FzZXxlbnwxfHx8fDE3NTgzODI3NTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      completedDate: "Oct 2024"
    }
  ];

  const stats = [
    { label: "Projects Completed", value: 156, icon: Trophy, color: "text-green-600" },
    { label: "Happy Clients", value: 145, icon: Heart, color: "text-orange-500" },
    { label: "Response Time", value: "< 2h", icon: Clock, color: "text-blue-600" },
    { label: "Success Rate", value: "98%", icon: CheckCircle, color: "text-green-600" }
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Section */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="text-center">
                <Avatar className="w-32 h-32 mx-auto">
                  <AvatarImage src="https://images.unsplash.com/photo-1602465750834-d43bfa8bbb6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBmcmVlbGFuY2VyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU4NDczOTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" />
                  <AvatarFallback>SA</AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <h1 className="text-2xl font-bold">Sarah Anderson</h1>
                  <p className="text-muted-foreground">Senior UI/UX Designer</p>
                  
                  {/* Rating */}
                  <div className="flex items-center justify-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="ml-2 text-sm text-muted-foreground">5.0 (89 reviews)</span>
                  </div>

                  {/* Trust Badges */}
                  <div className="flex flex-wrap justify-center gap-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                    <Badge variant="secondary" className="bg-orange-100 text-orange-700 hover:bg-orange-100">
                      <Clock className="w-3 h-3 mr-1" />
                      Fast Response
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Bio */}
                <div>
                  <h3 className="font-semibold mb-2">About</h3>
                  <p className="text-sm text-muted-foreground">
                    Passionate UI/UX designer with 8+ years of experience creating user-centered digital experiences. 
                    Specialized in e-commerce, fintech, and mobile applications.
                  </p>
                </div>

                {/* Contact Buttons */}
                <div className="space-y-2">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Kirim Pesan
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => onNavigate?.('payment')}
                  >
                    <Trophy className="w-4 h-4 mr-2" />
                    Hire Freelancer
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      <Phone className="w-4 h-4 mr-2" />
                      Call
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setIsBookmarked(!isBookmarked)}
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                    </Button>
                  </div>
                </div>

                {/* Price Range */}
                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-green-700">Tarif Per Jam</span>
                    <span className="font-semibold text-green-900">Rp 150.000 - 200.000/jam</span>
                  </div>
                </div>

                {/* Download CV */}
                <Button variant="ghost" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Download CV (PDF)
                </Button>

                {/* Additional Info */}
                <Separator />
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>Jakarta, Indonesia</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-muted-foreground" />
                    <span>www.sarahdesigns.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span>Bergabung Maret 2020</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-orange-500" />
                    <span className="text-orange-600">Rata-rata balas dalam 1 jam</span>
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <h3 className="font-semibold mb-3">Top Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {["UI Design", "UX Research", "Figma", "Prototyping", "User Testing"].map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Statistics Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <Card key={stat.label}>
                  <CardContent className="p-4 text-center">
                    <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Progress Statistics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-orange-500" />
                  Performance Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Project Success Rate</span>
                    <span className="text-green-600 font-medium">98%</span>
                  </div>
                  <Progress value={98} className="h-2" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>On-Time Delivery</span>
                    <span className="text-blue-600 font-medium">95%</span>
                  </div>
                  <Progress value={95} className="h-2" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Client Satisfaction</span>
                    <span className="text-orange-500 font-medium">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Portfolio */}
            <Card>
              <CardHeader>
                <CardTitle>Portfolio</CardTitle>
                <CardDescription>Recent work and projects</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="recent" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="recent">Recent</TabsTrigger>
                    <TabsTrigger value="web">Web Design</TabsTrigger>
                    <TabsTrigger value="mobile">Mobile</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="recent" className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {portfolioItems.map((item) => (
                        <div key={item.id} className="group cursor-pointer">
                          <div className="relative overflow-hidden rounded-lg bg-muted">
                            <ImageWithFallback
                              src={item.image}
                              alt={item.title}
                              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute top-2 right-2">
                              <Badge variant="secondary" className="bg-white/90">
                                {item.category}
                              </Badge>
                            </div>
                          </div>
                          <div className="mt-3">
                            <h4 className="font-medium group-hover:text-blue-600 transition-colors">
                              {item.title}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Completed {item.completedDate}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="web" className="mt-6">
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Web design projects will be shown here.</p>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="mobile" className="mt-6">
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Mobile design projects will be shown here.</p>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}