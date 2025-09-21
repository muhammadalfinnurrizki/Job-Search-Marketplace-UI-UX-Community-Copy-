import { Navbar } from "./components/navbar";
import { HeroSection } from "./components/hero-section";
import { RecommendationsSection } from "./components/recommendations-section";
import { TestimonialsSection } from "./components/testimonials-section";
import { CTASection } from "./components/cta-section";
import { Footer } from "./components/footer";
import { JobDetailPage } from "./components/job-detail-page";
import { FreelancerDetailPage } from "./components/freelancer-detail-page";
import { MyProjectPage } from "./components/my-project-page";
import { PaymentPage } from "./components/payment-page";
import { useState } from "react";

type PageType = 'home' | 'job-detail' | 'freelancer-detail' | 'my-project' | 'payment';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const handleJobDetailClick = () => {
    setCurrentPage('job-detail');
  };

  const handleNavigate = (page: string) => {
    // Handle different navigation scenarios
    if (page === 'home') {
      setCurrentPage('home');
    } else if (page === 'job-detail') {
      setCurrentPage('job-detail');
    } else if (page === 'freelancer-detail') {
      setCurrentPage('freelancer-detail');
    } else if (page === 'my-project') {
      setCurrentPage('my-project');
    } else if (page === 'payment') {
      setCurrentPage('payment');
    } else {
      // Default to home for any unknown pages
      setCurrentPage('home');
    }
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar 
        showBackButton={currentPage !== 'home'} 
        onBackClick={handleBackToHome}
        onNavigate={handleNavigate}
        currentPage={currentPage}
      />
      <main>
        {currentPage === 'home' && (
          <>
            <HeroSection onNavigate={handleNavigate} />
            <RecommendationsSection onJobDetailClick={handleJobDetailClick} onNavigate={handleNavigate} />
            <TestimonialsSection />
            <CTASection onNavigate={handleNavigate} />
          </>
        )}
        {currentPage === 'job-detail' && <JobDetailPage />}
        {currentPage === 'freelancer-detail' && <FreelancerDetailPage onNavigate={handleNavigate} />}
        {currentPage === 'my-project' && <MyProjectPage userType="client" />}
        {currentPage === 'payment' && <PaymentPage />}
      </main>
      <Footer />
    </div>
  );
}