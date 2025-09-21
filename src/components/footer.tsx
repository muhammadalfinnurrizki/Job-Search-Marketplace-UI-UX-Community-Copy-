import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Facebook, Twitter, Instagram, Linkedin, Mail } from "lucide-react";
import freelanceHubLogo from 'figma:asset/71b5b3fd39b4684c13b6826a77b15e60f2730f66.png';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="mb-4">
              <img src={freelanceHubLogo} alt="FreelanceHub" className="h-8 w-auto" />
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Platform freelance marketplace terpercaya yang menghubungkan 
              talenta terbaik dengan peluang kerja yang tepat.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <Linkedin className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Cari Pekerjaan</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cari Freelancer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kategori</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cara Kerja</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Dukungan</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Pusat Bantuan</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kontak Kami</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="font-semibold mb-2">Dapatkan Update Terbaru</h3>
              <p className="text-gray-400 text-sm">
                Berlangganan newsletter untuk mendapatkan tips dan peluang kerja terbaru
              </p>
            </div>
            <div className="flex w-full md:w-auto max-w-sm">
              <Input 
                placeholder="Email Anda" 
                className="bg-gray-800 border-gray-700 text-white"
              />
              <Button className="ml-2">
                <Mail className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2024 FreelanceHub. Semua hak dilindungi undang-undang.</p>
        </div>
      </div>
    </footer>
  );
}