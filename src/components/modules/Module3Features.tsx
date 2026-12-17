import React from 'react';
import { BarChart3, TrendingUp, Sparkles, AlertOctagon, Flame, Building2, Bot, Cpu, Layers } from 'lucide-react';
import { FeatureExtractionData } from '../../types/detector';

interface Module3FeaturesProps {
  data?: FeatureExtractionData;
}

export const Module3Features: React.FC<Module3FeaturesProps> = ({ data }) => {
  if (!data) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-3">
        <BarChart3 className="w-8 h-8 text-slate-600 mx-auto" />
        <h3 className="text-white font-bold text-base">Module 3: Awaiting Preprocessing</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Feature extraction calculates TF-IDF weights, sensationalism, AI synthetics, and semantic anomaly metrics once data is processed.
        </p>
      </div>
    );
  }

  const isHighLlm = data.llmSyntheticsScore > 40;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-mono text-xs font-bold flex items-center justify-center">
            03
          </span>
          <div>
            <h3 className="font-bold text-white text-lg">
              Module 3: Feature Extraction & AI Stylometric Forensics
            </h3>
            <p className="text-xs text-slate-400">
              TF-IDF Keyword Weights, LLM Synthetics Score, Sentence Burstiness, and Semantic Anomaly Scoring
            </p>
          </div>
        </div>
        <span className="px-2.5 py-1 text-[11px] font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 rounded-lg">
          Features Extracted
        </span>
      </div>

      {/* Feature Metric Gauges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* NEW LLM Synthetics Metric */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5">
              <Bot className="w-4 h-4 text-purple-400" />
              LLM Synthetics Score
            </span>
            <span
              className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                isHighLlm ? 'bg-purple-500/20 text-purple-300' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {isHighLlm ? 'AI FINGERPRINT' : 'NATURAL'}
            </span>
          </div>
          <div className="text-2xl font-black font-mono text-white">
            {data.llmSyntheticsScore}
            <span className="text-xs text-slate-500 font-normal">/100</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Detects ChatGPT & Copilot transitional cliches, smoothing, and synthetic cadence.
          </p>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5">
              <AlertOctagon className="w-4 h-4 text-rose-400" />
              Scientific / Optical Anomaly
            </span>
            <span className="text-[10px] font-mono text-rose-400 font-bold">
              {data.scientificAnomalyScore > 50 ? 'HIGH ANOMALY' : 'NORMAL'}
            </span>
          </div>
          <div className="text-2xl font-black font-mono text-white">
            {data.scientificAnomalyScore}
            <span className="text-xs text-slate-500 font-normal">/100</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Flags impossible claims violating physics or biology (invisibility, perpetual fusion).
          </p>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-indigo-400" />
              Attribution Integrity
            </span>
            <span className="text-[10px] font-mono text-indigo-400 font-bold">
              {data.attributionIntegrity < 20 ? 'FICTIONAL/NONE' : 'PEER-REVIEWED'}
            </span>
          </div>
          <div className="text-2xl font-black font-mono text-white">
            {data.attributionIntegrity}
            <span className="text-xs text-slate-500 font-normal">/100</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Verified institutional citations vs fictional or anonymous attribution.
          </p>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-amber-400" />
              Sensationalism Index
            </span>
            <span className="text-[10px] font-mono text-amber-400 font-bold">
              {data.sensationalismScore > 50 ? 'CLICKBAIT' : 'OBJECTIVE'}
            </span>
          </div>
          <div className="text-2xl font-black font-mono text-white">
            {data.sensationalismScore}
            <span className="text-xs text-slate-500 font-normal">/100</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Frequency of exaggerated breakthrough words like "miracle", "shocking", "urgent".
          </p>
        </div>
      </div>

      {/* AI Stylometry & Burstiness Analysis Details */}
      <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-purple-400" />
            AI Stylometric & Burstiness Diagnostics (ChatGPT / Copilot Detection)
          </h4>
          <span className="text-[10px] font-mono text-slate-400">
            Sentence Burstiness: {data.burstinessVariance} σ | Perplexity Est: {data.perplexityEstimate}%
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
            <div className="text-[10px] uppercase font-bold text-slate-400">Sentence Length Burstiness</div>
            <div className="text-lg font-mono font-bold text-white mt-0.5">{data.burstinessVariance} words σ</div>
            <p className="text-[10px] text-slate-400 mt-1">
              {data.burstinessVariance < 5.5
                ? 'Low variance: Sentences are unnaturally uniform (hallmark of LLM generation).'
                : 'Natural human sentence length variation.'}
            </p>
          </div>

          <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
            <div className="text-[10px] uppercase font-bold text-slate-400">AI Cliché & Transition Density</div>
            <div className="text-lg font-mono font-bold text-purple-400 mt-0.5">{data.clicheDensity}%</div>
            <p className="text-[10px] text-slate-400 mt-1">
              Rhetorical markers like "in an unprecedented turn of events", "beacon of hope", "testament to".
            </p>
          </div>

          <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
            <div className="text-[10px] uppercase font-bold text-slate-400">Identified Stylometric Markers</div>
            <div className="text-lg font-mono font-bold text-indigo-400 mt-0.5">
              {data.llmIndicatorsDetected?.length || 0} flags
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              Specific language patterns matching ChatGPT or Copilot synthetic templates.
            </p>
          </div>
        </div>

        {data.llmIndicatorsDetected && data.llmIndicatorsDetected.length > 0 && (
          <div className="pt-2">
            <div className="text-[11px] font-bold text-slate-300 mb-1.5">Detected LLM Style Phrases in Input:</div>
            <div className="flex flex-wrap gap-1.5">
              {data.llmIndicatorsDetected.map((indicator, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 text-[11px] bg-purple-500/10 border border-purple-500/30 text-purple-200 rounded font-mono"
                >
                  "{indicator}"
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Top TF-IDF Weighted Features Table */}
      <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-slate-200">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            Top Extracted TF-IDF Features & Keyword Weights
          </span>
          <span className="text-[11px] font-mono text-slate-500">
            Normalized term-frequency x inverse document frequency
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {data.topTfidfFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800/80 rounded-lg p-2.5 flex items-center justify-between"
            >
              <span className="text-xs font-mono text-slate-300 font-medium truncate max-w-[100px]">
                {feat.word}
              </span>
              <span className="text-[11px] font-mono font-bold text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded">
                {feat.score}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
