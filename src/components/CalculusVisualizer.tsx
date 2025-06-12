
import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';

interface Point {
  x: number;
  y: number;
}

const CalculusVisualizer = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedFunction, setSelectedFunction] = useState('polynomial');
  const [mouseX, setMouseX] = useState(0);
  const [showTangent, setShowTangent] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState([1]);
  const [scale, setScale] = useState([50]);

  const functions = {
    polynomial: {
      name: 'f(x) = x²',
      func: (x: number) => x * x,
      derivative: (x: number) => 2 * x,
      derivativeFormula: "f'(x) = 2x",
      color: '#3b82f6'
    },
    cubic: {
      name: 'f(x) = x³ - 3x',
      func: (x: number) => x * x * x - 3 * x,
      derivative: (x: number) => 3 * x * x - 3,
      derivativeFormula: "f'(x) = 3x² - 3",
      color: '#8b5cf6'
    },
    sine: {
      name: 'f(x) = sin(x)',
      func: (x: number) => Math.sin(x),
      derivative: (x: number) => Math.cos(x),
      derivativeFormula: "f'(x) = cos(x)",
      color: '#10b981'
    },
    exponential: {
      name: 'f(x) = eˣ/4',
      func: (x: number) => Math.exp(x) / 4,
      derivative: (x: number) => Math.exp(x) / 4,
      derivativeFormula: "f'(x) = eˣ/4",
      color: '#f59e0b'
    }
  };

  const currentFunc = functions[selectedFunction as keyof typeof functions];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const scaleValue = scale[0];

    // Draw grid
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    
    // Vertical lines
    for (let x = 0; x < canvas.width; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    
    // Horizontal lines
    for (let y = 0; y < canvas.height; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Draw axes
    ctx.strokeStyle = '#374151';
    ctx.lineWidth = 2;
    
    // X-axis
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(canvas.width, centerY);
    ctx.stroke();
    
    // Y-axis
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, canvas.height);
    ctx.stroke();

    // Draw function
    ctx.strokeStyle = currentFunc.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    for (let pixelX = 0; pixelX < canvas.width; pixelX++) {
      const x = (pixelX - centerX) / scaleValue;
      const y = currentFunc.func(x);
      const pixelY = centerY - y * scaleValue;
      
      if (pixelX === 0) {
        ctx.moveTo(pixelX, pixelY);
      } else {
        ctx.lineTo(pixelX, pixelY);
      }
    }
    ctx.stroke();

    // Draw tangent line if enabled
    if (showTangent) {
      const x = (mouseX - centerX) / scaleValue;
      const y = currentFunc.func(x);
      const slope = currentFunc.derivative(x);
      
      const pointX = centerX + x * scaleValue;
      const pointY = centerY - y * scaleValue;

      // Draw tangent line
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 5]);
      ctx.beginPath();
      
      const lineLength = 100;
      const startX = pointX - lineLength;
      const endX = pointX + lineLength;
      const startY = pointY + slope * lineLength;
      const endY = pointY - slope * lineLength;
      
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw point
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(pointX, pointY, 6, 0, 2 * Math.PI);
      ctx.fill();
      
      // Draw point outline
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

  }, [selectedFunction, mouseX, showTangent, scale]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    setMouseX(e.clientX - rect.left);
  };

  const getCurrentPoint = () => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0, slope: 0 };

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const scaleValue = scale[0];
    
    const x = (mouseX - centerX) / scaleValue;
    const y = currentFunc.func(x);
    const slope = currentFunc.derivative(x);
    
    return { x, y, slope };
  };

  const currentPoint = getCurrentPoint();

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold math-gradient bg-clip-text text-transparent">
          Calculus Visualization: Derivatives & Tangents
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore the relationship between functions and their derivatives through interactive visualization. 
          Move your mouse over the graph to see tangent lines in real-time!
        </p>
      </div>

      {/* Controls */}
      <Card className="function-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>Function Controls</span>
            <Badge variant="secondary">Interactive</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Function Type</label>
              <Select value={selectedFunction} onValueChange={setSelectedFunction}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(functions).map(([key, func]) => (
                    <SelectItem key={key} value={key}>
                      {func.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Scale: {scale[0]}</label>
              <Slider
                value={scale}
                onValueChange={setScale}
                min={20}
                max={100}
                step={5}
                className="w-full"
              />
            </div>

            <div className="flex items-end">
              <Button
                onClick={() => setShowTangent(!showTangent)}
                variant={showTangent ? "default" : "outline"}
                className="w-full"
              >
                {showTangent ? 'Hide' : 'Show'} Tangent Line
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Graph */}
        <div className="lg:col-span-2">
          <Card className="function-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Interactive Graph</span>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: currentFunc.color }}></div>
                  <span className="text-sm font-mono">{currentFunc.name}</span>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <canvas
                ref={canvasRef}
                className="w-full h-96 border rounded-lg cursor-crosshair"
                onMouseMove={handleMouseMove}
              />
              <p className="text-sm text-muted-foreground mt-2 text-center">
                Move your mouse over the graph to see the tangent line at different points
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Info Panel */}
        <div className="space-y-4">
          {/* Current Values */}
          <Card className="function-card">
            <CardHeader>
              <CardTitle className="text-lg">Current Values</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">x:</span>
                  <span className="font-mono">{currentPoint.x.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">f(x):</span>
                  <span className="font-mono">{currentPoint.y.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">f'(x):</span>
                  <span className="font-mono text-math-accent">{currentPoint.slope.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Derivative Info */}
          <Card className="function-card">
            <CardHeader>
              <CardTitle className="text-lg">Derivative Formula</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-sm">Original Function:</div>
                <div className="font-mono text-math-primary bg-blue-50 p-2 rounded">
                  {currentFunc.name}
                </div>
                <div className="text-sm">Derivative:</div>
                <div className="font-mono text-math-accent bg-amber-50 p-2 rounded">
                  {currentFunc.derivativeFormula}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Explanation */}
          <Card className="function-card">
            <CardHeader>
              <CardTitle className="text-lg">What You're Seeing</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <p>
                  <strong>Function (Blue/Purple/Green/Orange):</strong> The original mathematical function
                </p>
                <p>
                  <strong>Tangent Line (Dashed Yellow):</strong> Shows the slope at the current point
                </p>
                <p>
                  <strong>Red Dot:</strong> Current point where derivative is calculated
                </p>
                <p>
                  <strong>Slope Value:</strong> The derivative value represents the rate of change at that point
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CalculusVisualizer;
