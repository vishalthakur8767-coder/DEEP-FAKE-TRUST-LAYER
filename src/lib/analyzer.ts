export type ContentType = 'text' | 'code' | 'image' | 'audio';

export type RiskLevel = 'safe' | 'suspicious' | 'danger';

export interface AnalysisResult {
  score: number; // 0-100
  level: RiskLevel;
  explanation: string;
  signals: string[];
}

// Pseudo-heuristic analysis for frontend-only demo
export async function analyzeContent(type: ContentType, data: string | File): Promise<AnalysisResult> {
  // Simulate network delay and scanning time
  await new Promise(resolve => setTimeout(resolve, 2000));

  let score = 0;
  let explanation = '';
  let signals: string[] = [];

  const dataStr = typeof data === 'string' ? data.toLowerCase() : data.name.toLowerCase();

  // Simple heuristics to vary the output
  const triggersDanger = ['ai', 'generated', 'deepfake', 'midjourney', 'chatgpt', 'openai', 'claude', 'fake', 'test-danger'];
  const triggersSuspicious = ['synthetic', 'automated', 'bot', 'script', 'test-suspicious'];

  let triggerCountDanger = triggersDanger.filter(t => dataStr.includes(t)).length;
  let triggerCountSuspicious = triggersSuspicious.filter(t => dataStr.includes(t)).length;

  if (typeof data === 'string' && data.length < 50) {
    triggerCountSuspicious += 1;
  }

  if (triggerCountDanger > 0) {
    score = 75 + Math.floor(Math.random() * 20); // 75-94
  } else if (triggerCountSuspicious > 0) {
    score = 40 + Math.floor(Math.random() * 30); // 40-69
  } else {
    score = 5 + Math.floor(Math.random() * 25); // 5-29
  }

  let level: RiskLevel = 'safe';
  if (score >= 70) level = 'danger';
  else if (score >= 40) level = 'suspicious';

  switch (type) {
    case 'text':
      signals = generateTextSignals(level);
      explanation = level === 'danger' ? 'High probability of synthetic origin. Linguistic patterns closely match known LLM structural tendencies.'
        : level === 'suspicious' ? 'Some repetitive phrasing and structural anomalies detected. Mixed origin possible.'
        : 'Linguistic variance and entropy suggest human authorship.';
      break;
    case 'code':
      signals = generateCodeSignals(level);
      explanation = level === 'danger' ? 'Code structure and comment generation style strongly indicative of AI generation.'
        : level === 'suspicious' ? 'Unusual variable naming patterns or boilerplate structures detected.'
        : 'Code exhibits idiosyncratic formatting and human-like logic flow.';
      break;
    case 'image':
      signals = generateImageSignals(level);
      explanation = level === 'danger' ? 'High-frequency artifacting and structural inconsistencies strongly imply AI generation.'
        : level === 'suspicious' ? 'Minor artifacting in complex textures detected.'
        : 'Noise distribution and edge patterns consistent with standard camera sensors.';
      break;
    case 'audio':
      signals = generateAudioSignals(level);
      explanation = level === 'danger' ? 'Spectral analysis reveals phase anomalies typical of neural vocoders.'
        : level === 'suspicious' ? 'Unusual breathing patterns or slight background noise suppression artifacts detected.'
        : 'Acoustic profile and frequency spectrum consistent with natural recording.';
      break;
  }

  return {
    score,
    level,
    explanation,
    signals
  };
}

function generateTextSignals(level: RiskLevel): string[] {
  if (level === 'danger') return ['Uniform sentence length distribution', 'High predictability index', 'Absence of typical human typos'];
  if (level === 'suspicious') return ['Slight semantic repetitive structures', 'Formal tone inconsistency'];
  return ['Natural lexical diversity', 'Organic structural variance', 'Human-like phrasing'];
}

function generateCodeSignals(level: RiskLevel): string[] {
  if (level === 'danger') return ['Overly standardized comment style', 'Predictable variable naming', 'Lack of idiosyncratic formatting'];
  if (level === 'suspicious') return ['Mixed formatting conventions', 'Highly generic boilerplate'];
  return ['Custom architectural choices', 'Organic comment phrasing', 'Idiosyncratic whitespace usage'];
}

function generateImageSignals(level: RiskLevel): string[] {
  if (level === 'danger') return ['Asymmetrical background structures', 'Unnatural high-frequency details', 'Inconsistent light sourcing'];
  if (level === 'suspicious') return ['Minor edge bleeding', 'Unusual noise patterns in shadows'];
  return ['Consistent lighting direction', 'Natural focal blur', 'Expected sensor noise profile'];
}

function generateAudioSignals(level: RiskLevel): string[] {
  if (level === 'danger') return ['Phase cancellation anomalies', 'Unnatural silence intervals', 'Synthesized breath artifacts'];
  if (level === 'suspicious') return ['Minor pitch modulation artifacts', 'Over-compressed spectral bands'];
  return ['Natural harmonic series', 'Organic background noise profile', 'Human-like intonation variance'];
}
