import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Story() {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-background">
      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-serif font-bold mb-6" data-testid="text-story-title">
            Our <span className="text-primary">Heritage</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed" data-testid="text-story-subtitle">
            A legacy of craftsmanship spanning generations, where tradition meets innovation 
            in every stitch and every curve.
          </p>
        </div>
      </section>

      {/* Main Story */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8" data-testid="story-content">
              <div className="space-y-4">
                <h2 className="text-4xl font-serif font-bold" data-testid="text-heritage-title">
                  Five Generations of Excellence
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-heritage-description-1">
                  For over five generations, our family has been dedicated to the art of hat making. 
                  What began as a small workshop in the heart of Europe has evolved into a renowned 
                  atelier that continues to honor traditional craftsmanship while embracing innovation.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-heritage-description-2">
                  Each piece in our collection represents hours of meticulous handwork, from the 
                  initial shaping of premium materials to the final finishing touches that make 
                  every hat uniquely ours.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center" data-testid="stat-experience">
                  <div className="text-3xl font-serif font-bold text-primary">150+</div>
                  <div className="text-muted-foreground">Years of Experience</div>
                </div>
                <div className="text-center" data-testid="stat-hats-crafted">
                  <div className="text-3xl font-serif font-bold text-primary">50,000+</div>
                  <div className="text-muted-foreground">Hats Crafted</div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <img 
                src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Artisan working on hat in traditional workshop" 
                className="rounded-xl shadow-lg w-full h-auto"
                data-testid="img-workshop"
              />
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" 
                  alt="Hands shaping felt material" 
                  className="rounded-lg shadow-md w-full h-auto"
                  data-testid="img-hands-shaping"
                />
                <img 
                  src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" 
                  alt="Traditional hat making tools" 
                  className="rounded-lg shadow-md w-full h-auto"
                  data-testid="img-tools"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4" data-testid="text-timeline-title">
              Our Journey
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="text-timeline-description">
              From humble beginnings to global recognition, discover the milestones that shaped our legacy.
            </p>
          </div>
          
          <div className="space-y-12" data-testid="timeline">
            <Card className="relative">
              <CardContent className="p-8">
                <div className="flex items-start space-x-6">
                  <Badge variant="outline" className="text-lg px-4 py-2 font-serif">1870</Badge>
                  <div>
                    <h3 className="text-xl font-serif font-semibold mb-2" data-testid="text-timeline-1870-title">
                      The Beginning
                    </h3>
                    <p className="text-muted-foreground" data-testid="text-timeline-1870-description">
                      Our founder, Heinrich Mueller, opens his first hat workshop in Vienna, 
                      specializing in traditional European hat making techniques.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="flex items-start space-x-6">
                  <Badge variant="outline" className="text-lg px-4 py-2 font-serif">1920</Badge>
                  <div>
                    <h3 className="text-xl font-serif font-semibold mb-2" data-testid="text-timeline-1920-title">
                      Innovation Era
                    </h3>
                    <p className="text-muted-foreground" data-testid="text-timeline-1920-description">
                      The second generation introduces new materials and techniques, 
                      expanding the workshop's reputation throughout Europe.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="flex items-start space-x-6">
                  <Badge variant="outline" className="text-lg px-4 py-2 font-serif">1960</Badge>
                  <div>
                    <h3 className="text-xl font-serif font-semibold mb-2" data-testid="text-timeline-1960-title">
                      Global Expansion
                    </h3>
                    <p className="text-muted-foreground" data-testid="text-timeline-1960-description">
                      Our hats reach international markets, becoming symbols of quality 
                      and craftsmanship across the globe.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="flex items-start space-x-6">
                  <Badge variant="outline" className="text-lg px-4 py-2 font-serif">2024</Badge>
                  <div>
                    <h3 className="text-xl font-serif font-semibold mb-2" data-testid="text-timeline-2024-title">
                      Modern Heritage
                    </h3>
                    <p className="text-muted-foreground" data-testid="text-timeline-2024-description">
                      Today, we continue our legacy with sustainable practices and ethical sourcing, 
                      bringing traditional craftsmanship to the modern world.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold mb-8" data-testid="text-values-title">
            What Drives Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card data-testid="value-passion">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-serif font-semibold mb-4">Passion</h3>
                <p className="text-muted-foreground">
                  Every hat is crafted with genuine love for the art of millinery and 
                  respect for traditional techniques.
                </p>
              </CardContent>
            </Card>
            <Card data-testid="value-quality">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-serif font-semibold mb-4">Quality</h3>
                <p className="text-muted-foreground">
                  We never compromise on materials or craftsmanship, ensuring each piece 
                  meets our exacting standards.
                </p>
              </CardContent>
            </Card>
            <Card data-testid="value-heritage">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-serif font-semibold mb-4">Heritage</h3>
                <p className="text-muted-foreground">
                  Honoring the past while embracing the future, we preserve traditional 
                  methods for generations to come.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
