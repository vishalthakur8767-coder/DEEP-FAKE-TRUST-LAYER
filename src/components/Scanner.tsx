import { useState, useRef } from "react";
import { ContentType, analyzeContent, AnalysisResult } from "@/lib/analyzer";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Code, Image as ImageIcon, Mic, UploadCloud, Activity, AlertTriangle, ShieldCheck, ShieldAlert, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function ScannerForm() {
  const [activeTab, setActiveTab] = useState<ContentType>('text');
  const [textInput, setTextInput] = useState('');
  const [fileInput, setFileInput] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAnalyze = async () => {
    if (activeTab === 'text' || activeTab === 'code') {
      if (!textInput.trim()) return;
    } else {
      if (!fileInput) return;
    }

    setIsAnalyzing(true);
    setResult(null);

    try {
      const data = (activeTab === 'text' || activeTab === 'code') ? textInput : fileInput!;
      const res = await analyzeContent(activeTab, data);
      setResult(res);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setTextInput('');
    setFileInput(null);
    setResult(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileInput(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-2 ring-1 ring-primary/30">
          <Activity className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl font-mono font-bold tracking-tight text-white uppercase flex items-center justify-center gap-3">
          Deepfake Trust Layer
        </h1>
        <p className="text-muted-foreground max-w-lg mx-auto text-sm">
          A heuristic analysis tool to estimate the probability of AI-generated content.
        </p>
      </div>

      <Card className="border-border bg-card/50 backdrop-blur-md overflow-hidden relative glass-panel">
        
        {isAnalyzing && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-ping" />
              <div className="absolute inset-2 rounded-full border-t-2 border-primary animate-spin" />
              <Activity className="w-8 h-8 text-primary animate-pulse" />
            </div>
            <p className="mt-6 text-primary font-mono text-sm uppercase tracking-widest animate-pulse">Running Heuristics...</p>
          </div>
        )}

        <CardContent className="p-0">
          {!result ? (
            <div className="flex flex-col md:flex-row">
              {/* Sidebar Tabs */}
              <div className="md:w-48 border-b md:border-b-0 md:border-r border-border bg-muted/30 p-4 space-y-2 flex md:flex-col overflow-x-auto">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 hidden md:block">Media Type</p>
                {[
                  { id: 'text', icon: FileText, label: 'Text' },
                  { id: 'code', icon: Code, label: 'Code' },
                  { id: 'image', icon: ImageIcon, label: 'Image' },
                  { id: 'audio', icon: Mic, label: 'Audio' },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => { setActiveTab(tab.id as ContentType); reset(); }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors text-sm font-medium w-full text-left whitespace-nowrap ${
                        activeTab === tab.id 
                          ? 'bg-primary/20 text-primary border border-primary/30' 
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Input Area */}
              <div className="flex-1 p-6 flex flex-col min-h-[300px]">
                <div className="flex-1 flex flex-col">
                  {(activeTab === 'text' || activeTab === 'code') ? (
                    <div className="flex-1 flex flex-col">
                      <Label htmlFor="content" className="sr-only">Input Content</Label>
                      <Textarea 
                        id="content"
                        placeholder={`Paste ${activeTab} here to analyze...`}
                        className="flex-1 min-h-[200px] resize-none border-0 bg-transparent focus-visible:ring-0 text-foreground font-mono placeholder:text-muted-foreground/50 p-0"
                        value={textInput}
                        onChange={(e) => setTextInput(e.target.value)}
                      />
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg bg-muted/10 transition-colors hover:bg-muted/20 hover:border-primary/50 cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        className="hidden" 
                        accept={activeTab === 'image' ? "image/*" : "audio/*"}
                        onChange={handleFileChange}
                      />
                      <UploadCloud className="w-12 h-12 text-muted-foreground mb-4" />
                      <p className="text-sm font-medium text-foreground">
                        {fileInput ? fileInput.name : `Click to upload ${activeTab}`}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {fileInput ? 'Click to change file' : 'Maximum file size 50MB'}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex justify-end pt-4 border-t border-border">
                  <Button 
                    onClick={handleAnalyze} 
                    className="w-full md:w-auto font-mono uppercase tracking-wider"
                    disabled={isAnalyzing || ((activeTab === 'text' || activeTab === 'code') ? !textInput.trim() : !fileInput)}
                  >
                    Analyze Evidence
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <AnalysisResults result={result} onReset={reset} />
          )}
        </CardContent>
      </Card>

      <div className="text-center">
        <p className="text-xs text-muted-foreground/60 flex items-center justify-center gap-2">
          <AlertCircle className="w-3 h-3" />
          INDICATIVE TRUST SCORE ONLY. NOT A FORENSIC GUARANTEE.
        </p>
      </div>
    </div>
  );
}

function AnalysisResults({ result, onReset }: { result: AnalysisResult, onReset: () => void }) {
  
  const getColors = () => {
    switch(result.level) {
      case 'danger': return { text: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/30', icon: ShieldAlert, indicator: 'bg-destructive' };
      case 'suspicious': return { text: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/30', icon: AlertTriangle, indicator: 'bg-amber-500' };
      case 'safe': return { text: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', icon: ShieldCheck, indicator: 'bg-emerald-500' };
    }
  };

  const colors = getColors();
  const Icon = colors.icon;

  return (
    <div className="p-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        
        {/* Score Display */}
        <div className="w-full md:w-1/3 flex flex-col items-center justify-center text-center space-y-4">
          <div className={`w-32 h-32 rounded-full border-4 flex flex-col items-center justify-center relative ${colors.border} ${colors.bg}`}>
            <span className={`text-5xl font-mono font-bold ${colors.text}`}>{result.score}</span>
            <span className="text-xs font-mono text-muted-foreground absolute bottom-4">/100</span>
          </div>
          <div>
            <h3 className={`font-mono text-lg font-bold uppercase tracking-widest ${colors.text}`}>
              {result.level === 'danger' ? 'Danger' : result.level === 'suspicious' ? 'Suspicious' : 'Safe'}
            </h3>
            <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">AI Generation Probability</p>
          </div>
        </div>

        {/* Details Display */}
        <div className="w-full md:w-2/3 space-y-6">
          <div className={`p-4 rounded-lg border ${colors.border} bg-background/50 flex gap-4 items-start`}>
            <Icon className={`w-6 h-6 shrink-0 mt-0.5 ${colors.text}`} />
            <div>
              <h4 className="font-medium text-foreground mb-1">Analysis Summary</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{result.explanation}</p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-3">Detected Signals</h4>
            <div className="space-y-2">
              {result.signals.map((signal, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-muted/20 p-3 rounded border border-border/50">
                  <div className={`w-1.5 h-1.5 rounded-full ${colors.indicator}`} />
                  <span className="text-sm font-mono text-foreground">{signal}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border flex justify-end">
            <Button variant="outline" onClick={onReset} className="font-mono uppercase text-xs">
              Scan New Evidence
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
