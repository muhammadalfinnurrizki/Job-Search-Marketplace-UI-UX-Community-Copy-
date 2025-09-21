import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { 
  Clock, 
  MapPin, 
  DollarSign, 
  Star, 
  Bookmark, 
  Share2,
  CheckCircle,
  MessageSquare,
  Users,
  Calendar,
  FileText,
  Shield,
  Flag,
  Send
} from "lucide-react";
import { useState } from "react";

// Mock job data
const jobData = {
  id: "1",
  title: "Pengembangan Website E-commerce dengan React",
  description: `Kami membutuhkan developer berpengalaman untuk membangun platform e-commerce modern dan responsif. 

**Scope Pekerjaan:**
- Pengembangan frontend menggunakan React.js dan TypeScript
- Integrasi dengan backend API (sudah tersedia)
- Implementasi payment gateway (Midtrans/Xendit)
- Dashboard admin untuk manajemen produk dan pesanan
- Fitur keranjang belanja, wishlist, dan checkout
- Sistem review dan rating produk
- Responsive design untuk mobile dan desktop

**Deliverables:**
- Source code lengkap dengan dokumentasi
- Testing dan bug fixing
- Deployment ke server production
- Training basic untuk tim internal

**Requirements:**
- Minimal 3 tahun pengalaman React.js
- Portfolio e-commerce projects
- Familiar dengan payment gateway Indonesia
- Komunikasi dalam Bahasa Indonesia
- Available untuk meeting mingguan`,
  category: "Web Development",
  subcategory: "Frontend Development",
  budget: {
    min: 15000000,
    max: 25000000,
    type: "fixed"
  },
  deadline: "2024-03-15",
  location: "Remote",
  skills: ["React", "TypeScript", "Node.js", "MongoDB", "Payment Gateway", "E-commerce"],
  status: "open",
  postedDate: "2024-01-15",
  proposalsCount: 12,
  client: {
    id: "client1",
    name: "PT Tech Solutions Indonesia",
    avatar: "/api/placeholder/60/60",
    rating: 4.8,
    reviewCount: 24,
    verified: true,
    memberSince: "2022",
    totalSpent: "Rp 150.000.000",
    hireRate: 85,
    location: "Jakarta, Indonesia",
    description: "Tech company specializing in digital transformation solutions"
  },
  relatedJobs: [
    {
      id: "2",
      title: "Mobile App Development - Flutter",
      budget: "Rp 10.000.000 - 18.000.000",
      proposals: 8
    },
    {
      id: "3", 
      title: "UI/UX Design untuk Dashboard Admin",
      budget: "Rp 5.000.000 - 8.000.000",
      proposals: 15
    }
  ]
};

