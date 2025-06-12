
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const ConceptExplainer = () => {
  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Understanding Derivatives & Tangents</h2>
        <p className="text-muted-foreground">Learn the mathematical concepts step by step</p>
      </div>

      <Tabs defaultValue="derivatives" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="derivatives">Derivatives</TabsTrigger>
          <TabsTrigger value="tangents">Tangent Lines</TabsTrigger>
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="examples">Examples</TabsTrigger>
        </TabsList>

        <TabsContent value="derivatives" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="function-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  What is a Derivative?
                  <Badge className="bg-math-primary text-white">Core Concept</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm leading-relaxed">
                  A derivative represents the <strong>rate of change</strong> of a function at any given point. 
                  It tells us how fast the function is changing at that specific location.
                </p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm font-mono">
                    f'(x) = lim(h→0) [f(x+h) - f(x)] / h
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">
                  This is the formal definition using limits, but we can visualize it as the slope of the tangent line.
                </p>
              </CardContent>
            </Card>

            <Card className="function-card">
              <CardHeader>
                <CardTitle>Geometric Interpretation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm leading-relaxed">
                  Geometrically, the derivative at a point is the <strong>slope of the tangent line</strong> 
                  to the curve at that point.
                </p>
                <ul className="text-sm space-y-1 list-disc list-inside">
                  <li>Positive slope: function is increasing</li>
                  <li>Negative slope: function is decreasing</li>
                  <li>Zero slope: function has a horizontal tangent</li>
                  <li>Steeper slope: faster rate of change</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="function-card">
              <CardHeader>
                <CardTitle>Common Derivative Rules</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="bg-gray-50 p-3 rounded">
                    <p className="font-mono text-sm">Power Rule: d/dx(xⁿ) = n·xⁿ⁻¹</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded">
                    <p className="font-mono text-sm">Chain Rule: d/dx[f(g(x))] = f'(g(x))·g'(x)</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded">
                    <p className="font-mono text-sm">Product Rule: d/dx[f(x)g(x)] = f'(x)g(x) + f(x)g'(x)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="function-card">
              <CardHeader>
                <CardTitle>Key Properties</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2">
                  <li>• <strong>Linearity:</strong> (af + bg)' = af' + bg'</li>
                  <li>• <strong>Continuity:</strong> If f is differentiable, then f is continuous</li>
                  <li>• <strong>Local behavior:</strong> Derivatives describe local behavior of functions</li>
                  <li>• <strong>Critical points:</strong> Where f'(x) = 0 or undefined</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tangents" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="function-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  Tangent Lines
                  <Badge className="bg-math-accent text-white">Visualization</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm leading-relaxed">
                  A tangent line is a straight line that <strong>touches a curve at exactly one point</strong> 
                  and has the same slope as the curve at that point.
                </p>
                <div className="bg-amber-50 p-4 rounded-lg">
                  <p className="text-sm font-mono">
                    Tangent line equation: y - y₁ = m(x - x₁)
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    where m = f'(x₁) is the slope at point (x₁, y₁)
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="function-card">
              <CardHeader>
                <CardTitle>How to Find Tangent Lines</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <ol className="text-sm space-y-2 list-decimal list-inside">
                  <li>Find the derivative f'(x) of the function</li>
                  <li>Evaluate f'(a) to get the slope at x = a</li>
                  <li>Find the y-coordinate: y = f(a)</li>
                  <li>Use point-slope form: y - f(a) = f'(a)(x - a)</li>
                </ol>
              </CardContent>
            </Card>

            <Card className="function-card">
              <CardHeader>
                <CardTitle>Visual Properties</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2">
                  <li>• <strong>Best linear approximation</strong> to the curve at a point</li>
                  <li>• <strong>Direction of steepest ascent/descent</strong></li>
                  <li>• <strong>Instantaneous rate of change</strong></li>
                  <li>• <strong>Local linearization</strong> of the function</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="function-card">
              <CardHeader>
                <CardTitle>Interactive Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <p>🎯 <strong>Move your mouse</strong> across the graph to see how tangent lines change</p>
                  <p>📈 <strong>Watch the slope value</strong> - it shows the derivative at each point</p>
                  <p>🔄 <strong>Try different functions</strong> to see various derivative behaviors</p>
                  <p>📏 <strong>Adjust the scale</strong> to zoom in/out for better visualization</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="applications" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="function-card">
              <CardHeader>
                <CardTitle className="text-lg">Physics Applications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p><strong>Velocity:</strong> derivative of position</p>
                <p><strong>Acceleration:</strong> derivative of velocity</p>
                <p><strong>Force:</strong> rate of change of momentum</p>
                <p><strong>Power:</strong> rate of change of energy</p>
              </CardContent>
            </Card>

            <Card className="function-card">
              <CardHeader>
                <CardTitle className="text-lg">Economics Applications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p><strong>Marginal Cost:</strong> derivative of cost function</p>
                <p><strong>Marginal Revenue:</strong> derivative of revenue</p>
                <p><strong>Elasticity:</strong> relative rate of change</p>
                <p><strong>Optimization:</strong> finding maximum profit</p>
              </CardContent>
            </Card>

            <Card className="function-card">
              <CardHeader>
                <CardTitle className="text-lg">Engineering Applications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p><strong>Signal Processing:</strong> rate of signal change</p>
                <p><strong>Control Systems:</strong> system response rates</p>
                <p><strong>Optimization:</strong> minimizing/maximizing functions</p>
                <p><strong>Modeling:</strong> system behavior analysis</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="examples" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="function-card">
              <CardHeader>
                <CardTitle>Example 1: Quadratic Function</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-blue-50 p-3 rounded">
                  <p className="font-mono">f(x) = x²</p>
                  <p className="font-mono">f'(x) = 2x</p>
                </div>
                <p className="text-sm">
                  At x = 2: slope = 4 (steep upward)<br/>
                  At x = 0: slope = 0 (horizontal)<br/>
                  At x = -2: slope = -4 (steep downward)
                </p>
              </CardContent>
            </Card>

            <Card className="function-card">
              <CardHeader>
                <CardTitle>Example 2: Sine Function</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-green-50 p-3 rounded">
                  <p className="font-mono">f(x) = sin(x)</p>
                  <p className="font-mono">f'(x) = cos(x)</p>
                </div>
                <p className="text-sm">
                  At x = 0: slope = 1 (maximum positive slope)<br/>
                  At x = π/2: slope = 0 (horizontal)<br/>
                  At x = π: slope = -1 (maximum negative slope)
                </p>
              </CardContent>
            </Card>

            <Card className="function-card">
              <CardHeader>
                <CardTitle>Example 3: Cubic Function</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-purple-50 p-3 rounded">
                  <p className="font-mono">f(x) = x³ - 3x</p>
                  <p className="font-mono">f'(x) = 3x² - 3</p>
                </div>
                <p className="text-sm">
                  Has two critical points where f'(x) = 0:<br/>
                  At x = 1 and x = -1<br/>
                  Shows local maximum and minimum behavior
                </p>
              </CardContent>
            </Card>

            <Card className="function-card">
              <CardHeader>
                <CardTitle>Example 4: Exponential Function</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-orange-50 p-3 rounded">
                  <p className="font-mono">f(x) = eˣ</p>
                  <p className="font-mono">f'(x) = eˣ</p>
                </div>
                <p className="text-sm">
                  Unique property: derivative equals the function!<br/>
                  Always positive slope (always increasing)<br/>
                  Slope grows exponentially with x
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ConceptExplainer;
