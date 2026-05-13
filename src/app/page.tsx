'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  Brain, Upload, Stethoscope, AlertTriangle, CheckCircle2, ChevronDown,
  Activity, Heart, Shield, FileText, Clock, Trash2, Download, X,
  Search, User, Pill, Image as ImageIcon, BarChart3, AlertCircle,
  ChevronRight, Info, Zap, Eye, Thermometer, History, ClipboardList
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

// ─── TYPES ───

type Severity = 'low' | 'medium' | 'high';
type Urgency = 'routine' | 'urgent' | 'emergency';

interface ImageFinding {
  name: string;
  description: string;
  confidence: number;
  severity: Severity;
  location: string;
  associatedConditions: string[];
}

interface DifferentialDiagnosis {
  condition: string;
  probability: number;
  severity: Severity;
  urgency: Urgency;
  matchedSymptoms: string[];
  reasoning: string;
  keySymptomsToLookFor?: string[];
  recommendedTests?: string[];
  treatmentApproach?: string;
  evidenceReference?: string;
}

interface ImageAnalysisResult {
  imageType: string;
  quality: string;
  findings: ImageFinding[];
  overallAssessment: string;
  differentialDiagnosis: DifferentialDiagnosis[];
  recommendations: string[];
  redFlags: string[];
  urgency: Urgency;
  disclaimer: string;
}

interface SymptomAnalysisResult {
  extractedSymptoms: string[];
  differentialDiagnosis: DifferentialDiagnosis[];
  redFlags: string[];
  urgencyLevel: Urgency;
  recommendedActions: string[];
  ageSpecificConsiderations?: string;
  drugInteractionAlerts?: string[];
  disclaimer: string;
}

interface PatientInfo {
  age: string;
  gender: string;
  medicalHistory: string;
  medications: string;
  allergies: string;
}

interface DrugInteraction {
  drug1: string;
  drug2: string;
  severity: Severity;
  description: string;
  recommendation: string;
}

interface AnalysisHistory {
  id: string;
  type: 'image' | 'symptom';
  date: string;
  summary: string;
  result: ImageAnalysisResult | SymptomAnalysisResult;
  patientInfo?: PatientInfo;
  imageData?: string;
}

// ─── HELPER FUNCTIONS ───

function normalizeSeverity(severity: string | undefined | null): Severity {
  if (!severity) return 'medium';
  const s = String(severity).toLowerCase().trim();
  if (s === 'high' || s === 'critical' || s === 'severe') return 'high';
  if (s === 'low' || s === 'mild' || s === 'minor') return 'low';
  return 'medium';
}

function normalizeUrgency(urgency: string | undefined | null): Urgency {
  if (!urgency) return 'routine';
  const u = String(urgency).toLowerCase().trim();
  if (u === 'emergency' || u === 'immediate' || u === 'critical') return 'emergency';
  if (u === 'urgent' || u === 'soon' || u === 'prompt') return 'urgent';
  return 'routine';
}

function getSeverityColor(severity: Severity | string | undefined | null): string {
  switch (normalizeSeverity(severity)) {
    case 'high': return 'text-red-600';
    case 'medium': return 'text-amber-600';
    case 'low': return 'text-emerald-600';
  }
}

function getSeverityBadgeVariant(severity: Severity | string | undefined | null): 'destructive' | 'secondary' | 'outline' {
  switch (normalizeSeverity(severity)) {
    case 'high': return 'destructive';
    case 'medium': return 'secondary';
    case 'low': return 'outline';
  }
}

function getSeverityBg(severity: Severity | string | undefined | null): string {
  switch (normalizeSeverity(severity)) {
    case 'high': return 'bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-800';
    case 'medium': return 'bg-amber-50 border-amber-200 dark:bg-amber-950/20 dark:border-amber-800';
    case 'low': return 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-800';
  }
}

function getUrgencyLabel(urgency: Urgency | string | undefined | null): string {
  switch (normalizeUrgency(urgency)) {
    case 'emergency': return 'EMERGENCY - Seek Immediate Care';
    case 'urgent': return 'URGENT - See Doctor Within 24 Hours';
    case 'routine': return 'ROUTINE - Schedule Appointment';
  }
}

function getUrgencyBg(urgency: Urgency | string | undefined | null): string {
  switch (normalizeUrgency(urgency)) {
    case 'emergency': return 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-300';
    case 'urgent': return 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300';
    case 'routine': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300';
  }
}

