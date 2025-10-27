import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Leaf, Target, Globe } from "lucide-react";
import heroImage from "@/assets/hero-agriculture.jpg";
import VideoModal from "./VideoModal";

const HeroSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <VideoModal open={isVideoOpen} onOpenChange={setIsVideoOpen} />
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Modern sustainable agriculture in Africa" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto animate-fade-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
            <Leaf className="h-4 w-4 text-primary-glow" />
            <span className="text-sm font-medium">Sustainable Agriculture Solutions</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Growing Africa's
            <span className="block bg-gradient-to-r from-primary-glow to-accent bg-clip-text text-transparent">
              Agricultural Future
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto font-light">
            Bridging farming communities across Africa with world-class fertilizers and agricultural 
            technology to boost productivity, sustainability, and prosperity.
          </p>

          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="flex items-center justify-center mb-2">
                <Target className="h-6 w-6 text-accent" />
              </div>
              <div className="text-2xl font-bold text-accent">12%</div>
              <div className="text-sm text-white/80">Current African fertilizer usage vs global average</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="flex items-center justify-center mb-2">
                <Globe className="h-6 w-6 text-primary-glow" />
              </div>
              <div className="text-2xl font-bold text-primary-glow">100+</div>
              <div className="text-sm text-white/80">Years of fertilizer innovation experience</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="flex items-center justify-center mb-2">
                <Leaf className="h-6 w-6 text-accent" />
              </div>
              <div className="text-2xl font-bold text-accent">Fair</div>
              <div className="text-sm text-white/80">Trade principles & sustainable practices</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="hero" 
              size="xl" 
              className="group"
              onClick={() => {
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Our Products
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="xl" 
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-primary"
              onClick={() => setIsVideoOpen(true)}
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Our Story
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
    </>
  );
};

export default HeroSection;