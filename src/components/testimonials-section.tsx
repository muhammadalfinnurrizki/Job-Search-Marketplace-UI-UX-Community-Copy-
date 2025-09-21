import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Andi Wijaya",
    role: "CEO, StartupTech",
    avatar: "https://images.unsplash.com/photo-1752118464988-2914fb27d0f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlcnNvbiUyMHRlc3RpbW9uaWFsfGVufDF8fHx8MTc1ODMwOTQ4MXww&ixlib=rb-4.1.0&q=80&w=1080",
    content: "FreelanceHub membantu kami menemukan developer terbaik untuk proyek aplikasi mobile kami. Prosesnya sangat mudah dan hasilnya melampaui ekspektasi!",
    rating: 5
  },
  {
    id: 2,
    name: "Maya Sari",
    role: "Marketing Director, E-Commerce Plus",
    avatar: "/api/placeholder/80/80",
    content: "Platform yang luar biasa untuk mencari talent kreatif. Tim designer yang kami hire melalui FreelanceHub berhasil meningkatkan conversion rate website kami hingga 40%.",
    rating: 5
  },
  {
    id: 3,
    name: "Rudi Hartono",
    role: "Freelance Developer",
    avatar: "/api/placeholder/80/80",
    content: "Sebagai freelancer, FreelanceHub memberikan akses ke klien-klien berkualitas tinggi. Payment system yang aman dan transparan membuat saya lebih nyaman bekerja.",
    rating: 5
  },
  {
    id: 4,
    name: "Lisa Chen",
    role: "Product Manager, TechCorp",
    avatar: "/api/placeholder/80/80",
    content: "Sistem escrow dan milestone yang jelas membuat kolaborasi dengan freelancer menjadi lebih terstruktur dan aman. Highly recommended!",
    rating: 5
  }
];

export function TestimonialsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Apa Kata Mereka</h2>
          <p className="text-muted-foreground text-lg">
            Ribuan klien dan freelancer telah mempercayai platform kami
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="border border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-sm text-muted-foreground mb-6 line-clamp-4">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}