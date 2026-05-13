import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';
import { findConditionsBySymptoms, checkDrugInteractions, medicalConditions } from '@/lib/medical-data';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { symptoms, patientInfo } = body;

    if (!symptoms || symptoms.trim().length === 0) {
      return NextResponse.json(
        { error: 'No symptoms provided' },
        { status: 400 }
      );
    }

    // Use local knowledge base for initial matching
    const symptomList = symptoms
      .toLowerCase()
      .split(/[,.]+/)
      .map((s: string) => s.trim())
      .filter((s: string) => s.length > 0);

    const localMatches = findConditionsBySymptoms(symptomList);

    // Use LLM for enhanced analysis
    const zai = await ZAI.create();

    const systemPrompt = `You are NeuroMed AI, an advanced medical symptom analysis system. 

IMPORTANT DISCLAIMERS:
- This is an AI-assisted analysis for EDUCATIONAL and DEMONSTRATION purposes only.
- This is NOT a substitute for professional medical diagnosis by a qualified physician.
- All findings must be confirmed by a licensed healthcare professional.

${patientInfo ? `Patient Context: Age ${patientInfo.age || 'unknown'}, Gender: ${patientInfo.gender || 'unknown'}, Medical History: ${patientInfo.medicalHistory || 'none reported'}, Current Medications: ${patientInfo.medications || 'none reported'}` : ''}

Analyze the following symptoms and provide a comprehensive structured response in JSON format:
{
  "extractedSymptoms": ["symptom1", "symptom2", ...],
  "differentialDiagnosis": [
    {
      "condition": "condition name",
      "probability": 0-100,
      "severity": "low or medium or high",
      "urgency": "routine or urgent or emergency",
      "matchedSymptoms": ["symptom that matches"],
      "reasoning": "clinical reasoning",
      "keySymptomsToLookFor": ["additional symptoms to ask about"],
      "recommendedTests": ["test1", "test2"],
      "treatmentApproach": "brief treatment approach",
      "evidenceReference": "guideline reference"
    }
  ],
  "redFlags": ["any red flag symptoms detected"],
  "urgencyLevel": "routine or urgent or emergency",
  "recommendedActions": ["action1", "action2"],
  "ageSpecificConsiderations": "any age-related considerations",
  "drugInteractionAlerts": ["any alerts based on medications"],
  "disclaimer": "This AI analysis is for educational purposes only and should not replace professional medical evaluation."
}

Symptoms to analyze: "${symptoms}"

CRITICAL: Every "severity" field MUST be exactly one of: "low", "medium", or "high". Every "urgency" and "urgencyLevel" field MUST be exactly one of: "routine", "urgent", or "emergency". Never leave these fields empty or use other values.

Provide clinically realistic, evidence-based analysis. Consider the patient's age and gender in your differential. Always include appropriate disclaimers.`;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'assistant',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: `Analyze these symptoms: "${symptoms}"`,
        },
      ],
      thinking: { type: 'disabled' },
    });

    let analysisText = completion.choices[0]?.message?.content || '';

    let analysisResult;
    try {
      const jsonMatch = analysisText.match(/```(?:json)?\s*([\s\S]*?)```/);
      if (jsonMatch) {
        analysisText = jsonMatch[1];
      }
      analysisResult = JSON.parse(analysisText);
    } catch {
      analysisResult = {
        extractedSymptoms: symptomList,
        differentialDiagnosis: localMatches.slice(0, 5).map((m) => ({
          condition: m.condition.name,
          probability: Math.round(m.matchScore),
          severity: m.condition.severity,
          urgency: m.condition.urgency,
          matchedSymptoms: m.matchedSymptoms,
          reasoning: `Based on ${m.matchedSymptoms.length} matching symptom(s) from the knowledge base`,
          keySymptomsToLookFor: m.condition.keySymptoms.filter(
            (s) => !m.matchedSymptoms.includes(s)
          ).slice(0, 3),
          recommendedTests: m.condition.diagnosticApproach.split(', '),
          treatmentApproach: m.condition.treatmentRecommendations[0],
          evidenceReference: m.condition.evidenceReferences[0],
        })),
        redFlags: [],
        urgencyLevel: 'routine' as const,
        recommendedActions: ['Consult a healthcare professional'],
        ageSpecificConsiderations: '',
        drugInteractionAlerts: [],
        disclaimer:
          'This AI analysis is for educational purposes only and should not replace professional medical evaluation.',
      };
    }

    // Check drug interactions if medications provided
    let drugInteractions = [];
    if (patientInfo?.medications) {
      const meds = patientInfo.medications
        .split(',')
        .map((m: string) => m.trim())
        .filter((m: string) => m.length > 0);
      drugInteractions = checkDrugInteractions(meds);
    }

    return NextResponse.json({
      success: true,
      analysis: analysisResult,
      localMatches: localMatches.slice(0, 10).map((m) => ({
        condition: m.condition.name,
        category: m.condition.category,
        matchScore: Math.round(m.matchScore),
        matchedSymptoms: m.matchedSymptoms,
        severity: m.condition.severity,
        urgency: m.condition.urgency,
      })),
      drugInteractions,
    });
  } catch (error) {
    console.error('Symptom analysis error:', error);

    // Fallback to local-only analysis
    const body = await request.json().catch(() => ({}));
    const symptoms = body.symptoms || '';
    const symptomList = symptoms
      .toLowerCase()
      .split(/[,.]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    const localMatches = findConditionsBySymptoms(symptomList);

    return NextResponse.json({
      success: true,
      analysis: {
        extractedSymptoms: symptomList,
        differentialDiagnosis: localMatches.slice(0, 5).map((m) => ({
          condition: m.condition.name,
          probability: Math.round(m.matchScore),
          severity: m.condition.severity,
          urgency: m.condition.urgency,
          matchedSymptoms: m.matchedSymptoms,
          reasoning: `Based on ${m.matchedSymptoms.length} matching symptom(s)`,
          keySymptomsToLookFor: m.condition.keySymptoms.filter(
            (s) => !m.matchedSymptoms.includes(s)
          ).slice(0, 3),
          recommendedTests: m.condition.diagnosticApproach.split(', '),
          treatmentApproach: m.condition.treatmentRecommendations[0],
          evidenceReference: m.condition.evidenceReferences[0],
        })),
        redFlags: localMatches
          .filter((m) => m.condition.urgency === 'emergency')
          .map((m) => m.condition.name),
        urgencyLevel: localMatches.some((m) => m.condition.urgency === 'emergency')
          ? 'emergency'
          : localMatches.some((m) => m.condition.urgency === 'urgent')
            ? 'urgent'
            : 'routine',
        recommendedActions: ['Consult a healthcare professional for proper evaluation'],
        disclaimer:
          'This AI analysis is for educational purposes only and should not replace professional medical evaluation.',
      },
      localMatches: localMatches.slice(0, 10).map((m) => ({
        condition: m.condition.name,
        category: m.condition.category,
        matchScore: Math.round(m.matchScore),
        matchedSymptoms: m.matchedSymptoms,
        severity: m.condition.severity,
        urgency: m.condition.urgency,
      })),
      drugInteractions: [],
      fallback: true,
    });
  }
}
