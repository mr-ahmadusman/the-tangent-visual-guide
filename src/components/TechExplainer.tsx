
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const TechExplainer = () => {
  return (
    <div className="w-full max-w-7xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-white drop-shadow-lg">
          🚀 Modern Web Technologies Used
        </h2>
        <p className="text-xl text-white/80">
          This project is built with much more advanced technologies than HTML/CSS/Bootstrap
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="function-card interactive-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="w-10 h-10 math-gradient-blue rounded-lg flex items-center justify-center text-white font-bold">
                ⚛️
              </div>
              React Framework
              <Badge className="bg-blue-500 text-white">Modern</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm leading-relaxed">
              <strong>React</strong> is a powerful JavaScript library used for building interactive user interfaces.
            </p>
            <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
              <li>Component-based architecture</li>
              <li>Real-time state management</li>
              <li>Virtual DOM for better performance</li>
              <li>Reusable UI components</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="function-card interactive-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="w-10 h-10 math-gradient-purple rounded-lg flex items-center justify-center text-white font-bold">
                📘
              </div>
              TypeScript
              <Badge className="bg-purple-500 text-white">Type Safety</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm leading-relaxed">
              <strong>TypeScript</strong> is an enhanced version of JavaScript that provides type checking.
            </p>
            <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
              <li>Better error detection</li>
              <li>Improved code reliability</li>
              <li>Enhanced developer experience</li>
              <li>Better IDE support</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="function-card interactive-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="w-10 h-10 math-gradient-green rounded-lg flex items-center justify-center text-white font-bold">
                🎨
              </div>
              Tailwind CSS
              <Badge className="bg-green-500 text-white">Utility-First</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm leading-relaxed">
              <strong>Tailwind CSS</strong> is a utility-first CSS framework that's much more flexible than Bootstrap.
            </p>
            <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
              <li>Custom design system</li>
              <li>Responsive design</li>
              <li>Better performance</li>
              <li>More customization options</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="function-card interactive-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="w-10 h-10 math-gradient-orange rounded-lg flex items-center justify-center text-white font-bold">
                🧮
              </div>
              Canvas API
              <Badge className="bg-orange-500 text-white">Graphics</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm leading-relaxed">
              <strong>HTML5 Canvas</strong> is used to create mathematical graphs and interactive visualizations.
            </p>
            <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
              <li>Real-time graph rendering</li>
              <li>Interactive mouse tracking</li>
              <li>Smooth animations</li>
              <li>Mathematical precision</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="function-card interactive-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="w-10 h-10 math-gradient rounded-lg flex items-center justify-center text-white font-bold">
                🔧
              </div>
              Vite Build Tool
              <Badge className="bg-pink-500 text-white">Fast</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm leading-relaxed">
              <strong>Vite</strong> is a modern build tool that makes development fast and efficient.
            </p>
            <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
              <li>Lightning fast hot reload</li>
              <li>Optimized production builds</li>
              <li>Modern ES modules support</li>
              <li>Better development experience</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="function-card interactive-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
                ✨
              </div>
              Shadcn/UI
              <Badge className="bg-indigo-500 text-white">Components</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm leading-relaxed">
              <strong>Shadcn/UI</strong> provides modern and accessible UI components that are better than Bootstrap.
            </p>
            <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
              <li>Accessible by default</li>
              <li>Customizable components</li>
              <li>Modern design patterns</li>
              <li>Better user experience</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="function-card">
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            🆚 Traditional vs Modern Approach
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-red-600">❌ Old Way (HTML/CSS/Bootstrap)</h3>
              <ul className="space-y-2 text-sm">
                <li>• Static HTML pages</li>
                <li>• Limited interactivity</li>
                <li>• jQuery for JavaScript</li>
                <li>• Bootstrap for styling</li>
                <li>• Difficult to maintain</li>
                <li>• No type checking</li>
                <li>• Slower performance</li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-green-600">✅ Modern Way (React/TypeScript)</h3>
              <ul className="space-y-2 text-sm">
                <li>• Dynamic React components</li>
                <li>• Rich interactivity</li>
                <li>• TypeScript for safety</li>
                <li>• Tailwind for custom design</li>
                <li>• Easy to maintain</li>
                <li>• Built-in type checking</li>
                <li>• Optimized performance</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TechExplainer;
