import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Users, Leaf, Globe, ArrowRight } from "lucide-react";
import impactImage from "@/assets/impact-comparison.jpg";

const ImpactSection = () => {
  const stats = [
    {
      icon: <TrendingUp className="h-6 w-6 text-accent" />,
      value: "300%",
      label: "Average Yield Increase",
      description: "Farmers using our fertilizers see significant productivity improvements"
    },
    {
      icon: <Users className="h-6 w-6 text-primary" />,
      value: "10,000+",
      label: "Farmers Supported",
      description: "Small-scale farmers across Africa benefiting from our solutions"
    },
    {
      icon: <Leaf className="h-6 w-6 text-secondary" />,
      value: "85%",
      label: "Sustainable Practices",
      description: "Of our products promote environmentally responsible farming"
    },
    {
      icon: <Globe className="h-6 w-6 text-accent" />,
      value: "15+",
      label: "Countries Served",
      description: "Growing presence across African agricultural markets"
    }
  ];

  const impacts = [
    {
      title: "Increased Productivity",
      description: "Our fertilizers help farmers achieve optimal crop yields, transforming subsistence farming into profitable enterprises.",
      icon: <TrendingUp className="h-5 w-5 text-primary" />
    },
    {
      title: "Soil Health Improvement", 
      description: "Long-term soil fertility enhancement through our organic and balanced fertilizer formulations.",
      icon: <Leaf className="h-5 w-5 text-primary" />
    },
    {
      title: "Economic Empowerment",
      description: "Fair pricing and accessible financing help farmers invest in their future and community development.",
      icon: <Users className="h-5 w-5 text-primary" />
    },
    {
      title: "Environmental Sustainability",
      description: "Promoting sustainable agricultural practices that preserve the environment for future generations.",
      icon: <Globe className="h-5 w-5 text-primary" />
    }
  ];

  return (
    <section id="impact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-4">
            <TrendingUp className="h-4 w-4" />
            <span className="text-sm font-semibold">Our Impact</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Transforming African
            <span className="block text-primary">Agriculture</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Measurable results that demonstrate our commitment to improving agricultural productivity 
            and farmer livelihoods across Africa.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="card-elegant text-center hover:border-primary/20 transition-all duration-300 animate-fade-up" style={{ animationDelay: `${index * 100}ms` }}>
              <CardContent className="p-6">
                <div className="flex justify-center mb-3">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-sm font-semibold text-primary mb-2">{stat.label}</div>
                <p className="text-xs text-muted-foreground leading-relaxed">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Impact Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="animate-scale-in">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={impactImage} 
                alt="Before and after comparison showing improved crop yields"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h4 className="text-xl font-bold mb-2">Real Results</h4>
                <p className="text-sm text-white/90">Visible transformation in crop health and yield</p>
              </div>
              
              {/* Badge Overlay */}
              <div className="absolute top-6 right-6">
                <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  300% Improvement
                </div>
              </div>
            </div>
          </div>

          {/* Impact Points */}
          <div className="space-y-6 animate-fade-up">
            <h3 className="text-2xl font-bold text-foreground mb-6">Creating Lasting Change</h3>
            {impacts.map((impact, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-background rounded-lg border border-border hover:border-primary/30 transition-colors duration-300">
                <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                  {impact.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">{impact.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{impact.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sustainability Promise */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center animate-fade-up">
          <div className="max-w-3xl mx-auto">
            <Leaf className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Our Commitment to Sustainability
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              We believe in agricultural practices that not only increase productivity today but also 
              preserve the land for future generations. Our products and practices are designed with 
              environmental stewardship at their core.
            </p>
            <Button variant="hero" size="lg" className="group">
              Learn About Our Sustainability Practices
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;