import { Button } from "./ui/button";
import { ArrowRight, Users, Briefcase, Shield } from "lucide-react";

interface CTASectionProps {
  onNavigate?: (page: string) => void;
}

export function CTASection({ onNavigate }: CTASectionProps) {
  return (
    <section className="py-16 bg-gradient-to-br from-primary via-primary to-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Siap Memulai Perjalanan Anda?
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan freelancer dan klien yang telah 
            mempercayai platform kami untuk menyelesaikan proyek mereka.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="text-center text-white">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-semibold mb-2">10.000+ Freelancer</h3>
            <p className="text-white/90 text-sm">
              Talent terbaik dari berbagai bidang keahlian
            </p>
          </div>
          
          <div className="text-center text-white">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="font-semibold mb-2">50.000+ Proyek</h3>
            <p className="text-white/90 text-sm">
              Berhasil diselesaikan dengan kepuasan tinggi
            </p>
          </div>
          
          <div className="text-center text-white">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="font-semibold mb-2">Pembayaran Aman</h3>
            <p className="text-white/90 text-sm">
              Sistem escrow yang melindungi kedua belah pihak
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            variant="secondary" 
            className="bg-white text-primary hover:bg-white/90"
            onClick={() => onNavigate?.('my-project')}
          >
            Daftar sebagai Freelancer
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-white text-white hover:bg-white hover:text-primary"
            onClick={() => onNavigate?.('freelancer-detail')}
          >
            Cari Freelancer
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}