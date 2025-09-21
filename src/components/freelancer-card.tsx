import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Star, MapPin, Clock, CheckCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface FreelancerCardProps {
  id: string;
  name: string;
  title: string;
  description: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  hourlyRate: string;
  location: string;
  responseTime: string;
  skills: string[];
  verified: boolean;
  completedProjects: number;
}

export function FreelancerCard({
  name,
  title,
  description,
  avatar,
  rating,
  reviewCount,
  hourlyRate,
  location,
  responseTime,
  skills,
  verified,
  completedProjects
}: FreelancerCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200 border border-border/50">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-4">
          <Avatar className="w-12 h-12">
            <AvatarImage src={avatar} alt={name} />
            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold">{name}</h3>
              {verified && (
                <CheckCircle className="w-4 h-4 text-primary" />
              )}
            </div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                {rating} ({reviewCount} ulasan)
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                {location}
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-1">
          {skills.slice(0, 4).map((skill, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {skill}
            </Badge>
          ))}
          {skills.length > 4 && (
            <Badge variant="outline" className="text-xs">
              +{skills.length - 4} lagi
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-muted-foreground">Tarif per jam</div>
            <div className="font-semibold text-primary">{hourlyRate}</div>
          </div>
          <div>
            <div className="text-muted-foreground">Proyek selesai</div>
            <div className="font-semibold">{completedProjects}</div>
          </div>
        </div>

        <div className="flex items-center text-sm text-muted-foreground">
          <Clock className="w-4 h-4 mr-2" />
          Respon dalam {responseTime}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm">
            Lihat Profil
          </Button>
          <Button size="sm">
            Hire Freelancer
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}