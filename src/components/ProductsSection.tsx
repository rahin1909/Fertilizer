import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, Leaf, Zap, Shield, Beaker } from "lucide-react";

const ProductsSection = () => {
  const products = [
    {
      name: "O.P.F. (Organic Phosphate Fertiliser)",
      category: "Organic Fertilizer",
      icon: <Leaf className="h-8 w-8 text-primary" />,
      description: "Premium organic phosphate fertilizer designed to enhance soil fertility naturally while promoting sustainable crop growth.",
      benefits: [
        "Enhanced soil phosphorus availability",
        "Improved root development",
        "Long-lasting nutrient release",
        "Environmentally sustainable"
      ],
      specs: "Available in 50kg bags",
      color: "bg-primary/10 border-primary/20 text-primary"
    },
    {
      name: "Urea Fertilizer",
      category: "Nitrogen Fertilizer", 
      icon: <Zap className="h-8 w-8 text-accent" />,
      description: "High-quality urea fertilizer providing essential nitrogen for rapid plant growth and improved crop yields.",
      benefits: [
        "46% nitrogen content",
        "Quick nutrient uptake",
        "Versatile application methods",
        "Cost-effective solution"
      ],
      specs: "Available in 50kg bags",
      color: "bg-accent/10 border-accent/20 text-accent"
    },
    {
      name: "Bio Hunter",
      category: "Bio Pesticide",
      icon: <Shield className="h-8 w-8 text-secondary" />,
      description: "Neem-based botanical bio-pesticide that provides comprehensive plant protection while supporting natural growth.",
      benefits: [
        "Broad spectrum pest control",
        "Safe for beneficial insects",
        "Organic and eco-friendly",
        "Compatible with other inputs"
      ],
      specs: "200ml covers 1 hectare",
      color: "bg-secondary/10 border-secondary/20 text-secondary"
    },
    {
      name: "Custom Fertilizer Blends",
      category: "Soil-Specific Solutions",
      icon: <Beaker className="h-8 w-8 text-primary" />,
      description: "Tailored fertilizer formulations based on specific soil characteristics and crop requirements for optimal results.",
      benefits: [
        "Soil-specific formulations",
        "Customized nutrient ratios",
        "Professional soil analysis",
        "Maximized ROI for farmers"
      ],
      specs: "Custom packaging available",
      color: "bg-primary/10 border-primary/20 text-primary"
    }
  ];

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-4">
            <Beaker className="h-4 w-4" />
            <span className="text-sm font-semibold">Our Product Portfolio</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Premium Agricultural
            <span className="block text-primary">Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From organic fertilizers to bio-pesticides and custom blends, we provide comprehensive 
            agricultural inputs designed to maximize productivity while maintaining sustainability.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {products.map((product, index) => (
            <Card key={index} className="card-elegant group hover:border-primary/30 transition-all duration-300 animate-fade-up" style={{ animationDelay: `${index * 150}ms` }}>
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-lg ${product.color.split(' ')[0]} ${product.color.split(' ')[1]}`}>
                      {product.icon}
                    </div>
                    <div>
                      <Badge variant="secondary" className="mb-2 text-xs">
                        {product.category}
                      </Badge>
                      <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                        {product.name}
                      </CardTitle>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
                
                <div>
                  <h4 className="font-semibold text-sm text-foreground mb-2">Key Benefits:</h4>
                  <ul className="space-y-1">
                    {product.benefits.map((benefit, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground">Packaging</p>
                    <p className="text-sm font-medium text-foreground">{product.specs}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="text-xs">
                      <Download className="h-3 w-3 mr-1" />
                      Specs
                    </Button>
                    <Button variant="hero" size="sm" className="text-xs">
                      Get Quote
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-primary/5 border border-primary/20 rounded-2xl p-8 animate-fade-up">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Need a Custom Solution?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our team of agricultural experts can create tailored fertilizer formulations based on your 
            specific soil conditions and crop requirements. Get professional soil analysis and custom recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg">
              Request Soil Analysis
            </Button>
            <Button variant="outline" size="lg">
              Download Product Catalog
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;