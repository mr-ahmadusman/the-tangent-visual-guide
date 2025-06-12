
import React from 'react';
import CalculusVisualizer from '@/components/CalculusVisualizer';
import ConceptExplainer from '@/components/ConceptExplainer';
import TechExplainer from '@/components/TechExplainer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Index = () => {
  return (
    <div className="min-h-screen hero-gradient">
      <div className="container mx-auto px-4 py-8 space-y-12">
        {/* Enhanced Hero Section */}
        <div className="text-center space-y-8 py-16">
          <div className="space-y-6">
            <h1 className="text-6xl md:text-8xl font-bold text-white drop-shadow-2xl animate-fade-in">
              🧮 Calculus Visualization
            </h1>
            <h2 className="text-3xl md:text-4xl font-semibold text-white/90 animate-fade-in animate-bounce-slow">
              ✨ Derivatives & Tangent Lines ✨
            </h2>
          </div>
          
          <p className="text-xl md:text-2xl text-white/80 max-w-5xl mx-auto leading-relaxed animate-fade-in font-medium">
            🚀 اس پروجیکٹ میں آپ calculus کے concepts کو interactive visualization کے ذریعے سیکھ سکتے ہیں۔ 
            یہ React, TypeScript, اور Tailwind CSS کے ساتھ بنایا گیا ہے - جو HTML/CSS/Bootstrap سے کہیں زیادہ طاقتور ہے! 
            📊 Real-time graphs اور calculations کے ساتھ mathematics کو دیکھیں!
          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-10">
            <Badge className="math-gradient-blue text-white px-6 py-3 text-lg font-semibold">📈 Interactive Graphs</Badge>
            <Badge className="math-gradient-purple text-white px-6 py-3 text-lg font-semibold">⚡ Real-time Calculations</Badge>
            <Badge className="math-gradient-green text-white px-6 py-3 text-lg font-semibold">🎓 Step-by-step Learning</Badge>
            <Badge className="math-gradient-orange text-white px-6 py-3 text-lg font-semibold">🔧 Multiple Functions</Badge>
          </div>
        </div>

        {/* Enhanced Features Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="function-card interactive-card animate-scale-in">
            <CardContent className="p-8 text-center space-y-4">
              <div className="w-16 h-16 mx-auto math-gradient-blue rounded-full flex items-center justify-center text-white text-3xl font-bold">
                📊
              </div>
              <h3 className="text-2xl font-bold">Interactive Visualization</h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                Mouse کو graph پر move کریں اور real-time میں tangent lines اور derivatives کی changes دیکھیں
              </p>
            </CardContent>
          </Card>

          <Card className="function-card interactive-card animate-scale-in">
            <CardContent className="p-8 text-center space-y-4">
              <div className="w-16 h-16 mx-auto math-gradient-purple rounded-full flex items-center justify-center text-white text-3xl font-bold">
                ⚡
              </div>
              <h3 className="text-2xl font-bold">Live Calculations</h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                Derivative values, slopes, اور coordinates فوری طور پر calculate ہو کر display ہوتے ہیں
              </p>
            </CardContent>
          </Card>

          <Card className="function-card interactive-card animate-scale-in">
            <CardContent className="p-8 text-center space-y-4">
              <div className="w-16 h-16 mx-auto math-gradient-green rounded-full flex items-center justify-center text-white text-3xl font-bold">
                🧠
              </div>
              <h3 className="text-2xl font-bold">Learn Step-by-Step</h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                Calculus concepts کی تفصیلی وضاحت practical examples اور applications کے ساتھ
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Technology Explanation */}
        <section className="animate-fade-in">
          <TechExplainer />
        </section>

        {/* Main Visualizer */}
        <section className="animate-fade-in">
          <CalculusVisualizer />
        </section>

        {/* Concept Explainer */}
        <section className="animate-fade-in">
          <ConceptExplainer />
        </section>

        {/* Enhanced Footer */}
        <footer className="text-center py-12 border-t-2 border-white/20 bg-white/10 backdrop-blur-lg rounded-2xl">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white">🎯 Ready to Master Calculus?</h3>
            <p className="text-white/80 max-w-3xl mx-auto text-lg leading-relaxed">
              یہ interactive tool calculus concepts کو visual اور intuitive بناتا ہے۔ اسے استعمال کر کے 
              derivatives کو سمجھیں، tangent lines explore کریں، اور hands-on learning کے ذریعے 
              mathematical intuition بنائیں۔
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-lg text-white/70">
              <span className="flex items-center gap-2">⚛️ Built with React & TypeScript</span>
              <span>•</span>
              <span className="flex items-center gap-2">🎨 Interactive Canvas Graphics</span>
              <span>•</span>
              <span className="flex items-center gap-2">🧮 Real-time Mathematical Calculations</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
