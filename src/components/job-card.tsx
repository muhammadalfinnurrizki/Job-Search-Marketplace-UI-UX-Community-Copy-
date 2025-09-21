import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Clock, MapPin, Star, Bookmark } from "lucide-react";

interface JobCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  budget: string;
  deadline: string;
  location: string;
  skills: string[];
  client: {
    name: string;
    rating: number;
    verified: boolean;
  };
  postedDate: string;
}

export function JobCard({ 
  title, 
  description, 
  category, 
  budget, 
  deadline, 
  location, 
  skills, 
  client, 
  postedDate,
  onViewDetail
}: JobCardProps & { onViewDetail?: () => void }) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200 border border-border/50">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <Badge variant="secondary" className="mb-2 text-xs">
              {category}
            </Badge>
            <h3 className="font-semibold line-clamp-2">{title}</h3>
          </div>
          <Button variant="ghost" size="sm">
            <Bookmark className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="py-3">
        <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {skills.slice(0, 3).map((skill, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {skill}
            </Badge>
          ))}
          {skills.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{skills.length - 3} lagi
            </Badge>
          )}
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center text-muted-foreground">
            <Clock className="w-4 h-4 mr-2" />
            Deadline: {deadline}
          </div>
          <div className="flex items-center text-muted-foreground">
            <MapPin className="w-4 h-4 mr-2" />
            {location}
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-3 border-t border-border/50">
        <div className="flex justify-between items-center w-full">
          <div>
            <div className="font-semibold text-primary">{budget}</div>
            <div className="text-xs text-muted-foreground">
              {client.name} 
              {client.verified && " ✓"}
              <span className="ml-2 inline-flex items-center">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 mr-1" />
                {client.rating}
              </span>
            </div>
          </div>
          <Button size="sm" variant="outline" onClick={onViewDetail}>
            Lihat Detail
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}