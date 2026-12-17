import React from 'react';
import {
  Target,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Globe,
  ExternalLink,
  Search,
  Bot,
  FileSearch,
} from 'lucide-react';
import { ModuleAnalysisResponse } from '../../types/detector';

interface Module4PredictionProps {
  prediction?: ModuleAnalysisResponse['module4_prediction'];
  webScraping?: ModuleAnalysisResponse['web_scraping'];
}

export const Module4Prediction: React.FC<Module4PredictionProps> = ({
  prediction,
  webScraping,
}) => {
  if (!prediction) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-3">
        <Target className="w-8 h-8 text-slate-600 mx-auto" />
        <h3 className="text-white font-bold text-base">Module 4: Awaiting Classifier Execution</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Please run the detection pipeline to generate the Fake vs Real classification, confidence scores, and web scraping cross-verification.
        </p>
      </div>
    );
  }

  const isFake = prediction.verdict === 'FAKE';

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
      {/* Module Header */}
      <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-mono text-xs font-bold flex items-center justify-center">
            04
          </span>
          <div>
            <h3 className="font-bold text-white text-lg">
              Module 4: Model Classification & LLM Forensic Detection
            </h3>
            <p className="text-xs text-slate-400">
              Binary Classification (FAKE vs REAL) with LLM Synthetics (ChatGPT/Copilot) & Web Grounding
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`px-2.5 py-1 text-[11px] font-bold uppercase rounded-lg border ${
              isFake
                ? 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
            }`}
          >
            {prediction.verdict} DETECTED
          </span>
        </div>
      </div>

      {/* Main High-Impact Verdict Banner */}
      <div
        className={`rounded-2xl p-6 border shadow-2xl relative overflow-hidden ${
          isFake
            ? 'bg-gradient-to-br from-rose-950/70 via-slate-900 to-slate-950 border-rose-500/40'
            : 'bg-gradient-to-br from-emerald-950/70 via-slate-900 to-slate-950 border-emerald-500/40'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div className="flex items-start gap-4">
            <div
              className={`p-3.5 rounded-2xl border shadow-xl shrink-0 ${
                isFake
                  ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                  : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
              }`}
            >
              {isFake ? <ShieldAlert className="w-9 h-9" /> : <ShieldCheck className="w-9 h-9" />}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-400">
                  Classification Result:
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    isFake
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  }`}
                >
                  {prediction.subCategory}
                </span>
              </div>

              <h2
                className={`text-3xl sm:text-4xl font-black tracking-tight ${
                  isFake ? 'text-rose-400' : 'text-emerald-400'
                }`}
              >
                {prediction.verdict === 'FAKE' ? 'FAKE NEWS' : 'REAL NEWS'}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed pt-1">
                {prediction.summary}
              </p>
            </div>
          </div>

          {/* Confidence Score Gauge */}
          <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl text-center shrink-0 min-w-[160px]">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Confidence Score
            </div>
            <div
              className={`text-3xl sm:text-4xl font-black font-mono mt-1 ${
                isFake ? 'text-rose-400' : 'text-emerald-400'
              }`}
            >
              {prediction.confidence}%
            </div>
            <div className="text-[10px] font-medium text-slate-400 mt-0.5">
              {prediction.verdict} Probability
            </div>
          </div>
        </div>

        {/* Dual Probability Distribution Bar */}
        <div className="mt-6 pt-5 border-t border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-rose-400">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              Fake Confidence: {prediction.fakeConfidence}%
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              Real Confidence: {prediction.realConfidence}%
            </span>
          </div>

          <div className="w-full h-3.5 bg-slate-950 rounded-full overflow-hidden flex p-0.5 border border-slate-800">
            <div
              style={{ width: `${prediction.fakeConfidence}%` }}
              className="h-full bg-gradient-to-r from-rose-600 to-rose-400 rounded-l-full transition-all duration-500"
            />
            <div
              style={{ width: `${prediction.realConfidence}%` }}
              className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-r-full transition-all duration-500"
            />
          </div>
        </div>
      </div>

      {/* LLM-Generated & Manual Fake Content Forensics Card */}
      {prediction.llmDetectionDetails && (
        <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-purple-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                Linguistic & Factual Content Forensics
              </h4>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                Source: {prediction.llmDetectionDetails.generationSource || 'Authentic'}
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                  prediction.llmDetectionDetails.detected
                    ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                    : isFake
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                }`}
              >
                {prediction.llmDetectionDetails.detected
                  ? 'AI-GENERATED FAKE'
                  : isFake
                  ? 'DISINFORMATION'
                  : 'AUTHENTIC / NATURAL'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg text-xs space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Writing Style Diagnosis</span>
              <p className="text-slate-200 font-semibold">{prediction.llmDetectionDetails.syntheticStyle}</p>
            </div>

            <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg text-xs space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Forensic Confidence</span>
              <p className="text-purple-300 font-mono font-bold">
                {prediction.llmDetectionDetails.confidence}% Misinformation Pattern Match
              </p>
            </div>
          </div>

          {prediction.llmDetectionDetails.patterns && prediction.llmDetectionDetails.patterns.length > 0 && (
            <div className="pt-1">
              <div className="text-[11px] font-bold text-slate-400 mb-1">Identified Hallmarks:</div>
              <ul className="space-y-1">
                {prediction.llmDetectionDetails.patterns.map((p, idx) => (
                  <li key={idx} className="text-xs text-slate-300 flex items-center gap-1.5 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Online Web Scraping & Fact-Checking Cross-Verification Panel */}
      {webScraping && (
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
                <Globe className="w-4 h-4 text-indigo-400" />
                Online Web Scraping & Cross-Verification Engine
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Searched live news registries, scientific archives & fact-checkers
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                {webScraping.sourcesScrapedCount} Sources Scraped
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                  webScraping.onlineCorroborationScore > 70
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                }`}
              >
                {webScraping.onlineCorroborationScore}% Online Corroboration
              </span>
            </div>
          </div>

          {/* Search Query Info */}
          <div className="flex items-center justify-between p-2.5 bg-slate-900/60 rounded-lg border border-slate-800/80 text-xs">
            <div className="flex items-center gap-2 text-slate-400">
              <Search className="w-3.5 h-3.5 text-indigo-400" />
              <span>
                Search Query Used:{' '}
                <strong className="text-slate-200 font-mono">
                  {webScraping.searchQueryUsed}
                </strong>
              </span>
            </div>
            <span className="text-[11px] text-slate-500 hidden sm:inline">
              Real-time Web Verification
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed bg-indigo-950/20 border border-indigo-500/20 p-3 rounded-lg">
            {webScraping.scrapingSummary}
          </p>

          {/* Scraped Related Articles Cards */}
          <div className="space-y-2.5 pt-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <FileSearch className="w-3.5 h-3.5 text-indigo-400" />
              Related Articles & Fact-Checks Retrieved:
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {webScraping.scrapedArticles.map((article, idx) => {
                const isDebunk = article.stance === 'DEBUNKS_CLAIM';
                const isCorroborate = article.stance === 'CORROBORATES_CLAIM';
                const isSatire = article.stance === 'SATIRE_FLAG';

                return (
                  <div
                    key={idx}
                    className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5 hover:border-slate-700 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-xs text-white hover:text-indigo-300 transition-colors">
                          {article.title}
                        </span>
                        <a
                          href={article.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-400 hover:text-white"
                          title="View source"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] font-mono text-slate-400">
                          {article.source}
                        </span>
                        <span
                          className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border ${
                            isDebunk
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                              : isCorroborate
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                              : isSatire
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                              : 'bg-slate-800 text-slate-300 border-slate-700'
                          }`}
                        >
                          {isDebunk
                            ? 'Debunks Claim'
                            : isCorroborate
                            ? 'Corroborates Claim'
                            : isSatire
                            ? 'Satire Source'
                            : 'Unverified'}
                        </span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                      {article.snippet}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Forensic Findings & Primary Factors Driving Prediction */}
      <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          Primary Factors Driving Prediction
        </h4>
        <ul className="space-y-2">
          {prediction.keyFlags.map((flag, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-xs text-slate-200 p-2.5 bg-slate-900 rounded-lg border border-slate-800"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 ${
                  isFake ? 'bg-rose-400' : 'bg-emerald-400'
                }`}
              />
              <span>{flag}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
