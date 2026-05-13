import { NextRequest, NextResponse } from 'next/server';
import { checkDrugInteractions, drugInteractions } from '@/lib/medical-data';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { medications } = body;

    if (!medications || !Array.isArray(medications) || medications.length === 0) {
      return NextResponse.json(
        { error: 'No medications provided' },
        { status: 400 }
      );
    }

    const interactions = checkDrugInteractions(medications);

    // Also check for common medication categories
    const medLower = medications.map(m => m.toLowerCase());
    const categoryAlerts: string[] = [];

    // Check for NSAID duplicates
    const nsaidKeywords = ['ibuprofen', 'naproxen', 'diclofenac', 'celecoxib', 'meloxicam', 'indomethacin', 'ketorolac'];
    const foundNSAIDs = medLower.filter(m => nsaidKeywords.some(n => m.includes(n)));
    if (foundNSAIDs.length > 1) {
      categoryAlerts.push('WARNING: Multiple NSAIDs detected - increased risk of GI bleeding and renal toxicity. Avoid concurrent NSAID use.');
    }

    // Check for duplicate antihypertensives
    const aceArbKeywords = ['lisinopril', 'enalapril', 'losartan', 'valsartan', 'candesartan', 'olmesartan', 'ramipril', 'benazepril'];
    const foundACEARB = medLower.filter(m => aceArbKeywords.some(n => m.includes(n)));
    if (foundACEARB.length > 1) {
      categoryAlerts.push('CAUTION: Multiple ACE inhibitors/ARBs detected - increased risk of hyperkalemia and hypotension. Combination generally not recommended.');
    }

    // Check for opioids + benzodiazepines
    const opioidKeywords = ['oxycodone', 'hydrocodone', 'morphine', 'fentanyl', 'codeine', 'tramadol', 'hydromorphone'];
    const benzoKeywords = ['alprazolam', 'lorazepam', 'diazepam', 'clonazepam', 'temazepam', 'zolpidem'];
    const foundOpioids = medLower.filter(m => opioidKeywords.some(n => m.includes(n)));
    const foundBenzos = medLower.filter(m => benzoKeywords.some(n => m.includes(n)));
    if (foundOpioids.length > 0 && foundBenzos.length > 0) {
      categoryAlerts.push('WARNING: Opioid + Benzodiazepine combination - FDA Black Box Warning for serious risks including profound sedation, respiratory depression, coma, and death. Reserve for patients lacking alternative treatment options.');
    }

    return NextResponse.json({
      success: true,
      interactions,
      categoryAlerts,
      totalChecked: medications.length,
      interactionCount: interactions.length,
    });
  } catch (error) {
    console.error('Drug interaction check error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to check interactions',
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    totalInteractions: drugInteractions.length,
    categories: ['Anticoagulants', 'Antiplatelets', 'Cardiovascular', 'Psychiatric', 'Antibiotics', 'NSAIDs', 'Endocrine'],
    disclaimer: 'This drug interaction checker is for educational purposes only. Always verify with a pharmacist or clinical decision support system.',
  });
}
