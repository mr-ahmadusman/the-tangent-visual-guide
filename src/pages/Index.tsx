
import React from 'react';
import CalculusVisualizer from '@/components/CalculusVisualizer';
import ConceptExplainer from '@/components/ConceptExplainer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-amber-50">
      <div className="container mx-auto px-4 py-8 space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-6 py-12">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold math-gradient bg-clip-text text-transparent animate-fade-in">
              Calculus Visualization
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 animate-fade-in">
              Derivatives & Tangent Lines
            </h2>
          </div>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed animate-fade-in">
            Discover the beauty of calculus through interactive visualizations. Explore how derivatives work, 
            understand tangent lines, and see mathematics come to life with real-time calculations and 
            stunning visual representations.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Badge className="bg-math-primary text-white px-4 py-2 text-sm">Interactive Graphs</Badge>
            <Badge className="bg-math-secondary text-white px-4 py-2 text-sm">Real-time Calculations</Badge>
            <Badge className="bg-math-accent text-white px-4 py-2 text-sm">Step-by-step Learning</Badge>
            <Badge className="bg-math-success text-white px-4 py-2 text-sm">Multiple Functions</Badge>
          </div>
        </div>

        {/* Features Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="function-card animate-scale-in">
            <CardContent className="p-6 text-center space-y-3">
              <div className="w-12 h-12 mx-auto bg-math-primary rounded-full flex items-center justify-center text-white text-xl font-bold">
                📈
              </div>
              <h3 className="text-lg font-semibold">Interactive Visualization</h3>
              <p className="text-sm text-muted-foreground">
                Move your mouse across function graphs to see tangent lines and derivatives change in real-time
              </p>
            </CardContent>
          </Card>

          <Card className="function-card animate-scale-in">
            <CardContent className="p-6 text-center space-y-3">
              <div className="w-12 h-12 mx-auto bg-math-secondary rounded-full flex items-center justify-center text-white text-xl font-bold">
                🧮
              </div>
              <h3 className="text-lg font-semibold">Live Calculations</h3>
              <p className="text-sm text-muted-foreground">
                See derivative values, slopes, and coordinates calculated instantly as you explore different points
              </p>
            </CardContent>
          </Card>

          <Card className="function-card animate-scale-in">
            <CardContent className="p-6 text-center space-y-3">
              <div className="w-12 h-12 mx-auto bg-math-accent rounded-full flex items-center justify-center text-white text-xl font-bold">
                🎓
              </div>
              <h3 className="text-lg font-semibold">Learn Step-by-Step</h3>
              <p className="text-sm text-muted-foreground">
                Comprehensive explanations of calculus concepts with practical examples and applications
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Visualizer */}
        <section className="animate-fade-in">
          <CalculusVisualizer />
        </section>

        {/* Concept Explainer */}
        <section className="animate-fade-in">
          <ConceptExplainer />
        </section>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-border">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Ready to Master Calculus?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              This interactive tool makes calculus concepts visual and intuitive. Use it to understand 
              derivatives, explore tangent lines, and build your mathematical intuition through hands-on learning.
            </p>
            <div className="flex justify-center space-x-4 text-sm text-muted-foreground">
              <span>Built with React & TypeScript</span>
              <span>•</span>
              <span>Interactive Canvas Graphics</span>
              <span>•</span>
              <span>Real-time Mathematical Calculations</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
