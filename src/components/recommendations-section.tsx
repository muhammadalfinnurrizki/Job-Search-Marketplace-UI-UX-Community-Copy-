import { JobCard } from "./job-card";
import { FreelancerCard } from "./freelancer-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";

// Mock data
const mockJobs = [
  {
    id: "1",
    title: "Pengembangan Website E-commerce dengan React",
    description: "Membutuhkan developer berpengalaman untuk membangun platform e-commerce modern dengan fitur lengkap termasuk payment gateway, inventory management, dan admin dashboard.",
    category: "Web Development",
    budget: "Rp 15.000.000 - 25.000.000",
    deadline: "30 hari",
    location: "Remote",
    skills: ["React", "Node.js", "MongoDB", "Payment Gateway"],
    client: {
      name: "PT Tech Solutions",
      rating: 4.8,
      verified: true
    },
    postedDate: "2 hari lalu"
  },
  {
    id: "2",
    title: "Desain UI/UX untuk Aplikasi Mobile Banking",
    description: "Mencari designer UI/UX untuk merancang antarmuka aplikasi mobile banking yang user-friendly dan aman. Pengalaman dengan fintech sangat diutamakan.",
    category: "Design",
    budget: "Rp 8.000.000 - 12.000.000",
    deadline: "21 hari",
    location: "Jakarta",
    skills: ["Figma", "UI/UX Design", "Prototyping", "Mobile Design"],
    client: {
      name: "Bank Digital Indonesia",
      rating: 4.9,
      verified: true
    },
    postedDate: "1 hari lalu"
  },
  {
    id: "3",
    title: "Copywriter untuk Kampanye Digital Marketing",
    description: "Membutuhkan copywriter kreatif untuk kampanye digital marketing produk lifestyle. Harus bisa membuat konten engaging untuk berbagai platform social media.",
    category: "Writing",
    budget: "Rp 3.000.000 - 5.000.000",
    deadline: "14 hari",
    location: "Bandung",
    skills: ["Copywriting", "Content Marketing", "Social Media", "SEO"],
    client: {
      name: "Creative Agency",
      rating: 4.7,
      verified: true
    },
    postedDate: "3 hari lalu"
  }
];

const mockFreelancers = [
  {
    id: "1",
    name: "Ahmad Rizki",
    title: "Full Stack Developer",
    description: "Berpengalaman 5+ tahun dalam pengembangan web dan mobile applications. Spesialisasi dalam React, Node.js, dan React Native. Telah menangani 50+ proyek dengan tingkat kepuasan klien 98%.",
    avatar: "/api/placeholder/100/100",
    rating: 4.9,
    reviewCount: 47,
    hourlyRate: "Rp 150.000/jam",
    location: "Jakarta",
    responseTime: "1 jam",
    skills: ["React", "Node.js", "MongoDB", "React Native", "AWS"],
    verified: true,
    completedProjects: 52
  },
  {
    id: "2",
    name: "Sari Indah",
    title: "UI/UX Designer",
    description: "Designer berpengalaman dengan fokus pada user experience dan modern design trends. Mahir dalam Figma, Adobe Creative Suite, dan prototyping tools. Portfolio mencakup fintech, e-commerce, dan SaaS applications.",
    avatar: "/api/placeholder/100/100",
    rating: 4.8,
    reviewCount: 32,
    hourlyRate: "Rp 120.000/jam",
    location: "Bandung",
    responseTime: "2 jam",
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research", "Illustration"],
    verified: true,
    completedProjects: 38
  },
  {
    id: "3",
    name: "Budi Santoso",
    title: "Digital Marketing Specialist",
    description: "Marketing strategist dengan track record meningkatkan ROI klien hingga 300%. Expertise dalam SEO/SEM, social media marketing, content strategy, dan marketing automation.",
    avatar: "/api/placeholder/100/100",
    rating: 4.7,
    reviewCount: 28,
    hourlyRate: "Rp 100.000/jam",
    location: "Surabaya",
    responseTime: "3 jam",
    skills: ["SEO", "Google Ads", "Facebook Ads", "Content Marketing", "Analytics"],
    verified: true,
    completedProjects: 43
  }
];

interface RecommendationsSectionProps {
  onJobDetailClick?: () => void;
  onNavigate?: (page: string) => void;
}

export function RecommendationsSection({ onJobDetailClick, onNavigate }: RecommendationsSectionProps) {
  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Rekomendasi untuk Anda</h2>
          <p className="text-muted-foreground text-lg">
            Temukan pekerjaan dan freelancer terbaik yang sesuai dengan kebutuhan Anda
          </p>
        </div>

        <Tabs defaultValue="jobs" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="jobs">Pekerjaan Terbaru</TabsTrigger>
            <TabsTrigger value="freelancers">Freelancer Terbaik</TabsTrigger>
          </TabsList>
          
          <TabsContent value="jobs" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockJobs.map((job) => (
                <JobCard key={job.id} {...job} onViewDetail={onJobDetailClick} />
              ))}
            </div>
            <div className="text-center">
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => onNavigate?.('job-detail')}
              >
                Lihat Semua Pekerjaan
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="freelancers" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockFreelancers.map((freelancer) => (
                <FreelancerCard key={freelancer.id} {...freelancer} />
              ))}
            </div>
            <div className="text-center">
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => onNavigate?.('freelancer-detail')}
              >
                Lihat Semua Freelancer
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}