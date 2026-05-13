import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image, imageType, patientInfo } = body;

    if (!image) {
      return NextResponse.json(
        { error: 'No image data provided' },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();

    const systemPrompt = `You are NeuroMed AI, an advanced medical image analysis system. You are analyzing a ${imageType || 'medical'} image. 

IMPORTANT DISCLAIMERS:
- This is an AI-assisted analysis for EDUCATIONAL and DEMONSTRATION purposes only.
- This is NOT a substitute for professional medical diagnosis by a qualified radiologist or physician.
- All findings must be confirmed by a licensed healthcare professional.

${patientInfo ? `Patient Context: Age ${patientInfo.age || 'unknown'}, Gender: ${patientInfo.gender || 'unknown'}, Medical History: ${patientInfo.medicalHistory || 'none reported'}` : ''}

Analyze this medical image and provide a comprehensive structured response in the following JSON format:
{
  "imageType": "identified image type",
  "quality": "adequate/suboptimal/unable to assess",
  "findings": [
    {
      "name": "finding name",
      "description": "detailed description of the finding",
      "confidence": 0-100,
      "severity": "low or medium or high",
      "location": "anatomical location",
      "associatedConditions": ["condition1", "condition2"]
    }
  ],
  "overallAssessment": "brief overall assessment",
  "differentialDiagnosis": [
    {
      "condition": "condition name",
      "probability": 0-100,
      "severity": "low or medium or high",
      "urgency": "routine or urgent or emergency",
      "reasoning": "why this is considered"
    }
  ],
  "recommendations": ["recommendation1", "recommendation2"],
  "redFlags": ["any red flag findings"],
  "urgency": "routine or urgent or emergency",
  "disclaimer": "This AI analysis is for educational purposes only and should not replace professional medical evaluation."
}

CRITICAL: Every "severity" field MUST be exactly one of: "low", "medium", or "high". Every "urgency" field MUST be exactly one of: "routine", "urgent", or "emergency". Never leave these fields empty or use other values.

Be thorough, clinically realistic, and always include appropriate disclaimers. If the image is not a medical image or cannot be properly analyzed, state that clearly.`;

    const response = await zai.chat.completions.createVision({
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: systemPrompt,
            },
            {
              type: 'image_url',
              image_url: {
                url: image,
              },
            },
          ],
        },
      ],
      thinking: { type: 'disabled' },
    });

    let analysisText = response.choices[0]?.message?.content || '';

    // Try to parse the JSON from the response
    let analysisResult;
    try {
      // Extract JSON from markdown code blocks if present
      const jsonMatch = analysisText.match(/```(?:json)?\s*([\s\S]*?)```/);
      if (jsonMatch) {
        analysisText = jsonMatch[1];
      }
      analysisResult = JSON.parse(analysisText);
    } catch {
      // If parsing fails, wrap the text response
      analysisResult = {
        imageType: imageType || 'Medical Image',
        quality: 'adequate',
        findings: [
          {
            name: 'AI Analysis Summary',
            description: analysisText,
            confidence: 70,
            severity: 'medium' as const,
            location: 'See description',
            associatedConditions: [],
          },
        ],
        overallAssessment: analysisText.substring(0, 200),
        differentialDiagnosis: [],
        recommendations: [
          'Consult with a qualified radiologist for professional interpretation',
          'This AI analysis is for educational purposes only',
        ],
        redFlags: [],
        urgency: 'routine' as const,
        disclaimer:
          'This AI analysis is for educational purposes only and should not replace professional medical evaluation.',
      };
    }

    return NextResponse.json({
      success: true,
      analysis: analysisResult,
    });
  } catch (error) {
    console.error('Image analysis error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to analyze image',
      },
      { status: 500 }
    );
  }
}
