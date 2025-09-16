import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, HandHeart, Recycle, Award, CheckCircle } from "lucide-react";

export default function Craftsmanship() {
  const processSteps = [
    {
      number: 1,
      title: "Material Selection",
      description: "Careful selection of premium, ethically-sourced materials."
    },
    {
      number: 2,
      title: "Hand Shaping",
      description: "Expert artisans shape each hat using traditional techniques."
    },
    {
      number: 3,
      title: "Finishing Touches",
      description: "Meticulous attention to details, bands, and final adjustments."
    },
    {
      number: 4,
      title: "Quality Control",
      description: "Rigorous inspection to ensure our high standards are met."
    }
  ];

  return (
    <div className="min-h-screen pt-20 pb-16 bg-background">
      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-serif font-bold mb-6" data-testid="text-craftsmanship-title">
            Ethical <span className="text-primary">Craftsmanship</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed" data-testid="text-craftsmanship-subtitle">
            We believe in responsible sourcing and sustainable practices. Every material is carefully selected 
            from trusted suppliers who share our commitment to quality and environmental stewardship.
          </p>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4" data-testid="value-sustainable-materials">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-semibold">Sustainable Materials</h3>
              <p className="text-muted-foreground">
                Ethically sourced wool, organic cotton, and recycled fibers from certified suppliers.
              </p>
            </div>
            <div className="text-center space-y-4" data-testid="value-fair-trade">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <HandHeart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-semibold">Fair Trade</h3>
              <p className="text-muted-foreground">
                Supporting artisan communities through fair wages and long-term partnerships.
              </p>
            </div>
            <div className="text-center space-y-4" data-testid="value-zero-waste">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Recycle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-semibold">Zero Waste</h3>
              <p className="text-muted-foreground">
                Minimal waste production with all scraps repurposed or recycled into new products.
              </p>
            </div>
            <div className="text-center space-y-4" data-testid="value-quality-assured">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-semibold">Quality Assured</h3>
              <p className="text-muted-foreground">
                Each hat undergoes rigorous quality control to ensure lasting durability and comfort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Making Process */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="rounded-2xl overflow-hidden">
            <CardContent className="p-8 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h2 className="text-3xl font-serif font-bold" data-testid="text-process-title">
                    The Making Process
                  </h2>
                  <div className="space-y-4">
                    {processSteps.map((step) => (
                      <div 
                        key={step.number}
                        className="flex items-start space-x-4"
                        data-testid={`process-step-${step.number}`}
                      >
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                          {step.number}
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1" data-testid={`process-step-title-${step.number}`}>
                            {step.title}
                          </h4>
                          <p className="text-muted-foreground" data-testid={`process-step-description-${step.number}`}>
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <img 
                    src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500" 
                    alt="Hat making process workshop collage" 
                    className="rounded-xl shadow-lg w-full h-auto"
                    data-testid="img-making-process"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4" data-testid="text-certifications-title">
              Our Certifications
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="text-certifications-description">
              We're proud to hold certifications that validate our commitment to ethical and sustainable practices.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card data-testid="certification-gots">
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="font-serif font-semibold mb-2">GOTS Certified</h3>
                <p className="text-muted-foreground text-sm">
                  Global Organic Textile Standard certification for our organic cotton materials.
                </p>
              </CardContent>
            </Card>
            
            <Card data-testid="certification-fair-trade">
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="font-serif font-semibold mb-2">Fair Trade</h3>
                <p className="text-muted-foreground text-sm">
                  Ensuring fair wages and ethical working conditions throughout our supply chain.
                </p>
              </CardContent>
            </Card>
            
            <Card data-testid="certification-carbon-neutral">
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="font-serif font-semibold mb-2">Carbon Neutral</h3>
                <p className="text-muted-foreground text-sm">
                  Our production process is completely carbon neutral through verified offset programs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Material Sources */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4" data-testid="text-materials-title">
              Premium Materials
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-materials-description">
              We source the finest materials from around the world, working directly with producers 
              who share our values of quality and sustainability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card data-testid="material-wool">
              <CardContent className="p-6">
                <Badge variant="outline" className="mb-4">Australia</Badge>
                <h3 className="font-serif font-semibold mb-2">Merino Wool</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Premium merino wool from ethically managed farms in Australia, 
                  known for its softness and temperature regulation.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Mulesing-free practices</li>
                  <li>• Sustainable grazing methods</li>
                  <li>• Animal welfare certified</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card data-testid="material-felt">
              <CardContent className="p-6">
                <Badge variant="outline" className="mb-4">Europe</Badge>
                <h3 className="font-serif font-semibold mb-2">Felt Materials</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Traditional felt made from the finest European rabbit and beaver fur, 
                  processed using time-honored techniques.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Sustainably sourced</li>
                  <li>• Traditional processing</li>
                  <li>• Water-resistant finish</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card data-testid="material-straw">
              <CardContent className="p-6">
                <Badge variant="outline" className="mb-4">Ecuador</Badge>
                <h3 className="font-serif font-semibold mb-2">Toquilla Straw</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Authentic Panama hat straw hand-harvested in Ecuador, 
                  supporting local communities and traditional weaving techniques.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Fair trade sourced</li>
                  <li>• Community supported</li>
                  <li>• UNESCO recognized craft</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
