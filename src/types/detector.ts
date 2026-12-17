export interface PreprocessingData {
  rawWordCount: number;
  rawCharCount: number;
  rawTokens: string[];
  cleanedTokens: string[];
  stopwordsRemoved: string[];
  stemmedTokens: string[];
  vocabularySize: number;
}

export interface FeatureExtractionData {
  topTfidfFeatures: Array<{ word: string; score: number }>;
  sentimentPolarity: number;
  subjectivityScore: number;
  sensationalismScore: number;
  scientificAnomalyScore: number;
  attributionIntegrity: number;
  // Enhanced LLM-generated & Manual Forensics
  llmSyntheticsScore: number; // 0 to 100
  burstinessVariance: number; // sentence length variability
  perplexityEstimate: number; // 0 to 100 (low perplexity often indicates LLM text)
  clicheDensity: number; // typical AI conversational & journalistic transition markers
  llmIndicatorsDetected: string[];
}

export interface ClassEvaluation {
  precision: number;
  recall: number;
  f1Score: number;
  support: number;
  specificity: number;
}

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  rocAuc: number;
  activeClass: 'FAKE' | 'REAL';
  activeClassPrecision: number;
  activeClassRecall: number;
  activeClassF1Score: number;
  classMetrics: {
    fakeNews: ClassEvaluation;
    realNews: ClassEvaluation;
  };
  confusionMatrix: {
    truePositive: number;
    falsePositive: number;
    trueNegative: number;
    falseNegative: number;
  };
}

export interface ScrapedRelatedArticle {
  title: string;
  source: string;
  url: string;
  publishedDate?: string;
  stance: 'DEBUNKS_CLAIM' | 'CORROBORATES_CLAIM' | 'SATIRE_FLAG' | 'UNVERIFIED_BLOG';
  credibilityScore: number; // 0 to 100
  snippet: string;
}

export interface WebScrapingVerification {
  searchQueryUsed: string;
  sourcesScrapedCount: number;
  corroborationStatus:
    | 'CONTRADICTED_BY_FACT_CHECKERS'
    | 'CORROBORATED_BY_CREDIBLE_NEWS'
    | 'NO_CREDIBLE_OUTLETS_REPORTING'
    | 'SATIRE_CONFIRMED';
  onlineCorroborationScore: number; // 0 to 100
  scrapedArticles: ScrapedRelatedArticle[];
  scrapingSummary: string;
}

export interface LlmDetectionDetails {
  detected: boolean;
  confidence: number;
  patterns: string[];
  syntheticStyle: string;
  generationSource?: 'ChatGPT' | 'Copilot' | 'Claude' | 'Custom LLM' | 'Manual Fabrication' | 'Authentic Human';
}

export interface ModuleAnalysisResponse {
  module1_input: {
    title: string;
    text: string;
    sourceType: 'user_text' | 'live_url' | 'sample_dataset';
    url?: string;
  };
  module2_preprocessing: PreprocessingData;
  module3_features: FeatureExtractionData;
  web_scraping: WebScrapingVerification;
  module4_prediction: {
    verdict: 'FAKE' | 'REAL';
    confidence: number;
    fakeConfidence: number;
    realConfidence: number;
    subCategory:
      | 'LLM-Generated Fake News'
      | 'Manual Disinformation'
      | 'Fabricated Science / Satire'
      | 'Viral Hoax'
      | 'Credible Journalism'
      | 'Unverified'
      | 'Pseudoscience';
    summary: string;
    keyFlags: string[];
    llmDetectionDetails: LlmDetectionDetails;
  };
  module5_analytics: {
    metrics: ModelMetrics;
    claimBreakdown: Array<{
      sentence: string;
      status: 'FALSE_CLAIM' | 'QUESTIONABLE' | 'CREDIBLE' | 'NEUTRAL';
      reason: string;
    }>;
    featureWeights: Array<{ feature: string; weight: number; impact: 'FAVORS_FAKE' | 'FAVORS_REAL' }>;
  };
}

export interface SampleArticle {
  id: string;
  category: string;
  title: string;
  content: string;
  expectedVerdict: 'FAKE' | 'REAL';
  badge: string;
  description: string;
}