export function JobDetailPage() {
  const [proposalText, setProposalText] = useState("");
  const [proposalBudget, setProposalBudget] = useState("");
  const [proposalDeadline, setProposalDeadline] = useState("");
  const [isBookmarked, setIsBookmarked] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(new Date(dateString));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="secondary">{jobData.category}</Badge>
                <Badge variant="outline">{jobData.subcategory}</Badge>
                <Badge 
                  variant={jobData.status === 'open' ? 'default' : 'secondary'}
                  className={jobData.status === 'open' ? 'bg-green-500' : ''}
                >
                  {jobData.status === 'open' ? 'Open' : 'Closed'}
                </Badge>
              </div>
              
              <h1 className="text-2xl lg:text-3xl font-bold mb-4">
                {jobData.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <div className="flex items-center">
                  <DollarSign className="w-4 h-4 mr-1" />
                  {formatCurrency(jobData.budget.min)} - {formatCurrency(jobData.budget.max)}
                </div>
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  Deadline: {formatDate(jobData.deadline)}
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {jobData.location}
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  {jobData.proposalsCount} proposal
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setIsBookmarked(!isBookmarked)}
              >
                <Bookmark className={`w-4 h-4 mr-2 ${isBookmarked ? 'fill-current' : ''}`} />
                {isBookmarked ? 'Tersimpan' : 'Simpan'}
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Bagikan
              </Button>
              <Button variant="outline" size="sm">
                <Flag className="w-4 h-4 mr-2" />
                Laporkan
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Job Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Description */}
            <Card>
              <CardHeader>
                <CardTitle>Deskripsi Pekerjaan</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <div className="whitespace-pre-line text-foreground">
                  {jobData.description}
                </div>
              </CardContent>
            </Card>

            {/* Skills Required */}
            <Card>
              <CardHeader>
                <CardTitle>Skill yang Dibutuhkan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {jobData.skills.map((skill, index) => (
                    <Badge key={index} variant="outline" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Proposal Submission */}
            <Card>
              <CardHeader>
                <CardTitle>Ajukan Proposal</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Proposal Anda</label>
                  <Textarea
                    placeholder="Jelaskan mengapa Anda cocok untuk pekerjaan ini, pengalaman relevan, dan pendekatan yang akan Anda gunakan..."
                    value={proposalText}
                    onChange={(e) => setProposalText(e.target.value)}
                    className="mt-2 min-h-[120px]"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Budget Anda</label>
                    <Input
                      placeholder="Rp 20.000.000"
                      value={proposalBudget}
                      onChange={(e) => setProposalBudget(e.target.value)}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Estimasi Waktu</label>
                    <Input
                      placeholder="25 hari"
                      value={proposalDeadline}
                      onChange={(e) => setProposalDeadline(e.target.value)}
                      className="mt-2"
                    />
                  </div>
                </div>
                
                <Button className="w-full">
                  <Send className="w-4 h-4 mr-2" />
                  Kirim Proposal
                </Button>
                
                <p className="text-xs text-muted-foreground">
                  Dengan mengirim proposal, Anda menyetujui syarat dan ketentuan platform.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Client Info & Actions */}
          <div className="space-y-6">
            {/* Client Information */}
            <Card>
              <CardHeader>
                <CardTitle>Tentang Client</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={jobData.client.avatar} alt={jobData.client.name} />
                    <AvatarFallback>{jobData.client.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{jobData.client.name}</h3>
                      {jobData.client.verified && (
                        <CheckCircle className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{jobData.client.description}</p>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Rating</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{jobData.client.rating}</span>
                      <span className="text-sm text-muted-foreground">({jobData.client.reviewCount} ulasan)</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Member sejak</span>
                    <span className="font-semibold">{jobData.client.memberSince}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Total spending</span>
                    <span className="font-semibold">{jobData.client.totalSpent}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Hire rate</span>
                    <span className="font-semibold">{jobData.client.hireRate}%</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Lokasi</span>
                    <span className="font-semibold">{jobData.client.location}</span>
                  </div>
                </div>

                <Separator />

                <Button variant="outline" className="w-full">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Kirim Pesan
                </Button>
              </CardContent>
            </Card>

            {/* Project Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Statistik Proyek</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Proposal diterima</span>
                    <span>{jobData.proposalsCount}</span>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-primary">{jobData.proposalsCount}</div>
                    <div className="text-xs text-muted-foreground">Proposal</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-secondary">5 hari</div>
                    <div className="text-xs text-muted-foreground">Tersisa</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security Info */}
            <Card>
              <CardHeader>
                <CardTitle>Keamanan & Pembayaran</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>Escrow payment protection</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Client verified</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <FileText className="w-4 h-4 text-green-500" />
                  <span>Kontrak digital tersedia</span>
                </div>
              </CardContent>
            </Card>

            {/* Related Jobs */}
            <Card>
              <CardHeader>
                <CardTitle>Pekerjaan Serupa</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {jobData.relatedJobs.map((job) => (
                  <div key={job.id} className="p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                    <h4 className="font-medium text-sm line-clamp-2 mb-2">{job.title}</h4>
                    <div className="flex justify-between items-center text-xs text-muted-foreground">
                      <span>{job.budget}</span>
                      <span>{job.proposals} proposal</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}