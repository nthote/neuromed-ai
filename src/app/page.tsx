'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  Brain, Upload, Stethoscope, AlertTriangle, CheckCircle2, ChevronDown,
  Activity, Heart, Shield, FileText, Clock, Trash2, Download, X,
  Search, User, Pill, Image as ImageIcon, BarChart3, AlertCircle,
  ChevronRight, Info, Zap, Eye, Thermometer, History, ClipboardList,
  LogOut, Loader2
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import AuthPage from '@/components/auth/auth-page';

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
    case 'high': return 'text-rose-600';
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
    case 'high': return 'bg-rose-50/80 border-rose-200 dark:bg-rose-950/20 dark:border-rose-800';
    case 'medium': return 'bg-amber-50/80 border-amber-200 dark:bg-amber-950/20 dark:border-amber-800';
    case 'low': return 'bg-emerald-50/80 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-800';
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
    case 'emergency': return 'bg-rose-100/80 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 border-rose-300 dark:border-rose-800';
    case 'urgent': return 'bg-amber-100/80 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 border-amber-300 dark:border-amber-800';
    case 'routine': return 'bg-emerald-100/80 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800';
  }
}

function getConfidenceColor(confidence: number | undefined | null): string {
  const c = Number(confidence) || 0;
  if (c >= 80) return 'text-emerald-600';
  if (c >= 50) return 'text-amber-600';
  return 'text-rose-600';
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

  // ── AUTH STATE ──
  const [user, setUser] = useState<{ id: string; name: string; email: string } | null>(null);
  const [isLoadingSession, setIsLoadingSession] = useState(true);
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  // ── DASHBOARD STATE ──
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

  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // ── CHECK SESSION ON MOUNT ──
  useEffect(() => {
    fetch('/api/auth/session')
      .then(r => r.json())
      .then(data => {
        if (data.success && data.user) {
          setUser(data.user);
          loadUserHistory();
        }
      })
      .catch(() => { /* ignore */ })
      .finally(() => setIsLoadingSession(false));
  }, []);

  // ── LOAD USER HISTORY FROM DB ──
  const loadUserHistory = useCallback(async () => {
    try {
      const res = await fetch('/api/analyses');
      const data = await res.json();
      if (data.success && data.analyses) {
        setHistory(data.analyses);
      }
    } catch { /* ignore */ }
  }, []);

  // ── LOGIN HANDLER ──
  const handleLogin = useCallback(async (email: string, password: string, remember: boolean): Promise<{ success: boolean; error?: string; user?: { id: string; name: string; email: string } }> => {
    setIsAuthLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, remember }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setUser(data.user);
        loadUserHistory();
      }
      return data;
    } catch {
      return { success: false, error: 'Network error. Please try again.' };
    } finally {
      setIsAuthLoading(false);
    }
  }, [loadUserHistory]);

  // ── SIGNUP HANDLER ──
  const handleSignup = useCallback(async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string; user?: { id: string; name: string; email: string } }> => {
    setIsAuthLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setUser(data.user);
      }
      return data;
    } catch {
      return { success: false, error: 'Network error. Please try again.' };
    } finally {
      setIsAuthLoading(false);
    }
  }, []);

  // ── GOOGLE SIGN IN HANDLER ──
  const handleGoogleSignIn = useCallback(async () => {
    toast({ title: 'Coming Soon', description: 'Google Sign In will be available soon.' });
  }, [toast]);

  // ── LOGOUT HANDLER ──
  const handleLogout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch { /* ignore */ }
    setUser(null);
    setHistory([]);
    setDrugInteractions([]);
    setImageAnalysisResult(null);
    setSymptomAnalysisResult(null);
    setImagePreview(null);
    setImageData(null);
    setSymptoms('');
  }, []);

  // ── SAVE HISTORY (to DB + state) ──
  const saveHistory = useCallback((newHistory: AnalysisHistory[]) => {
    setHistory(newHistory);
  }, []);

  // ── SAVE ANALYSIS TO DB ──
  const saveAnalysisToDb = useCallback(async (entry: AnalysisHistory) => {
    try {
      await fetch('/api/analyses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: entry.type,
          summary: entry.summary,
          result: entry.result,
          patientInfo: entry.patientInfo,
          imageType: entry.type === 'image' ? imageType : undefined,
        }),
      });
    } catch { /* ignore */ }
  }, [imageType]);

  // ── IMAGE UPLOAD ──
  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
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

        const newEntry: AnalysisHistory = {
          id: generateId(),
          type: 'image',
          date: new Date().toISOString(),
          summary: `${imageType} analysis: ${normalized.findings.length} findings detected`,
          result: normalized,
          patientInfo,
          imageData: imagePreview?.substring(0, 100),
        };
        const newHistory = [newEntry, ...history];
        saveHistory(newHistory);
        saveAnalysisToDb(newEntry);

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
  }, [imageData, imageType, patientInfo, imagePreview, history, saveHistory, saveAnalysisToDb, toast]);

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

        if (data.drugInteractions?.length > 0) {
          setDrugInteractions(data.drugInteractions);
        }

        const newEntry: AnalysisHistory = {
          id: generateId(),
          type: 'symptom',
          date: new Date().toISOString(),
          summary: `Symptom analysis: "${symptoms.substring(0, 50)}..."`,
          result: normalized,
          patientInfo,
        };
        const newHistory = [newEntry, ...history];
        saveHistory(newHistory);
        saveAnalysisToDb(newEntry);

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
  }, [symptoms, patientInfo, history, saveHistory, saveAnalysisToDb, toast]);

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
  const clearHistory = useCallback(async () => {
    saveHistory([]);
    try {
      await fetch('/api/analyses', { method: 'DELETE' });
    } catch { /* ignore */ }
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
    content += `Generated by NeuroMed AI v2.0\n`;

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

  // ── SESSION LOADING STATE ──
  if (isLoadingSession) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-teal-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-teal-950/20">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-600 flex items-center justify-center shadow-xl shadow-teal-500/30">
              <Brain className="w-8 h-8 text-white brain-wave" />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-white dark:border-slate-950 animate-pulse" />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              NeuroMed AI
            </h1>
            <p className="text-xs text-muted-foreground mt-1 tracking-widest uppercase">Loading your session...</p>
          </div>
          <div className="flex gap-1.5 mt-2">
            <div className="w-2 h-2 rounded-full bg-teal-500 animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 rounded-full bg-teal-500 animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 rounded-full bg-teal-500 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </div>
    );
  }

  // ── SHOW AUTH PAGE IF NOT LOGGED IN ──
  if (!user) {
    return (
      <AuthPage
        onLogin={handleLogin}
        onSignup={handleSignup}
        onGoogleSignIn={handleGoogleSignIn}
        isLoading={isAuthLoading}
      />
    );
  }

  // ── USER INITIALS FOR AVATAR ──
  const userInitials = user.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);

  // ─── RENDER DASHBOARD ───
  return (
    <TooltipProvider>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-teal-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-teal-950/20">
        {/* ── HEADER ── */}
        <header className="sticky top-0 z-50 bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 dark:from-teal-900 dark:via-teal-800 dark:to-cyan-900 shadow-lg shadow-teal-900/10">
          <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-18 py-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg ring-1 ring-white/20">
                    <Brain className="w-6 h-6 text-white brain-wave" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-teal-700 animate-pulse shadow-lg shadow-emerald-400/50" />
                </div>
                <div>
                  <h1 className="text-2xl font-extrabold text-white tracking-tight">
                    NeuroMed AI
                  </h1>
                  <p className="text-[10px] text-teal-100/80 -mt-0.5 tracking-[0.2em] uppercase font-medium">Advanced Medical Diagnostics</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setShowHistory(!showHistory)}
                      className="relative text-white/80 hover:text-white hover:bg-white/10"
                    >
                      <History className="w-5 h-5" />
                      {history.length > 0 && (
                        <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-amber-400 text-slate-900 text-[10px] font-bold rounded-full flex items-center justify-center shadow-md">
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
                      className="text-white/80 hover:text-white hover:bg-white/10 disabled:opacity-40"
                    >
                      <Download className="w-5 h-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Export Report</TooltipContent>
                </Tooltip>

                {/* User menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-2 text-white/90 hover:text-white hover:bg-white/10 px-2 ml-1">
                      <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-xs font-bold ring-1 ring-white/20">
                        {userInitials}
                      </div>
                      <span className="hidden sm:inline text-sm font-medium max-w-[120px] truncate">{user.name}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-rose-600 dark:text-rose-400 cursor-pointer">
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </header>

        {/* ── MAIN CONTENT ── */}
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
          {/* ── HISTORY PANEL ── */}
          {showHistory && (
            <Card className="mb-6 border-teal-200/50 dark:border-teal-800/50 bg-white/80 backdrop-blur-xl shadow-xl shadow-teal-500/5">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-md">
                      <Clock className="w-4 h-4 text-white" />
                    </div>
                    Analysis History
                  </CardTitle>
                  <div className="flex gap-2">
                    {history.length > 0 && (
                      <Button variant="ghost" size="sm" onClick={clearHistory} className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/20">
                        <Trash2 className="w-4 h-4 mr-1" /> Clear All
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" onClick={() => setShowHistory(false)} className="hover:bg-slate-100 dark:hover:bg-slate-800">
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
                          className="flex items-center gap-3 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60 hover:bg-gradient-to-r hover:from-teal-50/50 hover:to-cyan-50/50 dark:hover:from-teal-950/20 dark:hover:to-cyan-950/20 cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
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
                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center shadow-sm ${entry.type === 'image' ? 'bg-gradient-to-br from-teal-400 to-cyan-500 text-white' : 'bg-gradient-to-br from-violet-400 to-purple-500 text-white'}`}>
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
              <Card className="border-slate-200/60 dark:border-slate-700/60 bg-white/70 backdrop-blur-xl shadow-lg shadow-slate-200/50 dark:shadow-slate-900/30 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-teal-500 via-cyan-500 to-violet-500" />
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-md">
                      <User className="w-3.5 h-3.5 text-white" />
                    </div>
                    Patient Information
                  </CardTitle>
                  <CardDescription className="text-xs">Optional context for more accurate analysis</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="age" className="text-xs font-medium text-slate-600 dark:text-slate-400">Age</Label>
                      <Input
                        id="age"
                        placeholder="e.g., 45"
                        value={patientInfo.age}
                        onChange={(e) => setPatientInfo({ ...patientInfo, age: e.target.value })}
                        className="h-8 text-sm bg-white/80 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 focus:border-teal-400 focus:ring-teal-400/20"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="gender" className="text-xs font-medium text-slate-600 dark:text-slate-400">Gender</Label>
                      <Select value={patientInfo.gender} onValueChange={(v) => setPatientInfo({ ...patientInfo, gender: v })}>
                        <SelectTrigger className="h-8 text-sm bg-white/80 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700">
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
                    <Label htmlFor="history" className="text-xs font-medium text-slate-600 dark:text-slate-400">Medical History</Label>
                    <Input
                      id="history"
                      placeholder="e.g., Diabetes, Hypertension"
                      value={patientInfo.medicalHistory}
                      onChange={(e) => setPatientInfo({ ...patientInfo, medicalHistory: e.target.value })}
                      className="h-8 text-sm bg-white/80 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 focus:border-teal-400 focus:ring-teal-400/20"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="meds" className="text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center gap-1">
                      <Pill className="w-3 h-3 text-violet-500" /> Medications
                    </Label>
                    <Input
                      id="meds"
                      placeholder="e.g., Metformin, Lisinopril"
                      value={patientInfo.medications}
                      onChange={(e) => setPatientInfo({ ...patientInfo, medications: e.target.value })}
                      className="h-8 text-sm bg-white/80 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 focus:border-violet-400 focus:ring-violet-400/20"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="allergies" className="text-xs font-medium text-slate-600 dark:text-slate-400">Allergies</Label>
                    <Input
                      id="allergies"
                      placeholder="e.g., Penicillin"
                      value={patientInfo.allergies}
                      onChange={(e) => setPatientInfo({ ...patientInfo, allergies: e.target.value })}
                      className="h-8 text-sm bg-white/80 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 focus:border-rose-400 focus:ring-rose-400/20"
                    />
                  </div>
                  <Button
                    size="sm"
                    className="w-full text-xs bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white shadow-md shadow-violet-500/20 transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/30"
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
                <Card className="border-rose-200 dark:border-rose-800/60 bg-white/70 backdrop-blur-xl shadow-lg shadow-rose-200/30 dark:shadow-rose-900/20 overflow-hidden">
                  <div className="h-1 bg-gradient-to-r from-rose-500 via-red-500 to-orange-500" />
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2 text-rose-700 dark:text-rose-400">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-rose-500 to-red-600 flex items-center justify-center shadow-md">
                        <AlertTriangle className="w-3.5 h-3.5 text-white" />
                      </div>
                      Drug Interactions ({drugInteractions.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="max-h-48">
                      <div className="space-y-2">
                        {drugInteractions.map((interaction, i) => (
                          <div key={i} className={`p-2.5 rounded-xl border text-xs ${getSeverityBg(interaction.severity)} transition-all duration-200 hover:shadow-md`}>
                            <div className="flex items-center gap-1.5 mb-1">
                              <Badge variant={getSeverityBadgeVariant(interaction.severity)} className="text-[10px] px-1.5 py-0">
                                {normalizeSeverity(interaction.severity).toUpperCase()}
                              </Badge>
                              <span className="font-semibold">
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
                <TabsList className="w-full grid grid-cols-2 bg-white/70 dark:bg-slate-800/50 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 p-1 shadow-md h-12">
                  <TabsTrigger value="image" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-teal-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-teal-500/20 rounded-lg transition-all duration-200 text-sm font-medium">
                    <ImageIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">Image Analysis</span>
                    <span className="sm:hidden">Image</span>
                  </TabsTrigger>
                  <TabsTrigger value="symptoms" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-500 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-violet-500/20 rounded-lg transition-all duration-200 text-sm font-medium">
                    <Stethoscope className="w-4 h-4" />
                    <span className="hidden sm:inline">Symptom Analysis</span>
                    <span className="sm:hidden">Symptoms</span>
                  </TabsTrigger>
                </TabsList>

                {/* ── IMAGE ANALYSIS TAB ── */}
                <TabsContent value="image" className="space-y-4 mt-4">
                  <Card className="border-slate-200/60 dark:border-slate-700/60 bg-white/70 backdrop-blur-xl shadow-lg shadow-slate-200/50 dark:shadow-slate-900/30 overflow-hidden">
                    <div className="h-1 bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500" />
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-md">
                          <Eye className="w-3.5 h-3.5 text-white" />
                        </div>
                        Medical Image Analysis
                      </CardTitle>
                      <CardDescription className="text-xs">
                        Upload X-rays, MRIs, CT scans, ultrasounds, or other medical images for AI-powered analysis
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Image Type Selector */}
                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium text-slate-600 dark:text-slate-400">Image Type</Label>
                        <Select value={imageType} onValueChange={setImageType}>
                          <SelectTrigger className="h-9 text-sm bg-white/80 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700">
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
                          className="border-2 border-dashed border-teal-300 dark:border-teal-700 rounded-xl p-8 text-center hover:border-teal-500 hover:bg-gradient-to-br hover:from-teal-50/50 hover:to-cyan-50/50 dark:hover:from-teal-950/20 dark:hover:to-cyan-950/20 transition-all duration-300 cursor-pointer group"
                          onClick={() => fileInputRef.current?.click()}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={handleDrop}
                        >
                          <div className="flex flex-col items-center gap-3">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-100 to-cyan-100 dark:from-teal-900/30 dark:to-cyan-900/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                              <Upload className="w-7 h-7 text-teal-600 dark:text-teal-400" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Drop your medical image here</p>
                              <p className="text-xs text-muted-foreground mt-1">or click to browse</p>
                            </div>
                            <p className="text-[10px] text-muted-foreground bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                              JPG, PNG, WebP, GIF, BMP &bull; Max 10MB
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-inner">
                            <img
                              src={imagePreview}
                              alt="Uploaded medical image"
                              className="w-full max-h-80 object-contain bg-black/5 dark:bg-white/5"
                            />
                            <Button
                              variant="secondary"
                              size="icon"
                              className="absolute top-2 right-2 h-7 w-7 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm hover:bg-rose-50 dark:hover:bg-rose-950/30 shadow-md"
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
                            className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white shadow-lg shadow-teal-500/20 transition-all duration-200 hover:shadow-xl hover:shadow-teal-500/30 font-semibold"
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
                        <div className="space-y-2 p-4 rounded-xl bg-gradient-to-r from-teal-50/50 to-cyan-50/50 dark:from-teal-950/20 dark:to-cyan-950/20 border border-teal-200/50 dark:border-teal-800/50">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-teal-700 dark:text-teal-300 font-medium analysis-pulse">AI is analyzing the image...</span>
                            <span className="font-bold text-teal-700 dark:text-teal-300">{Math.round(imageAnalysisProgress)}%</span>
                          </div>
                          <Progress value={imageAnalysisProgress} className="h-2 [&>div]:bg-gradient-to-r [&>div]:from-teal-500 [&>div]:to-cyan-400" />
                          <div className="flex items-center gap-2 text-xs text-teal-600 dark:text-teal-400">
                            <div className="flex gap-1">
                              <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                              <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                              <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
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
                      <div className={`p-4 rounded-xl border-2 ${getUrgencyBg(imageAnalysisResult.urgency)} flex items-center gap-3 shadow-lg backdrop-blur-sm`}>
                        {imageAnalysisResult.urgency === 'emergency' ? (
                          <div className="w-10 h-10 rounded-xl bg-rose-200/60 dark:bg-rose-900/40 flex items-center justify-center">
                            <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                          </div>
                        ) : imageAnalysisResult.urgency === 'urgent' ? (
                          <div className="w-10 h-10 rounded-xl bg-amber-200/60 dark:bg-amber-900/40 flex items-center justify-center">
                            <Activity className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-xl bg-emerald-200/60 dark:bg-emerald-900/40 flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                          </div>
                        )}
                        <div>
                          <p className="font-bold text-sm">{getUrgencyLabel(imageAnalysisResult.urgency)}</p>
                          <p className="text-xs opacity-80">{imageAnalysisResult.overallAssessment}</p>
                        </div>
                      </div>

                      {/* Findings */}
                      {imageAnalysisResult.findings?.length > 0 && (
                        <Card className="border-slate-200/60 dark:border-slate-700/60 bg-white/70 backdrop-blur-xl shadow-lg overflow-hidden">
                          <div className="h-0.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-violet-500" />
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-md">
                                <Search className="w-3.5 h-3.5 text-white" />
                              </div>
                              Detected Findings ({imageAnalysisResult.findings.length})
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {imageAnalysisResult.findings.map((finding, i) => (
                                <div key={i} className={`p-3.5 rounded-xl border ${getSeverityBg(finding.severity)} transition-all duration-200 hover:shadow-md`}>
                                  <div className="flex items-start justify-between gap-2 mb-2">
                                    <div className="flex items-center gap-2">
                                      <Badge variant={getSeverityBadgeVariant(finding.severity)} className="text-[10px] font-bold">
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
                                    className="h-1.5 mb-2 [&>div]:bg-gradient-to-r [&>div]:from-teal-500 [&>div]:to-cyan-400"
                                  />
                                  <p className="text-xs text-muted-foreground mb-1">{finding.description}</p>
                                  {finding.location && (
                                    <p className="text-xs"><span className="font-medium">Location:</span> {finding.location}</p>
                                  )}
                                  {finding.associatedConditions?.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-2">
                                      {finding.associatedConditions.map((c, j) => (
                                        <Badge key={j} variant="outline" className="text-[10px] bg-white/50 dark:bg-slate-800/50">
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
                        <Card className="border-slate-200/60 dark:border-slate-700/60 bg-white/70 backdrop-blur-xl shadow-lg overflow-hidden">
                          <div className="h-0.5 bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500" />
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-md">
                                <ClipboardList className="w-3.5 h-3.5 text-white" />
                              </div>
                              Differential Diagnosis
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <Accordion type="single" collapsible className="w-full">
                              {imageAnalysisResult.differentialDiagnosis.map((dd, i) => (
                                <AccordionItem key={i} value={`dd-${i}`}>
                                  <AccordionTrigger className="py-2.5 hover:no-underline hover:bg-slate-50/50 dark:hover:bg-slate-800/30 rounded-lg px-2 transition-colors">
                                    <div className="flex items-center gap-2 text-left">
                                      <span className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 text-violet-700 dark:text-violet-300 text-xs flex items-center justify-center font-bold shadow-sm">
                                        {i + 1}
                                      </span>
                                      <span className="font-medium text-sm">{dd.condition}</span>
                                      <Badge variant={getSeverityBadgeVariant(dd.severity)} className="text-[10px] ml-auto mr-2">
                                        {normalizeSeverity(dd.severity).toUpperCase()}
                                      </Badge>
                                      <span className="text-xs text-muted-foreground whitespace-nowrap font-semibold">
                                        {dd.probability}%
                                      </span>
                                    </div>
                                  </AccordionTrigger>
                                  <AccordionContent>
                                    <div className="pl-9 space-y-2 text-xs">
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
                        <Alert variant="destructive" className="border-rose-300 dark:border-rose-800 bg-rose-50/80 dark:bg-rose-950/30 backdrop-blur-sm shadow-lg shadow-rose-200/20 dark:shadow-rose-900/10">
                          <AlertTriangle className="h-4 w-4" />
                          <AlertTitle className="font-bold">Red Flags Detected</AlertTitle>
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
                        <Card className="border-slate-200/60 dark:border-slate-700/60 bg-white/70 backdrop-blur-xl shadow-lg overflow-hidden">
                          <div className="h-0.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500" />
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
                                <FileText className="w-3.5 h-3.5 text-white" />
                              </div>
                              Recommendations
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-2">
                              {imageAnalysisResult.recommendations.map((rec, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                  <ChevronRight className="w-4 h-4 text-teal-600 dark:text-teal-400 mt-0.5 flex-shrink-0" />
                                  {rec}
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  )}
                </TabsContent>

                {/* ── SYMPTOM ANALYSIS TAB ── */}
                <TabsContent value="symptoms" className="space-y-4 mt-4">
                  <Card className="border-slate-200/60 dark:border-slate-700/60 bg-white/70 backdrop-blur-xl shadow-lg shadow-slate-200/50 dark:shadow-slate-900/30 overflow-hidden">
                    <div className="h-1 bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500" />
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-md">
                          <Thermometer className="w-3.5 h-3.5 text-white" />
                        </div>
                        Symptom Analysis
                      </CardTitle>
                      <CardDescription className="text-xs">
                        Describe your symptoms in natural language. The AI will extract key symptoms and provide a differential diagnosis.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="symptoms" className="text-xs font-medium text-slate-600 dark:text-slate-400">Describe Your Symptoms</Label>
                        <Textarea
                          id="symptoms"
                          placeholder="e.g., I've been experiencing severe chest pain that radiates to my left arm, along with shortness of breath and sweating for the past 30 minutes..."
                          value={symptoms}
                          onChange={(e) => setSymptoms(e.target.value)}
                          rows={4}
                          className="text-sm resize-none bg-white/80 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 focus:border-violet-400 focus:ring-violet-400/20"
                        />
                        <p className="text-[10px] text-muted-foreground">
                          Be as descriptive as possible. Include onset, duration, severity, and any associated symptoms.
                        </p>
                      </div>

                      {/* Common Symptom Suggestions */}
                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium text-slate-600 dark:text-slate-400">Quick Symptom Templates</Label>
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
                              className="text-xs h-7 border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/30 hover:border-violet-300 dark:hover:border-violet-700 transition-all duration-200"
                              onClick={() => setSymptoms(template.value)}
                            >
                              {template.label}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <Button
                        className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white shadow-lg shadow-violet-500/20 transition-all duration-200 hover:shadow-xl hover:shadow-violet-500/30 font-semibold"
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
                        <div className="space-y-2 p-4 rounded-xl bg-gradient-to-r from-violet-50/50 to-purple-50/50 dark:from-violet-950/20 dark:to-purple-950/20 border border-violet-200/50 dark:border-violet-800/50">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-violet-700 dark:text-violet-300 font-medium analysis-pulse">AI is analyzing symptoms...</span>
                            <span className="font-bold text-violet-700 dark:text-violet-300">{Math.round(symptomProgress)}%</span>
                          </div>
                          <Progress value={symptomProgress} className="h-2 [&>div]:bg-gradient-to-r [&>div]:from-violet-500 [&>div]:to-purple-400" />
                          <div className="flex items-center gap-2 text-xs text-violet-600 dark:text-violet-400">
                            <div className="flex gap-1">
                              <div className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                              <div className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                              <div className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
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
                      <div className={`p-4 rounded-xl border-2 ${getUrgencyBg(symptomAnalysisResult.urgencyLevel)} flex items-center gap-3 shadow-lg backdrop-blur-sm`}>
                        {symptomAnalysisResult.urgencyLevel === 'emergency' ? (
                          <div className="w-10 h-10 rounded-xl bg-rose-200/60 dark:bg-rose-900/40 flex items-center justify-center">
                            <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                          </div>
                        ) : symptomAnalysisResult.urgencyLevel === 'urgent' ? (
                          <div className="w-10 h-10 rounded-xl bg-amber-200/60 dark:bg-amber-900/40 flex items-center justify-center">
                            <Activity className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-xl bg-emerald-200/60 dark:bg-emerald-900/40 flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                          </div>
                        )}
                        <div>
                          <p className="font-bold text-sm">{getUrgencyLabel(symptomAnalysisResult.urgencyLevel)}</p>
                        </div>
                      </div>

                      {/* Extracted Symptoms */}
                      {symptomAnalysisResult.extractedSymptoms?.length > 0 && (
                        <Card className="border-slate-200/60 dark:border-slate-700/60 bg-white/70 backdrop-blur-xl shadow-lg overflow-hidden">
                          <div className="h-0.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-violet-500" />
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-md">
                                <Search className="w-3.5 h-3.5 text-white" />
                              </div>
                              Extracted Symptoms
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="flex flex-wrap gap-1.5">
                              {symptomAnalysisResult.extractedSymptoms.map((symptom, i) => (
                                <Badge key={i} variant="secondary" className="text-xs bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 text-teal-700 dark:text-teal-300 border border-teal-200/50 dark:border-teal-800/50 font-medium">
                                  {symptom}
                                </Badge>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      {/* Differential Diagnosis */}
                      {symptomAnalysisResult.differentialDiagnosis?.length > 0 && (
                        <Card className="border-slate-200/60 dark:border-slate-700/60 bg-white/70 backdrop-blur-xl shadow-lg overflow-hidden">
                          <div className="h-0.5 bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500" />
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-md">
                                <ClipboardList className="w-3.5 h-3.5 text-white" />
                              </div>
                              Differential Diagnosis
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {symptomAnalysisResult.differentialDiagnosis.map((dd, i) => (
                                <div key={i} className={`p-3.5 rounded-xl border ${getSeverityBg(dd.severity)} transition-all duration-200 hover:shadow-md`}>
                                  <div className="flex items-start justify-between gap-2 mb-2">
                                    <div className="flex items-center gap-2">
                                      <span className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 text-violet-700 dark:text-violet-300 text-xs flex items-center justify-center font-bold shadow-sm">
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
                                  <Progress value={dd.probability} className="h-1.5 mb-2 [&>div]:bg-gradient-to-r [&>div]:from-violet-500 [&>div]:to-purple-400" />
                                  <p className="text-xs text-muted-foreground mb-1">
                                    <span className="font-medium">Reasoning:</span> {dd.reasoning}
                                  </p>
                                  {dd.matchedSymptoms?.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-1.5 mb-1.5">
                                      <span className="text-xs font-medium mr-1">Matched:</span>
                                      {dd.matchedSymptoms.map((s, j) => (
                                        <Badge key={j} variant="outline" className="text-[10px] bg-white/50 dark:bg-slate-800/50">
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
                                      {dd.evidenceReference}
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
                        <Alert variant="destructive" className="border-rose-300 dark:border-rose-800 bg-rose-50/80 dark:bg-rose-950/30 backdrop-blur-sm shadow-lg shadow-rose-200/20 dark:shadow-rose-900/10">
                          <AlertTriangle className="h-4 w-4" />
                          <AlertTitle className="font-bold">Red Flags Detected</AlertTitle>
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
                        <Alert className="border-amber-300 dark:border-amber-800 bg-amber-50/80 dark:bg-amber-950/30 backdrop-blur-sm shadow-lg shadow-amber-200/20 dark:shadow-amber-900/10">
                          <Pill className="h-4 w-4 text-amber-600" />
                          <AlertTitle className="text-amber-800 dark:text-amber-300 font-bold">Drug Interaction Alerts</AlertTitle>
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
                        <Card className="border-slate-200/60 dark:border-slate-700/60 bg-white/70 backdrop-blur-xl shadow-lg overflow-hidden">
                          <div className="h-0.5 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400" />
                          <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-md">
                                <User className="w-3.5 h-3.5 text-white" />
                              </div>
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
                        <Card className="border-slate-200/60 dark:border-slate-700/60 bg-white/70 backdrop-blur-xl shadow-lg overflow-hidden">
                          <div className="h-0.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500" />
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
                                <FileText className="w-3.5 h-3.5 text-white" />
                              </div>
                              Recommended Actions
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-2">
                              {symptomAnalysisResult.recommendedActions.map((action, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                  <ChevronRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                                  {action}
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* ── FEATURE CARDS ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {[
              {
                icon: <ImageIcon className="w-5 h-5" />,
                title: 'Image Analysis',
                desc: 'AI-powered medical image interpretation using Vision Language Models',
                gradient: 'from-teal-500 to-cyan-600',
                shadowColor: 'shadow-teal-500/20',
                hoverShadow: 'hover:shadow-teal-500/30',
              },
              {
                icon: <Stethoscope className="w-5 h-5" />,
                title: 'Symptom Assessment',
                desc: 'Natural language symptom processing with differential diagnosis',
                gradient: 'from-violet-500 to-purple-600',
                shadowColor: 'shadow-violet-500/20',
                hoverShadow: 'hover:shadow-violet-500/30',
              },
              {
                icon: <Pill className="w-5 h-5" />,
                title: 'Drug Interactions',
                desc: 'Comprehensive medication interaction checking and safety alerts',
                gradient: 'from-amber-500 to-orange-600',
                shadowColor: 'shadow-amber-500/20',
                hoverShadow: 'hover:shadow-amber-500/30',
              },
              {
                icon: <Heart className="w-5 h-5" />,
                title: 'Clinical Support',
                desc: 'Evidence-based guidelines and clinical decision recommendations',
                gradient: 'from-rose-500 to-pink-600',
                shadowColor: 'shadow-rose-500/20',
                hoverShadow: 'hover:shadow-rose-500/30',
              },
            ].map((feature, i) => (
              <Card key={i} className={`group border-slate-200/60 dark:border-slate-700/60 bg-white/70 backdrop-blur-xl hover:shadow-xl ${feature.shadowColor} ${feature.hoverShadow} transition-all duration-300 hover:-translate-y-1.5 overflow-hidden`}>
                <div className={`h-1 bg-gradient-to-r ${feature.gradient}`} />
                <CardContent className="p-5">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-3 shadow-lg ${feature.shadowColor} group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-sm mb-1">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* ── MEDICAL CONDITIONS DATABASE BROWSER ── */}
          <Card className="mt-8 border-slate-200/60 dark:border-slate-700/60 bg-white/70 backdrop-blur-xl shadow-lg shadow-slate-200/50 dark:shadow-slate-900/30 overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-teal-500 via-violet-500 to-fuchsia-500" />
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center shadow-md">
                  <BarChart3 className="w-4 h-4 text-white" />
                </div>
                Medical Knowledge Base
              </CardTitle>
              <CardDescription>
                Browse our comprehensive database of 30+ medical conditions across multiple specialties
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {[
                  { name: 'Cardiovascular', icon: <Heart className="w-4 h-4" />, conditions: ['acs', 'mi', 'pe', 'heart_failure', 'aortic_dissection', 'arrhythmia', 'hypertension'], gradient: 'from-rose-500 to-pink-600' },
                  { name: 'Respiratory', icon: <Activity className="w-4 h-4" />, conditions: ['pneumonia', 'copd', 'asthma', 'pulmonary_fibrosis', 'covid19', 'tuberculosis'], gradient: 'from-cyan-500 to-blue-600' },
                  { name: 'Neurological', icon: <Brain className="w-4 h-4" />, conditions: ['stroke', 'tia', 'migraine', 'seizure', 'meningitis', 'ms', 'parkinsons'], gradient: 'from-violet-500 to-purple-600' },
                  { name: 'Gastrointestinal', icon: <FileText className="w-4 h-4" />, conditions: ['appendicitis', 'diverticulitis', 'pancreatitis', 'cholecystitis', 'gerd', 'pud', 'ibd', 'ibs'], gradient: 'from-amber-500 to-orange-600' },
                  { name: 'Infectious', icon: <Shield className="w-4 h-4" />, conditions: ['sepsis', 'uti', 'cellulitis', 'endocarditis', 'pyelonephritis'], gradient: 'from-emerald-500 to-teal-600' },
                  { name: 'Endocrine', icon: <Thermometer className="w-4 h-4" />, conditions: ['dka', 'thyroid_disorder', 'adrenal_insufficiency'], gradient: 'from-teal-500 to-cyan-600' },
                  { name: 'Musculoskeletal', icon: <User className="w-4 h-4" />, conditions: ['fracture', 'back_pain'], gradient: 'from-slate-500 to-slate-600' },
                  { name: 'Psychiatric', icon: <Brain className="w-4 h-4" />, conditions: ['anxiety', 'depression', 'panic_disorder'], gradient: 'from-fuchsia-500 to-pink-600' },
                ].map((category) => (
                  <AccordionItem key={category.name} value={category.name}>
                    <AccordionTrigger className="hover:no-underline hover:bg-slate-50/50 dark:hover:bg-slate-800/30 rounded-lg px-2 transition-colors">
                      <div className="flex items-center gap-2">
                        <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${category.gradient} flex items-center justify-center text-white shadow-sm`}>
                          {category.icon}
                        </div>
                        <span className="font-medium">{category.name}</span>
                        <Badge variant="secondary" className="text-[10px] ml-2 bg-slate-100 dark:bg-slate-800">{category.conditions.length}</Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-6">
                        {category.conditions.map((condId) => {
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
                            <div key={condId} className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-gradient-to-r hover:from-teal-50/50 hover:to-cyan-50/50 dark:hover:from-teal-950/20 dark:hover:to-cyan-950/20 transition-all duration-200 hover:shadow-sm cursor-pointer">
                              <ChevronRight className="w-3 h-3 text-teal-600 dark:text-teal-400" />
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
        <footer className="mt-auto relative">
          <div className="h-0.5 bg-gradient-to-r from-teal-500 via-violet-500 to-fuchsia-500" />
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-200/50 dark:border-slate-800/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-md shadow-teal-500/20">
                    <Brain className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-sm font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">NeuroMed AI</span>
                  <span className="text-xs text-muted-foreground/50">|</span>
                  <span className="text-xs font-medium text-muted-foreground">Powered by Advanced AI</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="font-medium bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">NeuroMed AI v2.0</span>
                  <span className="text-muted-foreground/30">|</span>
                  <span>AI-Powered Analysis</span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  );
}