function getConfidenceColor(confidence: number | undefined | null): string {
  const c = Number(confidence) || 0;
  if (c >= 80) return 'text-emerald-600';
  if (c >= 50) return 'text-amber-600';
  return 'text-red-600';
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

// Normalize AI analysis results to safely handle missing/undefined fields
function normalizeImageAnalysis(raw: Record<string, unknown>): ImageAnalysisResult {
  const findings: ImageFinding[] = (Array.isArray(raw.findings) ? raw.findings : []).map((f: Record<string, unknown>) => ({
    name: String(f.name || 'Unknown Finding'),
    description: String(f.description || 'No description available'),
    confidence: Number(f.confidence) || 50,
    severity: normalizeSeverity(f.severity as string),
    location: String(f.location || 'Not specified'),
    associatedConditions: Array.isArray(f.associatedConditions) ? f.associatedConditions.map(String) : [],
  }));

  const dd: DifferentialDiagnosis[] = (Array.isArray(raw.differentialDiagnosis) ? raw.differentialDiagnosis : []).map((d: Record<string, unknown>) => ({
    condition: String(d.condition || 'Unknown Condition'),
    probability: Number(d.probability) || 50,
    severity: normalizeSeverity(d.severity as string),
    urgency: normalizeUrgency(d.urgency as string),
    matchedSymptoms: Array.isArray(d.matchedSymptoms) ? d.matchedSymptoms.map(String) : [],
    reasoning: String(d.reasoning || ''),
    keySymptomsToLookFor: Array.isArray(d.keySymptomsToLookFor) ? d.keySymptomsToLookFor.map(String) : undefined,
    recommendedTests: Array.isArray(d.recommendedTests) ? d.recommendedTests.map(String) : undefined,
    treatmentApproach: d.treatmentApproach ? String(d.treatmentApproach) : undefined,
    evidenceReference: d.evidenceReference ? String(d.evidenceReference) : undefined,
  }));

  return {
    imageType: String(raw.imageType || 'Medical Image'),
    quality: String(raw.quality || 'adequate'),
    findings,
    overallAssessment: String(raw.overallAssessment || 'Analysis completed'),
    differentialDiagnosis: dd,
    recommendations: Array.isArray(raw.recommendations) ? raw.recommendations.map(String) : ['Consult with a healthcare professional'],
    redFlags: Array.isArray(raw.redFlags) ? raw.redFlags.map(String) : [],
    urgency: normalizeUrgency(raw.urgency as string),
    disclaimer: String(raw.disclaimer || 'This AI analysis is for educational purposes only and should not replace professional medical evaluation.'),
  };
}

function normalizeSymptomAnalysis(raw: Record<string, unknown>): SymptomAnalysisResult {
  const dd: DifferentialDiagnosis[] = (Array.isArray(raw.differentialDiagnosis) ? raw.differentialDiagnosis : []).map((d: Record<string, unknown>) => ({
    condition: String(d.condition || 'Unknown Condition'),
    probability: Number(d.probability) || 50,
    severity: normalizeSeverity(d.severity as string),
    urgency: normalizeUrgency(d.urgency as string),
    matchedSymptoms: Array.isArray(d.matchedSymptoms) ? d.matchedSymptoms.map(String) : [],
    reasoning: String(d.reasoning || ''),
    keySymptomsToLookFor: Array.isArray(d.keySymptomsToLookFor) ? d.keySymptomsToLookFor.map(String) : undefined,
    recommendedTests: Array.isArray(d.recommendedTests) ? d.recommendedTests.map(String) : undefined,
    treatmentApproach: d.treatmentApproach ? String(d.treatmentApproach) : undefined,
    evidenceReference: d.evidenceReference ? String(d.evidenceReference) : undefined,
  }));

  return {
    extractedSymptoms: Array.isArray(raw.extractedSymptoms) ? raw.extractedSymptoms.map(String) : [],
    differentialDiagnosis: dd,
    redFlags: Array.isArray(raw.redFlags) ? raw.redFlags.map(String) : [],
    urgencyLevel: normalizeUrgency(raw.urgencyLevel as string),
    recommendedActions: Array.isArray(raw.recommendedActions) ? raw.recommendedActions.map(String) : ['Consult a healthcare professional'],
    ageSpecificConsiderations: raw.ageSpecificConsiderations ? String(raw.ageSpecificConsiderations) : undefined,
    drugInteractionAlerts: Array.isArray(raw.drugInteractionAlerts) ? raw.drugInteractionAlerts.map(String) : undefined,
    disclaimer: String(raw.disclaimer || 'This AI analysis is for educational purposes only and should not replace professional medical evaluation.'),
  };
}

// ─── MAIN COMPONENT ───

// Resize image if too large (max 1600px width/height) to prevent API payload issues
function resizeImageDataUrl(dataUrl: string, maxWidth = 1600, maxHeight = 1600): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width <= maxWidth && height <= maxHeight) {
        resolve(dataUrl);
        return;
      }
      const ratio = Math.min(maxWidth / width, maxHeight / height);
      width = Math.round(width * ratio);
      height = Math.round(height * ratio);
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) { resolve(dataUrl); return; }
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export default function Home() {
  const { toast } = useToast();

  // ── STATE ──
  const [activeTab, setActiveTab] = useState('image');
  const [imageData, setImageData] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageType, setImageType] = useState('Chest X-ray');
  const [isAnalyzingImage, setIsAnalyzingImage] = useState(false);
  const [imageAnalysisResult, setImageAnalysisResult] = useState<ImageAnalysisResult | null>(null);
  const [imageAnalysisProgress, setImageAnalysisProgress] = useState(0);

  const [symptoms, setSymptoms] = useState('');
  const [isAnalyzingSymptoms, setIsAnalyzingSymptoms] = useState(false);
  const [symptomAnalysisResult, setSymptomAnalysisResult] = useState<SymptomAnalysisResult | null>(null);
  const [symptomProgress, setSymptomProgress] = useState(0);

  const [patientInfo, setPatientInfo] = useState<PatientInfo>({
    age: '',
    gender: '',
    medicalHistory: '',
    medications: '',
    allergies: '',
  });

  const [history, setHistory] = useState<AnalysisHistory[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [drugInteractions, setDrugInteractions] = useState<DrugInteraction[]>([]);
  const [isCheckingInteractions, setIsCheckingInteractions] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // ── LOAD HISTORY FROM LOCALSTORAGE ──
  useEffect(() => {
    try {
      const saved = localStorage.getItem('neuromed-history');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch { /* ignore */ }
  }, []);

  // ── SAVE HISTORY TO LOCALSTORAGE ──
  const saveHistory = useCallback((newHistory: AnalysisHistory[]) => {
    setHistory(newHistory);
    try {
      localStorage.setItem('neuromed-history', JSON.stringify(newHistory.slice(0, 50)));
    } catch { /* ignore */ }
  }, []);

  // ── IMAGE UPLOAD ──
  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/bmp'];
    if (!validTypes.includes(file.type)) {
      toast({
        title: 'Invalid File Type',
        description: 'Please upload a JPG, PNG, WebP, GIF, or BMP image.',
        variant: 'destructive',
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: 'File Too Large',
        description: 'Please upload an image smaller than 10MB.',
        variant: 'destructive',
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setImagePreview(dataUrl);
      setImageData(dataUrl);
      setImageAnalysisResult(null);
    };
    reader.readAsDataURL(file);
  }, [toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/bmp'];
    if (!validTypes.includes(file.type)) {
      toast({
        title: 'Invalid File Type',
        description: 'Please upload a JPG, PNG, WebP, GIF, or BMP image.',
        variant: 'destructive',
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setImagePreview(dataUrl);
      setImageData(dataUrl);
      setImageAnalysisResult(null);
    };
    reader.readAsDataURL(file);
  }, [toast]);

  // ── IMAGE ANALYSIS ──
  const analyzeImage = useCallback(async () => {
    if (!imageData) {
      toast({ title: 'No Image', description: 'Please upload an image first.', variant: 'destructive' });
      return;
    }

    setIsAnalyzingImage(true);
    setImageAnalysisProgress(0);
    setImageAnalysisResult(null);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setImageAnalysisProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + Math.random() * 15;
      });
    }, 500);

    try {
      // Resize image to prevent oversized payloads
      const resizedImage = await resizeImageDataUrl(imageData);

      const response = await fetch('/api/analyze-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: resizedImage,
          imageType,
          patientInfo,
        }),
      });

      clearInterval(progressInterval);
      setImageAnalysisProgress(100);

      const data = await response.json();

      if (data.success && data.analysis) {
        const normalized = normalizeImageAnalysis(data.analysis as Record<string, unknown>);
        setImageAnalysisResult(normalized);

        // Save to history
        const newEntry: AnalysisHistory = {
          id: generateId(),
          type: 'image',
          date: new Date().toISOString(),
          summary: `${imageType} analysis: ${normalized.findings.length} findings detected`,
          result: normalized,
          patientInfo,
          imageData: imagePreview?.substring(0, 100), // Don't store full image
        };
        saveHistory([newEntry, ...history]);

        // Scroll to results
        setTimeout(() => {
          resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);

        toast({ title: 'Analysis Complete', description: 'Image analysis has been completed successfully.' });
      } else {
        toast({
          title: 'Analysis Failed',
          description: data.error || 'Failed to analyze image. Please try again.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      clearInterval(progressInterval);
      setImageAnalysisProgress(0);
      toast({
        title: 'Error',
        description: 'Network error. Please check your connection and try again.',
        variant: 'destructive',
      });
    } finally {
      setIsAnalyzingImage(false);
    }
  }, [imageData, imageType, patientInfo, imagePreview, history, saveHistory, toast]);

  // ── SYMPTOM ANALYSIS ──
  const analyzeSymptoms = useCallback(async () => {
    if (!symptoms.trim()) {
      toast({ title: 'No Symptoms', description: 'Please describe your symptoms.', variant: 'destructive' });
      return;
    }

    setIsAnalyzingSymptoms(true);
    setSymptomProgress(0);
    setSymptomAnalysisResult(null);

    const progressInterval = setInterval(() => {
      setSymptomProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + Math.random() * 12;
      });
    }, 500);

    try {
      const response = await fetch('/api/analyze-symptoms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms,
          patientInfo,
        }),
      });

      clearInterval(progressInterval);
      setSymptomProgress(100);

      const data = await response.json();

      if (data.success && data.analysis) {
        const normalized = normalizeSymptomAnalysis(data.analysis as Record<string, unknown>);
        setSymptomAnalysisResult(normalized);

        // Check drug interactions
        if (data.drugInteractions?.length > 0) {
          setDrugInteractions(data.drugInteractions);
        }

        // Save to history
        const newEntry: AnalysisHistory = {
          id: generateId(),
          type: 'symptom',
          date: new Date().toISOString(),
          summary: `Symptom analysis: "${symptoms.substring(0, 50)}..."`,
          result: normalized,
          patientInfo,
        };
        saveHistory([newEntry, ...history]);

        setTimeout(() => {
          resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);

        toast({ title: 'Analysis Complete', description: 'Symptom analysis has been completed.' });
      } else {
        toast({
          title: 'Analysis Failed',
          description: data.error || 'Failed to analyze symptoms.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      clearInterval(progressInterval);
      setSymptomProgress(0);
      toast({
        title: 'Error',
        description: 'Network error. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsAnalyzingSymptoms(false);
    }
  }, [symptoms, patientInfo, history, saveHistory, toast]);

  // ── DRUG INTERACTION CHECK ──
  const checkInteractions = useCallback(async () => {
    if (!patientInfo.medications.trim()) {
      toast({ title: 'No Medications', description: 'Please enter medications first.', variant: 'destructive' });
      return;
    }

    setIsCheckingInteractions(true);
    try {
      const meds = patientInfo.medications.split(',').map(m => m.trim()).filter(m => m.length > 0);
      const response = await fetch('/api/check-interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ medications: meds }),
      });

      const data = await response.json();
      if (data.success) {
        setDrugInteractions(data.interactions || []);
        if (data.categoryAlerts?.length > 0) {
          data.categoryAlerts.forEach((alert: string) => {
            toast({ title: 'Drug Alert', description: alert, variant: 'destructive' });
          });
        }
        if ((data.interactions?.length || 0) === 0 && (data.categoryAlerts?.length || 0) === 0) {
          toast({ title: 'No Interactions Found', description: 'No known interactions detected between the listed medications.' });
        }
      }
    } catch {
      toast({ title: 'Error', description: 'Failed to check interactions.', variant: 'destructive' });
    } finally {
      setIsCheckingInteractions(false);
    }
  }, [patientInfo.medications, toast]);

  // ── CLEAR HISTORY ──
  const clearHistory = useCallback(() => {
    saveHistory([]);
    toast({ title: 'History Cleared', description: 'All analysis history has been removed.' });
  }, [saveHistory, toast]);

  // ── EXPORT RESULTS ──
  const exportResults = useCallback(() => {
    const result = activeTab === 'image' ? imageAnalysisResult : symptomAnalysisResult;
    if (!result) return;

    let content = `NeuroMed AI - Analysis Report\n`;
    content += `================================\n`;
    content += `Date: ${new Date().toLocaleString()}\n`;
    content += `Type: ${activeTab === 'image' ? 'Medical Image Analysis' : 'Symptom Analysis'}\n\n`;

    if (patientInfo.age) content += `Patient Age: ${patientInfo.age}\n`;
    if (patientInfo.gender) content += `Patient Gender: ${patientInfo.gender}\n`;
    if (patientInfo.medicalHistory) content += `Medical History: ${patientInfo.medicalHistory}\n`;
    if (patientInfo.medications) content += `Medications: ${patientInfo.medications}\n`;
    content += `\n`;

    if (activeTab === 'image' && 'findings' in result) {
      const imgResult = result as ImageAnalysisResult;
      content += `IMAGE ANALYSIS RESULTS\n`;
      content += `----------------------\n`;
      content += `Image Type: ${imgResult.imageType}\n`;
      content += `Quality: ${imgResult.quality}\n`;
      content += `Urgency: ${getUrgencyLabel(imgResult.urgency)}\n\n`;
      content += `Overall Assessment: ${imgResult.overallAssessment}\n\n`;

      if (imgResult.findings?.length > 0) {
        content += `FINDINGS:\n`;
        imgResult.findings.forEach((f, i) => {
          content += `  ${i + 1}. ${f.name} (${normalizeSeverity(f.severity).toUpperCase()})\n`;
          content += `     Confidence: ${f.confidence}%\n`;
          content += `     Description: ${f.description}\n`;
          content += `     Location: ${f.location}\n\n`;
        });
      }

      if (imgResult.recommendations?.length > 0) {
        content += `RECOMMENDATIONS:\n`;
        imgResult.recommendations.forEach((r, i) => {
          content += `  ${i + 1}. ${r}\n`;
        });
      }
    } else if (activeTab === 'symptom' && 'extractedSymptoms' in result) {
      const sympResult = result as SymptomAnalysisResult;
      content += `SYMPTOM ANALYSIS RESULTS\n`;
      content += `------------------------\n`;
      content += `Extracted Symptoms: ${sympResult.extractedSymptoms?.join(', ')}\n`;
      content += `Urgency: ${getUrgencyLabel(sympResult.urgencyLevel)}\n\n`;

      if (sympResult.differentialDiagnosis?.length > 0) {
        content += `DIFFERENTIAL DIAGNOSIS:\n`;
        sympResult.differentialDiagnosis.forEach((d, i) => {
          content += `  ${i + 1}. ${d.condition} (Probability: ${d.probability}%, Severity: ${d.severity})\n`;
          content += `     Reasoning: ${d.reasoning}\n`;
          if (d.recommendedTests?.length) content += `     Recommended Tests: ${d.recommendedTests.join(', ')}\n`;
          content += `\n`;
        });
      }

      if (sympResult.recommendedActions?.length > 0) {
        content += `RECOMMENDED ACTIONS:\n`;
        sympResult.recommendedActions.forEach((a, i) => {
          content += `  ${i + 1}. ${a}\n`;
        });
      }
    }

    if (drugInteractions.length > 0) {
      content += `\nDRUG INTERACTIONS:\n`;
      drugInteractions.forEach((d, i) => {
        content += `  ${i + 1}. ${d.drug1} + ${d.drug2} (${normalizeSeverity(d.severity).toUpperCase()})\n`;
        content += `     ${d.description}\n`;
        content += `     Recommendation: ${d.recommendation}\n\n`;
      });
    }

    content += `\n================================\n`;
    content += `DISCLAIMER: This AI analysis is for educational and demonstration purposes only. `;
    content += `It is NOT a substitute for professional medical diagnosis by a qualified healthcare provider. `;
    content += `Always consult a licensed physician for medical advice and treatment.\n`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neuromed-analysis-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({ title: 'Report Exported', description: 'Analysis report has been downloaded.' });
  }, [activeTab, imageAnalysisResult, symptomAnalysisResult, patientInfo, drugInteractions, toast]);

  // ─── RENDER ───
  return (
    <TooltipProvider>
      <div className="min-h-screen flex flex-col bg-background">
        {/* ── HEADER ── */}
        <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
                    <Brain className="w-6 h-6 text-white brain-wave" />
                  </div>
                  <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-background animate-pulse" />
                </div>
                <div>
                  <h1 className="text-xl font-bold gradient-text tracking-tight">NeuroMed AI</h1>
                  <p className="text-[10px] text-muted-foreground -mt-0.5 tracking-widest uppercase">Advanced Medical Diagnostics</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setShowHistory(!showHistory)}
                      className="relative"
                    >
                      <History className="w-5 h-5" />
                      {history.length > 0 && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center">
                          {history.length}
                        </span>
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Analysis History</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={exportResults}
                      disabled={!imageAnalysisResult && !symptomAnalysisResult}
                    >
                      <Download className="w-5 h-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Export Report</TooltipContent>
                </Tooltip>

                <Dialog open={showDisclaimer} onOpenChange={setShowDisclaimer}>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Shield className="w-5 h-5" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-amber-500" />
                        Medical Disclaimer
                      </DialogTitle>
                      <DialogDescription asChild>
                        <div className="space-y-3 text-sm text-left pt-2">
                          <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>Not for Medical Diagnosis</AlertTitle>
                            <AlertDescription>
                              NeuroMed AI is an educational and demonstration tool only. It is NOT a substitute for professional medical advice, diagnosis, or treatment.
                            </AlertDescription>
                          </Alert>
                          <p><strong>Always seek the advice of a qualified healthcare provider</strong> with any questions regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something generated by this AI system.</p>
                          <p><strong>HIPAA Notice:</strong> This application is for demonstration purposes only. Do not enter real protected health information (PHI). Any data entered is stored locally in your browser and is not transmitted to any healthcare system.</p>
                          <p><strong>AI Limitations:</strong> The AI models used may produce inaccurate or incomplete results. Clinical judgment and verification by licensed professionals are essential for all medical decisions.</p>
                        </div>
                      </DialogDescription>
                    </DialogHeader>
                    <Button onClick={() => setShowDisclaimer(false)} className="mt-2">
                      I Understand - Continue
                    </Button>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </header>

        {/* ── MAIN CONTENT ── */}
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
          {/* Disclaimer Banner */}
          <Alert className="mb-6 border-amber-200 bg-amber-50/50 dark:bg-amber-950/10 dark:border-amber-800">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <AlertTitle className="text-amber-800 dark:text-amber-300 text-sm">For Educational & Demonstration Purposes Only</AlertTitle>
            <AlertDescription className="text-amber-700 dark:text-amber-400 text-xs">
              This AI-powered tool provides educational analysis only. Results must be verified by a qualified healthcare professional. Do not use for actual medical diagnosis.
            </AlertDescription>
          </Alert>

          {/* ── HISTORY PANEL ── */}
          {showHistory && (
            <Card className="mb-6 border-primary/20">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Analysis History
                  </CardTitle>
                  <div className="flex gap-2">
                    {history.length > 0 && (
                      <Button variant="ghost" size="sm" onClick={clearHistory} className="text-destructive hover:text-destructive">
                        <Trash2 className="w-4 h-4 mr-1" /> Clear All
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" onClick={() => setShowHistory(false)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {history.length === 0 ? (
                  <p className="text-muted-foreground text-sm text-center py-4">No analysis history yet. Start by analyzing an image or symptoms.</p>
                ) : (
                  <ScrollArea className="max-h-64">
                    <div className="space-y-2">
                      {history.map((entry) => (
                        <div
                          key={entry.id}
                          className="flex items-center gap-3 p-3 rounded-lg border border-border/50 hover:bg-accent/50 cursor-pointer transition-colors"
                          onClick={() => {
                            if (entry.type === 'image') {
                              const result = normalizeImageAnalysis(entry.result as Record<string, unknown>);
                              setImageAnalysisResult(result);
                              setActiveTab('image');
                            } else {
                              const result = normalizeSymptomAnalysis(entry.result as Record<string, unknown>);
                              setSymptomAnalysisResult(result);
                              setActiveTab('symptoms');
                            }
                            setShowHistory(false);
                          }}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${entry.type === 'image' ? 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400' : 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400'}`}>
                            {entry.type === 'image' ? <ImageIcon className="w-4 h-4" /> : <Stethoscope className="w-4 h-4" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{entry.summary}</p>
                            <p className="text-xs text-muted-foreground">{new Date(entry.date).toLocaleString()}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-muted-foreground" />
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                )}
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* ── LEFT COLUMN: Input Area ── */}
            <div className="lg:col-span-1 space-y-6">
              {/* Patient Information Card */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    Patient Information
                  </CardTitle>
                  <CardDescription className="text-xs">Optional context for more accurate analysis</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="age" className="text-xs">Age</Label>
                      <Input
                        id="age"
                        placeholder="e.g., 45"
                        value={patientInfo.age}
                        onChange={(e) => setPatientInfo({ ...patientInfo, age: e.target.value })}
                        className="h-8 text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="gender" className="text-xs">Gender</Label>
                      <Select value={patientInfo.gender} onValueChange={(v) => setPatientInfo({ ...patientInfo, gender: v })}>
                        <SelectTrigger className="h-8 text-sm">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="history" className="text-xs">Medical History</Label>
                    <Input
                      id="history"
                      placeholder="e.g., Diabetes, Hypertension"
                      value={patientInfo.medicalHistory}
                      onChange={(e) => setPatientInfo({ ...patientInfo, medicalHistory: e.target.value })}
                      className="h-8 text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="meds" className="text-xs flex items-center gap-1">
                      <Pill className="w-3 h-3" /> Medications
                    </Label>
                    <Input
                      id="meds"
                      placeholder="e.g., Metformin, Lisinopril"
                      value={patientInfo.medications}
                      onChange={(e) => setPatientInfo({ ...patientInfo, medications: e.target.value })}
                      className="h-8 text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="allergies" className="text-xs">Allergies</Label>
                    <Input
                      id="allergies"
                      placeholder="e.g., Penicillin"
                      value={patientInfo.allergies}
                      onChange={(e) => setPatientInfo({ ...patientInfo, allergies: e.target.value })}
                      className="h-8 text-sm"
                    />
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-xs"
                    onClick={checkInteractions}
                    disabled={isCheckingInteractions || !patientInfo.medications.trim()}
                  >
                    {isCheckingInteractions ? (
                      <Activity className="w-3 h-3 mr-1 animate-spin" />
                    ) : (
                      <Pill className="w-3 h-3 mr-1" />
                    )}
                    Check Drug Interactions
                  </Button>
                </CardContent>
              </Card>

              {/* Drug Interactions Card */}
              {drugInteractions.length > 0 && (
                <Card className="border-red-200 dark:border-red-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2 text-red-700 dark:text-red-400">
                      <AlertTriangle className="w-4 h-4" />
                      Drug Interactions ({drugInteractions.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="max-h-48">
                      <div className="space-y-2">
                        {drugInteractions.map((interaction, i) => (
                          <div key={i} className={`p-2 rounded-lg border text-xs ${getSeverityBg(interaction.severity)}`}>
                            <div className="flex items-center gap-1.5 mb-1">
                              <Badge variant={getSeverityBadgeVariant(interaction.severity)} className="text-[10px] px-1.5 py-0">
                                {normalizeSeverity(interaction.severity).toUpperCase()}
                              </Badge>
                              <span className="font-medium">
                                {interaction.drug1} + {interaction.drug2}
                              </span>
                            </div>
                            <p className="text-muted-foreground">{interaction.description}</p>
                            <p className="mt-1 font-medium">{interaction.recommendation}</p>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* ── MIDDLE + RIGHT: Analysis Tabs ── */}
            <div className="lg:col-span-2 space-y-6">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="w-full grid grid-cols-2">
                  <TabsTrigger value="image" className="flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">Image Analysis</span>
                    <span className="sm:hidden">Image</span>
                  </TabsTrigger>
                  <TabsTrigger value="symptoms" className="flex items-center gap-2">
                    <Stethoscope className="w-4 h-4" />
                    <span className="hidden sm:inline">Symptom Analysis</span>
                    <span className="sm:hidden">Symptoms</span>
                  </TabsTrigger>
                </TabsList>

                {/* ── IMAGE ANALYSIS TAB ── */}
                <TabsContent value="image" className="space-y-4 mt-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Eye className="w-4 h-4 text-primary" />
                        Medical Image Analysis
                      </CardTitle>
                      <CardDescription className="text-xs">
                        Upload X-rays, MRIs, CT scans, ultrasounds, or other medical images for AI-powered analysis
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Image Type Selector */}
                      <div className="space-y-1.5">
                        <Label className="text-xs">Image Type</Label>
                        <Select value={imageType} onValueChange={setImageType}>
                          <SelectTrigger className="h-9 text-sm">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Chest X-ray">Chest X-ray</SelectItem>
                            <SelectItem value="Brain CT/MRI">Brain CT/MRI</SelectItem>
                            <SelectItem value="Abdominal CT">Abdominal CT</SelectItem>
                            <SelectItem value="Spine MRI">Spine MRI</SelectItem>
                            <SelectItem value="Mammogram">Mammogram</SelectItem>
                            <SelectItem value="Ultrasound">Ultrasound</SelectItem>
                            <SelectItem value="Other Medical Image">Other Medical Image</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Upload Area */}
                      {!imagePreview ? (
                        <div
                          className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer"
                          onClick={() => fileInputRef.current?.click()}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={handleDrop}
                        >
                          <div className="flex flex-col items-center gap-3">
                            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                              <Upload className="w-7 h-7 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">Drop your medical image here</p>
                              <p className="text-xs text-muted-foreground mt-1">or click to browse</p>
                            </div>
                            <p className="text-[10px] text-muted-foreground">
                              JPG, PNG, WebP, GIF, BMP • Max 10MB
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div className="relative rounded-xl overflow-hidden border border-border">
                            <img
                              src={imagePreview}
                              alt="Uploaded medical image"
                              className="w-full max-h-80 object-contain bg-black/5 dark:bg-white/5"
                            />
                            <Button
                              variant="secondary"
                              size="icon"
                              className="absolute top-2 right-2 h-7 w-7"
                              onClick={() => {
                                setImagePreview(null);
                                setImageData(null);
                                setImageAnalysisResult(null);
                              }}
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                          <Button
                            className="w-full"
                            onClick={analyzeImage}
                            disabled={isAnalyzingImage}
                          >
                            {isAnalyzingImage ? (
                              <>
                                <Activity className="w-4 h-4 mr-2 animate-spin" />
                                Analyzing Image...
                              </>
                            ) : (
                              <>
                                <Zap className="w-4 h-4 mr-2" />
                                Analyze with AI
                              </>
                            )}
                          </Button>
                        </div>
                      )}

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />

                      {/* Analysis Progress */}
                      {isAnalyzingImage && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground analysis-pulse">AI is analyzing the image...</span>
                            <span className="font-medium">{Math.round(imageAnalysisProgress)}%</span>
                          </div>
                          <Progress value={imageAnalysisProgress} className="h-2" />
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <div className="flex gap-1">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                            Processing through Vision Language Model
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Image Analysis Results */}
                  {imageAnalysisResult && (
                    <div ref={resultsRef} className="space-y-4">
                      {/* Urgency Banner */}
                      <div className={`p-3 rounded-xl border-2 ${getUrgencyBg(imageAnalysisResult.urgency)} flex items-center gap-3`}>
                        {imageAnalysisResult.urgency === 'emergency' ? (
                          <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
                        ) : imageAnalysisResult.urgency === 'urgent' ? (
                          <Activity className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                        ) : (
                          <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                        )}
                        <div>
                          <p className="font-semibold text-sm">{getUrgencyLabel(imageAnalysisResult.urgency)}</p>
                          <p className="text-xs opacity-80">{imageAnalysisResult.overallAssessment}</p>
                        </div>
                      </div>

                      {/* Findings */}
                      {imageAnalysisResult.findings?.length > 0 && (
                        <Card>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <Search className="w-4 h-4 text-primary" />
                              Detected Findings ({imageAnalysisResult.findings.length})
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {imageAnalysisResult.findings.map((finding, i) => (
                                <div key={i} className={`p-3 rounded-lg border ${getSeverityBg(finding.severity)}`}>
                                  <div className="flex items-start justify-between gap-2 mb-2">
                                    <div className="flex items-center gap-2">
                                      <Badge variant={getSeverityBadgeVariant(finding.severity)} className="text-[10px]">
                                        {normalizeSeverity(finding.severity).toUpperCase()}
                                      </Badge>
                                      <h4 className="font-semibold text-sm">{finding.name}</h4>
                                    </div>
                                    <div className={`text-sm font-bold ${getConfidenceColor(finding.confidence)}`}>
                                      {finding.confidence}%
                                    </div>
                                  </div>
                                  <Progress
                                    value={finding.confidence}
                                    className="h-1.5 mb-2"
                                  />
                                  <p className="text-xs text-muted-foreground mb-1">{finding.description}</p>
                                  {finding.location && (
                                    <p className="text-xs"><span className="font-medium">Location:</span> {finding.location}</p>
                                  )}
                                  {finding.associatedConditions?.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-2">
                                      {finding.associatedConditions.map((c, j) => (
                                        <Badge key={j} variant="outline" className="text-[10px]">
                                          {c}
                                        </Badge>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      {/* Differential Diagnosis */}
                      {imageAnalysisResult.differentialDiagnosis?.length > 0 && (
                        <Card>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <ClipboardList className="w-4 h-4 text-primary" />
                              Differential Diagnosis
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <Accordion type="single" collapsible className="w-full">
                              {imageAnalysisResult.differentialDiagnosis.map((dd, i) => (
                                <AccordionItem key={i} value={`dd-${i}`}>
                                  <AccordionTrigger className="py-2 hover:no-underline">
                                    <div className="flex items-center gap-2 text-left">
                                      <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-bold">
                                        {i + 1}
                                      </span>
                                      <span className="font-medium text-sm">{dd.condition}</span>
                                      <Badge variant={getSeverityBadgeVariant(dd.severity)} className="text-[10px] ml-auto mr-2">
                                        {normalizeSeverity(dd.severity).toUpperCase()}
                                      </Badge>
                                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                                        {dd.probability}%
                                      </span>
                                    </div>
                                  </AccordionTrigger>
                                  <AccordionContent>
                                    <div className="pl-8 space-y-2 text-xs">
                                      <p><span className="font-medium">Reasoning:</span> {dd.reasoning}</p>
                                      {dd.recommendedTests?.length > 0 && (
                                        <div>
                                          <span className="font-medium">Recommended Tests:</span>
                                          <ul className="list-disc pl-4 mt-1 space-y-0.5">
                                            {dd.recommendedTests.map((t, j) => (
                                              <li key={j}>{t}</li>
                                            ))}
                                          </ul>
                                        </div>
                                      )}
                                      {dd.treatmentApproach && (
                                        <p><span className="font-medium">Treatment:</span> {dd.treatmentApproach}</p>
                                      )}
                                      {dd.evidenceReference && (
                                        <p className="text-muted-foreground"><span className="font-medium">Reference:</span> {dd.evidenceReference}</p>
                                      )}
                                    </div>
                                  </AccordionContent>
                                </AccordionItem>
                              ))}
                            </Accordion>
                          </CardContent>
                        </Card>
                      )}

                      {/* Red Flags */}
                      {imageAnalysisResult.redFlags?.length > 0 && (
                        <Alert variant="destructive">
                          <AlertTriangle className="h-4 w-4" />
                          <AlertTitle>Red Flags Detected</AlertTitle>
                          <AlertDescription>
                            <ul className="list-disc pl-4 mt-1 space-y-0.5">
                              {imageAnalysisResult.redFlags.map((rf, i) => (
                                <li key={i} className="text-sm">{rf}</li>
                              ))}
                            </ul>
                          </AlertDescription>
                        </Alert>
                      )}

                      {/* Recommendations */}
                      {imageAnalysisResult.recommendations?.length > 0 && (
                        <Card>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <FileText className="w-4 h-4 text-primary" />
                              Recommendations
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-2">
                              {imageAnalysisResult.recommendations.map((rec, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                  <ChevronRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                  {rec}
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      )}

                      {/* Disclaimer */}
                      <Alert className="border-border">
                        <Info className="h-4 w-4" />
                        <AlertDescription className="text-xs text-muted-foreground">
                          {imageAnalysisResult.disclaimer || 'This AI analysis is for educational purposes only and should not replace professional medical evaluation.'}
                        </AlertDescription>
                      </Alert>
                    </div>
                  )}
                </TabsContent>

                {/* ── SYMPTOM ANALYSIS TAB ── */}
                <TabsContent value="symptoms" className="space-y-4 mt-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Thermometer className="w-4 h-4 text-primary" />
                        Symptom Analysis
                      </CardTitle>
                      <CardDescription className="text-xs">
                        Describe your symptoms in natural language. The AI will extract key symptoms and provide a differential diagnosis.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="symptoms" className="text-xs">Describe Your Symptoms</Label>
                        <Textarea
                          id="symptoms"
                          placeholder="e.g., I've been experiencing severe chest pain that radiates to my left arm, along with shortness of breath and sweating for the past 30 minutes..."
                          value={symptoms}
                          onChange={(e) => setSymptoms(e.target.value)}
                          rows={4}
                          className="text-sm resize-none"
                        />
                        <p className="text-[10px] text-muted-foreground">
                          Be as descriptive as possible. Include onset, duration, severity, and any associated symptoms.
                        </p>
                      </div>

                      {/* Common Symptom Suggestions */}
                      <div className="space-y-1.5">
                        <Label className="text-xs">Quick Symptom Templates</Label>
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            { label: 'Chest Pain', value: 'Severe crushing chest pain radiating to left arm, with shortness of breath, sweating, and nausea' },
                            { label: 'Headache', value: 'Severe sudden onset headache, worst headache of my life, with neck stiffness and photophobia' },
                            { label: 'Abdominal Pain', value: 'Right lower quadrant abdominal pain, nausea, vomiting, low-grade fever, loss of appetite' },
                            { label: 'Shortness of Breath', value: 'Progressive shortness of breath, worse with exertion, leg swelling, fatigue, orthopnea' },
                            { label: 'Back Pain', value: 'Low back pain radiating down the left leg, numbness and tingling, worse with sitting' },
                          ].map((template) => (
                            <Button
                              key={template.label}
                              variant="outline"
                              size="sm"
                              className="text-xs h-7"
                              onClick={() => setSymptoms(template.value)}
                            >
                              {template.label}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <Button
                        className="w-full"
                        onClick={analyzeSymptoms}
                        disabled={isAnalyzingSymptoms || !symptoms.trim()}
                      >
                        {isAnalyzingSymptoms ? (
                          <>
                            <Activity className="w-4 h-4 mr-2 animate-spin" />
                            Analyzing Symptoms...
                          </>
                        ) : (
                          <>
                            <Zap className="w-4 h-4 mr-2" />
                            Analyze Symptoms
                          </>
                        )}
                      </Button>

                      {/* Progress */}
                      {isAnalyzingSymptoms && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground analysis-pulse">AI is analyzing symptoms...</span>
                            <span className="font-medium">{Math.round(symptomProgress)}%</span>
                          </div>
                          <Progress value={symptomProgress} className="h-2" />
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <div className="flex gap-1">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                            Processing through Language Model
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Symptom Analysis Results */}
                  {symptomAnalysisResult && (
                    <div ref={resultsRef} className="space-y-4">
                      {/* Urgency Banner */}
                      <div className={`p-3 rounded-xl border-2 ${getUrgencyBg(symptomAnalysisResult.urgencyLevel)} flex items-center gap-3`}>
                        {symptomAnalysisResult.urgencyLevel === 'emergency' ? (
                          <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
                        ) : symptomAnalysisResult.urgencyLevel === 'urgent' ? (
                          <Activity className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                        ) : (
                          <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                        )}
                        <div>
                          <p className="font-semibold text-sm">{getUrgencyLabel(symptomAnalysisResult.urgencyLevel)}</p>
                        </div>
                      </div>

                      {/* Extracted Symptoms */}
                      {symptomAnalysisResult.extractedSymptoms?.length > 0 && (
                        <Card>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <Search className="w-4 h-4 text-primary" />
                              Extracted Symptoms
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="flex flex-wrap gap-1.5">
                              {symptomAnalysisResult.extractedSymptoms.map((symptom, i) => (
                                <Badge key={i} variant="secondary" className="text-xs">
                                  {symptom}
                                </Badge>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      {/* Differential Diagnosis */}
                      {symptomAnalysisResult.differentialDiagnosis?.length > 0 && (
                        <Card>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <ClipboardList className="w-4 h-4 text-primary" />
                              Differential Diagnosis
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {symptomAnalysisResult.differentialDiagnosis.map((dd, i) => (
                                <div key={i} className={`p-3 rounded-lg border ${getSeverityBg(dd.severity)}`}>
                                  <div className="flex items-start justify-between gap-2 mb-2">
                                    <div className="flex items-center gap-2">
                                      <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-bold">
                                        {i + 1}
                                      </span>
                                      <h4 className="font-semibold text-sm">{dd.condition}</h4>
                                      <Badge variant={getSeverityBadgeVariant(dd.severity)} className="text-[10px]">
                                        {normalizeSeverity(dd.severity).toUpperCase()}
                                      </Badge>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                      <span className={`text-sm font-bold ${getConfidenceColor(dd.probability)}`}>
                                        {dd.probability}%
                                      </span>
                                    </div>
                                  </div>
                                  <Progress value={dd.probability} className="h-1.5 mb-2" />
                                  <p className="text-xs text-muted-foreground mb-1">
                                    <span className="font-medium">Reasoning:</span> {dd.reasoning}
                                  </p>
                                  {dd.matchedSymptoms?.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-1.5 mb-1.5">
                                      <span className="text-xs font-medium mr-1">Matched:</span>
                                      {dd.matchedSymptoms.map((s, j) => (
                                        <Badge key={j} variant="outline" className="text-[10px] bg-background/50">
                                          {s}
                                        </Badge>
                                      ))}
                                    </div>
                                  )}
                                  {dd.keySymptomsToLookFor?.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-1 mb-1.5">
                                      <span className="text-xs font-medium mr-1">Also look for:</span>
                                      {dd.keySymptomsToLookFor.map((s, j) => (
                                        <Badge key={j} variant="secondary" className="text-[10px]">
                                          {s}
                                        </Badge>
                                      ))}
                                    </div>
                                  )}
                                  {dd.recommendedTests?.length > 0 && (
                                    <div className="mt-1.5">
                                      <span className="text-xs font-medium">Recommended Tests: </span>
                                      <span className="text-xs text-muted-foreground">{dd.recommendedTests.join(', ')}</span>
                                    </div>
                                  )}
                                  {dd.treatmentApproach && (
                                    <p className="text-xs mt-1">
                                      <span className="font-medium">Treatment: </span>
                                      {dd.treatmentApproach}
                                    </p>
                                  )}
                                  {dd.evidenceReference && (
                                    <p className="text-[10px] text-muted-foreground mt-1">
                                      📚 {dd.evidenceReference}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      {/* Red Flags */}
                      {symptomAnalysisResult.redFlags?.length > 0 && (
                        <Alert variant="destructive">
                          <AlertTriangle className="h-4 w-4" />
                          <AlertTitle>Red Flags Detected</AlertTitle>
                          <AlertDescription>
                            <ul className="list-disc pl-4 mt-1 space-y-0.5">
                              {symptomAnalysisResult.redFlags.map((rf, i) => (
                                <li key={i} className="text-sm">{rf}</li>
                              ))}
                            </ul>
                          </AlertDescription>
                        </Alert>
                      )}

                      {/* Drug Interaction Alerts */}
                      {symptomAnalysisResult.drugInteractionAlerts?.length > 0 && (
                        <Alert className="border-amber-200 bg-amber-50/50 dark:bg-amber-950/10 dark:border-amber-800">
                          <Pill className="h-4 w-4 text-amber-600" />
                          <AlertTitle className="text-amber-800 dark:text-amber-300">Drug Interaction Alerts</AlertTitle>
                          <AlertDescription>
                            <ul className="list-disc pl-4 mt-1 space-y-0.5">
                              {symptomAnalysisResult.drugInteractionAlerts.map((alert, i) => (
                                <li key={i} className="text-sm text-amber-700 dark:text-amber-400">{alert}</li>
                              ))}
                            </ul>
                          </AlertDescription>
                        </Alert>
                      )}

                      {/* Age-Specific Considerations */}
                      {symptomAnalysisResult.ageSpecificConsiderations && (
                        <Card>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                              <User className="w-4 h-4 text-primary" />
                              Age-Specific Considerations
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-xs text-muted-foreground">{symptomAnalysisResult.ageSpecificConsiderations}</p>
                          </CardContent>
                        </Card>
                      )}

                      {/* Recommended Actions */}
                      {symptomAnalysisResult.recommendedActions?.length > 0 && (
                        <Card>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <FileText className="w-4 h-4 text-primary" />
                              Recommended Actions
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-2">
                              {symptomAnalysisResult.recommendedActions.map((action, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                  <ChevronRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                  {action}
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      )}

                      {/* Disclaimer */}
                      <Alert className="border-border">
                        <Info className="h-4 w-4" />
                        <AlertDescription className="text-xs text-muted-foreground">
                          {symptomAnalysisResult.disclaimer || 'This AI analysis is for educational purposes only and should not replace professional medical evaluation.'}
                        </AlertDescription>
                      </Alert>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* ── FEATURE CARDS ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {[
              {
                icon: <ImageIcon className="w-5 h-5" />,
                title: 'Image Analysis',
                desc: 'AI-powered medical image interpretation using Vision Language Models',
                color: 'from-teal-500 to-cyan-600',
              },
              {
                icon: <Stethoscope className="w-5 h-5" />,
                title: 'Symptom Assessment',
                desc: 'Natural language symptom processing with differential diagnosis',
                color: 'from-cyan-500 to-blue-600',
              },
              {
                icon: <Pill className="w-5 h-5" />,
                title: 'Drug Interactions',
                desc: 'Comprehensive medication interaction checking and safety alerts',
                color: 'from-emerald-500 to-teal-600',
              },
              {
                icon: <Heart className="w-5 h-5" />,
                title: 'Clinical Support',
                desc: 'Evidence-based guidelines and clinical decision recommendations',
                color: 'from-rose-500 to-pink-600',
              },
            ].map((feature, i) => (
              <Card key={i} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* ── MEDICAL CONDITIONS DATABASE BROWSER ── */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Medical Knowledge Base
              </CardTitle>
              <CardDescription>
                Browse our comprehensive database of 30+ medical conditions across multiple specialties
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {[
                  { name: 'Cardiovascular', icon: <Heart className="w-4 h-4" />, conditions: ['acs', 'mi', 'pe', 'heart_failure', 'aortic_dissection', 'arrhythmia', 'hypertension'] },
                  { name: 'Respiratory', icon: <Activity className="w-4 h-4" />, conditions: ['pneumonia', 'copd', 'asthma', 'pulmonary_fibrosis', 'covid19', 'tuberculosis'] },
                  { name: 'Neurological', icon: <Brain className="w-4 h-4" />, conditions: ['stroke', 'tia', 'migraine', 'seizure', 'meningitis', 'ms', 'parkinsons'] },
                  { name: 'Gastrointestinal', icon: <FileText className="w-4 h-4" />, conditions: ['appendicitis', 'diverticulitis', 'pancreatitis', 'cholecystitis', 'gerd', 'pud', 'ibd', 'ibs'] },
                  { name: 'Infectious', icon: <Shield className="w-4 h-4" />, conditions: ['sepsis', 'uti', 'cellulitis', 'endocarditis', 'pyelonephritis'] },
                  { name: 'Endocrine', icon: <Thermometer className="w-4 h-4" />, conditions: ['dka', 'thyroid_disorder', 'adrenal_insufficiency'] },
                  { name: 'Musculoskeletal', icon: <User className="w-4 h-4" />, conditions: ['fracture', 'back_pain'] },
                  { name: 'Psychiatric', icon: <Brain className="w-4 h-4" />, conditions: ['anxiety', 'depression', 'panic_disorder'] },
                ].map((category) => (
                  <AccordionItem key={category.name} value={category.name}>
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex items-center gap-2">
                        {category.icon}
                        <span className="font-medium">{category.name}</span>
                        <Badge variant="secondary" className="text-[10px] ml-2">{category.conditions.length}</Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-6">
                        {category.conditions.map((condId) => {
                          // We'll use a simple mapping since the full data is in the lib
                          const nameMap: Record<string, string> = {
                            acs: 'Acute Coronary Syndrome', mi: 'Myocardial Infarction', pe: 'Pulmonary Embolism',
                            heart_failure: 'Heart Failure', aortic_dissection: 'Aortic Dissection', arrhythmia: 'Cardiac Arrhythmia',
                            hypertension: 'Hypertensive Emergency', pneumonia: 'Pneumonia', copd: 'COPD Exacerbation',
                            asthma: 'Asthma Exacerbation', pulmonary_fibrosis: 'Pulmonary Fibrosis', covid19: 'COVID-19',
                            tuberculosis: 'Tuberculosis', stroke: 'Ischemic Stroke', tia: 'TIA',
                            migraine: 'Migraine', seizure: 'Seizure/Epilepsy', meningitis: 'Meningitis',
                            ms: 'Multiple Sclerosis', parkinsons: "Parkinson's Disease",
                            appendicitis: 'Appendicitis', diverticulitis: 'Diverticulitis',
                            pancreatitis: 'Pancreatitis', cholecystitis: 'Cholecystitis',
                            gerd: 'GERD', pud: 'Peptic Ulcer Disease', ibd: 'IBD', ibs: 'IBS',
                            sepsis: 'Sepsis/Septic Shock', uti: 'UTI', cellulitis: 'Cellulitis',
                            endocarditis: 'Infective Endocarditis', pyelonephritis: 'Pyelonephritis',
                            dka: 'Diabetic Ketoacidosis', thyroid_disorder: 'Thyroid Disorder',
                            adrenal_insufficiency: 'Adrenal Insufficiency', fracture: 'Fracture',
                            back_pain: 'Low Back Pain', anxiety: 'Generalized Anxiety',
                            depression: 'Major Depression', panic_disorder: 'Panic Disorder',
                          };
                          return (
                            <div key={condId} className="flex items-center gap-2 p-2 rounded-lg hover:bg-accent/50 transition-colors">
                              <ChevronRight className="w-3 h-3 text-primary" />
                              <span className="text-sm">{nameMap[condId] || condId}</span>
                            </div>
                          );
                        })}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </main>

        {/* ── FOOTER ── */}
        <footer className="border-t border-border/50 bg-background/80 backdrop-blur-xl mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
                  <Brain className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-xs font-medium">NeuroMed AI</span>
                <span className="text-xs text-muted-foreground">•</span>
                <span className="text-xs text-muted-foreground">Educational & Demonstration Tool</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>Not for Medical Diagnosis</span>
                <span>•</span>
                <span>AI-Powered Analysis</span>
                <span>•</span>
                <span>HIPAA: Demo Only</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  );
}
