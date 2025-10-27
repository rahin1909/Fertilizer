import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Globe, Users, Award, ArrowRight } from "lucide-react";
import facilityImage from "@/assets/facility-production.jpg";

const AboutSection = () => {
  const values = [
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: "Global Reach",
      description: "Connecting African farmers to world-class agricultural solutions and global markets through our extensive supply chain network."
    },
    {
      icon: <Leaf className="h-8 w-8 text-primary" />,
      title: "Sustainability",
      description: "Promoting sustainable farming practices that enhance productivity while preserving environmental integrity for future generations."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Community Focus",
      description: "Empowering small-scale farmers with affordable, high-quality fertilizers and comprehensive agricultural support services."
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Quality Excellence",
      description: "Delivering fertilizers that meet national standards while maintaining competitive pricing for maximum farmer accessibility."
    }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-4">
            <Leaf className="h-4 w-4" />
            <span className="text-sm font-semibold">About County AgriTech</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Building Bridges to
            <span className="block text-primary">Agricultural Excellence</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            County Agritech & Infra Limited has evolved into a global leader with diverse expertise 
            across agriculture, logistics, and infrastructure development, all focused on transforming 
            African agriculture.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Text Content */}
          <div className="space-y-6 animate-fade-up">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To build a bridge between farming communities in Africa and the rest of the world, 
                uplifting livelihoods by reducing challenges, increasing on-farm productivity sustainably, 
                and providing reliable markets based on fair trade principles.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Approach</h3>
              <p className="text-muted-foreground leading-relaxed">
                We identify challenges in the agriculture supply chain and create globalized business solutions. 
                Our integrated model ensures African farmers receive world-class fertilizers that comply with 
                national standards at competitive prices.
              </p>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
              <h4 className="font-semibold text-primary mb-2">The Challenge We Address</h4>
              <p className="text-sm text-muted-foreground">
                Sub-Saharan Africa uses only 17kg of nutrients per hectare – just 12% of the global average 
                of 135kg per hectare. We're changing this through accessible, high-quality fertilizer solutions.
              </p>
            </div>

            <Button variant="hero" size="lg" className="group">
              Learn More About Our Impact
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Image */}
          <div className="animate-scale-in">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={facilityImage} 
                alt="Modern fertilizer production facility"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h4 className="text-xl font-bold mb-2">State-of-the-Art Production</h4>
                <p className="text-sm text-white/90">Advanced facilities ensuring quality and sustainability</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="card-elegant hover:border-primary/20 transition-all duration-300 animate-fade-up" style={{ animationDelay: `${index * 100}ms` }}>
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;