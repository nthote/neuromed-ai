// NeuroMed AI - Comprehensive Medical Knowledge Base
// This is for DEMONSTRATION/EDUCATIONAL purposes only

export type Severity = 'low' | 'medium' | 'high';
export type Urgency = 'routine' | 'urgent' | 'emergency';

export interface MedicalCondition {
  id: string;
  name: string;
  category: string;
  keySymptoms: string[];
  severity: Severity;
  urgency: Urgency;
  diagnosticApproach: string;
  treatmentRecommendations: string[];
  evidenceReferences: string[];
  riskFactors: string[];
  ageConsiderations: string;
  redFlags: string[];
}

export interface ImageFinding {
  id: string;
  name: string;
  imageType: string;
  description: string;
  severity: Severity;
  associatedConditions: string[];
  diagnosticApproach: string;
  recommendations: string[];
}

export interface DrugInteraction {
  drug1: string;
  drug2: string;
  severity: Severity;
  description: string;
  recommendation: string;
}

// ─── MEDICAL CONDITIONS DATABASE (50+ conditions) ───

export const medicalConditions: MedicalCondition[] = [
  // ── CARDIOVASCULAR ──
  {
    id: 'acs',
    name: 'Acute Coronary Syndrome (ACS)',
    category: 'Cardiovascular',
    keySymptoms: ['chest pain', 'shortness of breath', 'diaphoresis', 'nausea', 'radiating pain to left arm', 'jaw pain', 'epigastric pain'],
    severity: 'high',
    urgency: 'emergency',
    diagnosticApproach: 'ECG, cardiac troponins (high-sensitivity), CBC, BMP, CK-MB, BNP, echocardiography, coronary angiography',
    treatmentRecommendations: [
      'Immediate ASA 325mg chewed',
      'Nitroglycerin SL for pain (if SBP >90)',
      'Morphine for refractory pain',
      'Oxygen if SpO2 <94%',
      'Dual antiplatelet therapy (ASA + P2Y12 inhibitor)',
      'Anticoagulation (heparin/enoxaparin)',
      'Reperfusion: PCI within 90 min or fibrinolysis within 30 min',
      'Beta-blockers within 24h if no contraindications',
      'High-intensity statin'
    ],
    evidenceReferences: ['ACC/AHA Guidelines for NSTE-ACS (2021)', 'ACC/AHA STEMI Guidelines (2021)', 'ESC Guidelines for ACS (2020)'],
    riskFactors: ['age >55 (men) or >65 (women)', 'hypertension', 'diabetes mellitus', 'dyslipidemia', 'smoking', 'family history of CAD', 'obesity', 'sedentary lifestyle'],
    ageConsiderations: 'Elderly: atypical presentation more common (dyspnea, syncope, fatigue). Women: more likely to present with nausea, back pain, jaw pain. Young adults: consider cocaine-induced vasospasm.',
    redFlags: ['ST elevation on ECG', 'hemodynamic instability', 'new left bundle branch block', 'cardiogenic shock', 'ventricular arrhythmias']
  },
  {
    id: 'mi',
    name: 'Myocardial Infarction (MI)',
    category: 'Cardiovascular',
    keySymptoms: ['severe chest pain', 'crushing substernal pain', 'pain radiating to arm or jaw', 'diaphoresis', 'dyspnea', 'anxiety', 'palpitations', 'lightheadedness'],
    severity: 'high',
    urgency: 'emergency',
    diagnosticApproach: 'Serial ECGs, high-sensitivity troponin q3-6h, echocardiography, coronary angiography',
    treatmentRecommendations: [
      'MONA: Morphine, Oxygen, Nitrates, ASA',
      'Immediate reperfusion therapy',
      'Primary PCI preferred within 90 min door-to-balloon',
      'Fibrinolysis if PCI not available within 120 min',
      'Dual antiplatelet therapy',
      'ACE inhibitor/ARB within 24h',
      'Beta-blocker',
      'High-intensity statin'
    ],
    evidenceReferences: ['ACC/AHA STEMI Guidelines (2021)', 'ESC STEMI Guidelines (2020)'],
    riskFactors: ['CAD', 'hypertension', 'hyperlipidemia', 'diabetes', 'smoking', 'obesity', 'family history'],
    ageConsiderations: 'Atypical symptoms more common in elderly and women. Diabetic patients may have silent MI.',
    redFlags: ['ST elevation', 'new LBBB', 'cardiogenic shock', 'papillary muscle rupture', 'VSD', 'free wall rupture']
  },
  {
    id: 'pe',
    name: 'Pulmonary Embolism (PE)',
    category: 'Cardiovascular',
    keySymptoms: ['sudden dyspnea', 'pleuritic chest pain', 'hemoptysis', 'tachycardia', 'leg swelling', 'cough', 'syncope', 'hypoxia'],
    severity: 'high',
    urgency: 'emergency',
    diagnosticApproach: 'Wells score/Geneva score, D-dimer, CT pulmonary angiography (CTPA), V/Q scan, lower extremity doppler ultrasound, echocardiography',
    treatmentRecommendations: [
      'Anticoagulation: heparin drip or LMWH immediately',
      'Thrombolysis for massive PE with hemodynamic instability',
      'Surgical embolectomy if thrombolysis contraindicated',
      'IVC filter if anticoagulation contraindicated',
      'Rivaroxaban/apixaban for long-term anticoagulation',
      'Duration: minimum 3 months, consider indefinite if unprovoked'
    ],
    evidenceReferences: ['ACC PEs Guidelines (2022)', 'ESC PE Guidelines (2019)', 'CHEST Guidelines (2021)'],
    riskFactors: ['immobilization', 'recent surgery', 'malignancy', 'pregnancy', 'OCP use', 'prior VTE', 'thrombophilia', 'obesity'],
    ageConsiderations: 'Risk increases with age. Consider malignancy workup in elderly with unprovoked PE.',
    redFlags: ['Hemodynamic instability', 'right heart strain on echo', 'elevated troponin/BNP', 'saddle embolus', 'cardiac arrest']
  },
  {
    id: 'heart_failure',
    name: 'Heart Failure',
    category: 'Cardiovascular',
    keySymptoms: ['dyspnea on exertion', 'orthopnea', 'paroxysmal nocturnal dyspnea', 'peripheral edema', 'fatigue', 'weight gain', 'jugular venous distension', 'pulmonary crackles'],
    severity: 'high',
    urgency: 'urgent',
    diagnosticApproach: 'BNP/NT-proBNP, echocardiography (LVEF), chest X-ray, ECG, cardiac catheterization, cardiac MRI',
    treatmentRecommendations: [
      'ACE inhibitor/ARB/ARNI (sacubitril/valsartan)',
      'Beta-blocker (carvedilol, metoprolol succinate, bisoprolol)',
      'MRA (spironolactone/eplerenone)',
      'SGLT2 inhibitor (dapagliflozin/empagliflozin)',
      'Diuretics for volume overload (furosemide)',
      'Digoxin for symptom control',
      'ICD for primary prevention if LVEF ≤35%',
      'CRT if QRS >150ms and LVEF ≤35%',
      'Hydralazine/isosorbide dinitrate in African American patients'
    ],
    evidenceReferences: ['ACC/AHA HF Guidelines (2022)', 'ESC HF Guidelines (2021)'],
    riskFactors: ['hypertension', 'CAD', 'diabetes', 'valvular disease', 'cardiomyopathy', 'obesity', 'alcohol use', 'chemotherapy'],
    ageConsiderations: 'HFpEF more common in elderly women. Adjust diuretic doses carefully in elderly. Monitor renal function closely.',
    redFlags: ['Acute pulmonary edema', 'cardiogenic shock', 'new arrhythmia', 'worsening renal function', 'hyponatremia']
  },
  {
    id: 'aortic_dissection',
    name: 'Aortic Dissection',
    category: 'Cardiovascular',
    keySymptoms: ['tearing chest pain', 'back pain', 'blood pressure differential between arms', 'pulse deficit', 'syncope', 'neurologic deficits', 'hoarseness'],
    severity: 'high',
    urgency: 'emergency',
    diagnosticApproach: 'CT angiography (first-line), TEE, MRA, chest X-ray (wide mediastinum), D-dimer',
    treatmentRecommendations: [
      'Type A: Emergency surgical repair',
      'Type B: Medical management initially',
      'IV beta-blocker (esmolol/labetalol) first to reduce HR <60',
      'Then vasodilator (nitroprusside) for SBP <120',
      'Endovascular repair for complicated Type B',
      'Pain management',
      'ICU monitoring'
    ],
    evidenceReferences: ['ACC/AHA Thoracic Aortic Disease Guidelines (2022)', 'IRAD Registry Data'],
    riskFactors: ['hypertension', 'connective tissue disease (Marfan, Ehlers-Danlos)', 'bicuspid aortic valve', 'age 60-70', 'male sex', 'cocaine use', 'pregnancy'],
    ageConsiderations: 'Young patients: consider connective tissue disease. Elderly: iatrogenic dissection from catheterization.',
    redFlags: ['Sudden onset maximum intensity pain', 'BP differential >20mmHg between arms', 'pulse deficit', 'new aortic regurgitation murmur', 'pericardial tamponade']
  },
  {
    id: 'arrhythmia',
    name: 'Cardiac Arrhythmia',
    category: 'Cardiovascular',
    keySymptoms: ['palpitations', 'dizziness', 'syncope', 'chest discomfort', 'shortness of breath', 'lightheadedness', 'fatigue', 'anxiety'],
    severity: 'medium',
    urgency: 'urgent',
    diagnosticApproach: '12-lead ECG, Holter monitor (24-48h), event monitor, echocardiography, electrophysiology study, electrolytes, thyroid function',
    treatmentRecommendations: [
      'Vagal maneuvers for SVT',
      'Adenosine 6mg/12mg IV for SVT',
      'Rate control: beta-blockers or diltiazem for AFib',
      'Anticoagulation for AFib (CHA2DS2-VASc score)',
      'Amiodarone for stable wide-complex tachycardia',
      'Cardioversion for hemodynamically unstable',
      'Defibrillation for VF/pulseless VT',
      'Pacemaker for symptomatic bradycardia',
      'Ablation for recurrent SVT/AFib'
    ],
    evidenceReferences: ['ACC/AHA/HRS AFib Guidelines (2023)', 'ACLS Guidelines (2020)', 'ESC AFib Guidelines (2020)'],
    riskFactors: ['structural heart disease', 'electrolyte abnormalities', 'thyroid disease', 'alcohol', 'stimulants', 'sleep apnea', 'family history'],
    ageConsiderations: 'AFib prevalence increases with age. Rate control often preferred over rhythm control in elderly.',
    redFlags: ['Hemodynamic instability', 'wide-complex tachycardia', 'VF/VT', 'severe bradycardia', 'syncope', 'heart block']
  },
  // ── RESPIRATORY ──
  {
    id: 'pneumonia',
    name: 'Pneumonia',
    category: 'Respiratory',
    keySymptoms: ['cough', 'fever', 'dyspnea', 'pleuritic chest pain', 'sputum production', 'fatigue', 'tachypnea', 'crackles on auscultation'],
    severity: 'medium',
    urgency: 'urgent',
    diagnosticApproach: 'Chest X-ray (PA and lateral), CBC with differential, blood cultures, sputum Gram stain and culture, procalcitonin, ABG if severe, CT chest if complicated',
    treatmentRecommendations: [
      'CAP outpatient: amoxicillin OR doxycycline OR macrolide',
      'CAP inpatient non-ICU: beta-lactam + macrolide OR respiratory fluoroquinolone',
      'CAP inpatient ICU: beta-lactam + macrolide (or fluoroquinolone)',
      'HAP/VAP: anti-pseudomonal beta-lactam + aminoglycoside or fluoroquinolone',
      'Duration: 5-7 days for CAP (guided by clinical stability)',
      'MRSA coverage if risk factors (vancomycin/linezolid)',
      'Vaccination: pneumococcal and influenza'
    ],
    evidenceReferences: ['IDSA/ATS CAP Guidelines (2019)', 'ATS HAP/VAP Guidelines (2016)'],
    riskFactors: ['age >65', 'COPD', 'immunosuppression', 'aspiration risk', 'smoking', 'alcoholism', 'chronic kidney disease', 'recent hospitalization'],
    ageConsiderations: 'Elderly: may present with confusion, falls, or functional decline without fever. Children: consider RSV, Mycoplasma. Neonates: consider Group B Strep.',
    redFlags: ['SpO2 <92%', 'RR >30', 'SBP <90', 'confusion', 'BUN >20', 'multilobar involvement', 'empyema', 'sepsis']
  },
  {
    id: 'copd',
    name: 'COPD Exacerbation',
    category: 'Respiratory',
    keySymptoms: ['worsening dyspnea', 'increased sputum', 'change in sputum color', 'wheezing', 'chest tightness', 'cough', 'reduced exercise tolerance', 'peripheral edema'],
    severity: 'medium',
    urgency: 'urgent',
    diagnosticApproach: 'Spirometry (FEV1/FVC <0.7), chest X-ray, ABG, CBC, sputum culture, ECG, BNP',
    treatmentRecommendations: [
      'Short-acting bronchodilators (SABA + SAMA)',
      'Systemic corticosteroids: prednisone 40mg x 5 days',
      'Antibiotics if purulent sputum (amoxicillin-clavulanate, azithromycin)',
      'Non-invasive ventilation for respiratory acidosis',
      'Supplemental oxygen (target SpO2 88-92%)',
      'Inhaled corticosteroid/LABA/LAMA for maintenance',
      'Pulmonary rehabilitation',
      'Smoking cessation'
    ],
    evidenceReferences: ['GOLD Guidelines (2023)', 'ATS/ERS COPD Guidelines'],
    riskFactors: ['cigarette smoking (primary)', 'occupational exposure', 'alpha-1 antitrypsin deficiency', 'indoor air pollution', 'childhood respiratory infections'],
    ageConsiderations: 'Most patients are >40 years. Alpha-1 antitrypsin deficiency should be considered in younger patients.',
    redFlags: ['Respiratory failure', 'cor pulmonale', 'pneumothorax', 'severe acidosis (pH <7.25)', 'altered mental status']
  },
  {
    id: 'asthma',
    name: 'Asthma Exacerbation',
    category: 'Respiratory',
    keySymptoms: ['wheezing', 'shortness of breath', 'chest tightness', 'cough', 'tachypnea', 'accessory muscle use', 'inability to speak in full sentences'],
    severity: 'medium',
    urgency: 'urgent',
    diagnosticApproach: 'Peak flow measurement, spirometry, pulse oximetry, ABG if severe, chest X-ray to rule out complications, serum IgE if allergic',
    treatmentRecommendations: [
      'Inhaled SABA (albuterol) via MDI or nebulizer',
      'Systemic corticosteroids: prednisone 40-60mg x 5-7 days',
      'Ipratropium for severe exacerbations',
      'Magnesium sulfate IV for life-threatening exacerbations',
      'Oxygen to maintain SpO2 >94%',
      'Biologics for severe asthma (omalizumab, mepolizumab, benralizumab)',
      'Inhaled corticosteroid/LABA for maintenance'
    ],
    evidenceReferences: ['GINA Guidelines (2023)', 'NAEPP EPR-3 Guidelines'],
    riskFactors: ['atopy', 'family history', 'respiratory infections', 'allergens', 'exercise', 'cold air', 'NSAID sensitivity', 'GERD'],
    ageConsiderations: 'Children: stepwise approach, consider viral-induced wheezing. Adults: rule out COPD overlap. Elderly: consider cardiac asthma.',
    redFlags: ['Silent chest', 'altered consciousness', 'SpO2 <90%', 'PEF <25% predicted', 'hypercapnia', 'pneumothorax']
  },
  {
    id: 'pulmonary_fibrosis',
    name: 'Pulmonary Fibrosis / IPF',
    category: 'Respiratory',
    keySymptoms: ['progressive dyspnea', 'chronic dry cough', 'bibasilar crackles', 'clubbing', 'fatigue', 'weight loss', 'exercise intolerance'],
    severity: 'high',
    urgency: 'routine',
    diagnosticApproach: 'HRCT chest (UIP pattern), pulmonary function tests (restrictive pattern), 6-minute walk test, BAL, surgical lung biopsy if atypical',
    treatmentRecommendations: [
      'Nintedanib (tyrosine kinase inhibitor)',
      'Pirfenidone (antifibrotic)',
      'Supplemental oxygen for resting hypoxemia',
      'Pulmonary rehabilitation',
      'Gastric reflux treatment',
      'Lung transplantation evaluation',
      'Avoid immunosuppression in IPF',
      'Palliative care for advanced disease'
    ],
    evidenceReferences: ['ATS/ERS/JRS/ALAT IPF Guidelines (2022)', 'Fleischner Society White Paper'],
    riskFactors: ['cigarette smoking', 'occupational dust/metal exposure', 'GERD', 'family history', 'male sex', 'age >60'],
    ageConsiderations: 'Typically presents in adults >60. Transplant consideration for eligible candidates.',
    redFlags: ['Rapid progression', 'acute exacerbation', 'cor pulmonale', 'secondary polycythemia', 'lung cancer']
  },
  {
    id: 'covid19',
    name: 'COVID-19',
    category: 'Respiratory',
    keySymptoms: ['fever', 'cough', 'fatigue', 'loss of taste or smell', 'dyspnea', 'myalgia', 'sore throat', 'headache', 'diarrhea'],
    severity: 'medium',
    urgency: 'urgent',
    diagnosticApproach: 'SARS-CoV-2 PCR or rapid antigen, chest X-ray/CT (ground-glass opacities), CBC, CMP, CRP, D-dimer, ferritin, LDH, IL-6',
    treatmentRecommendations: [
      'Outpatient mild: symptomatic management, Paxlovid (nirmatrelvir/ritonavir) if high-risk within 5 days',
      'Outpatient: remdesivir 3-day course alternative',
      'Hospitalized requiring O2: remdesivir + dexamethasone',
      'Hospitalized high-flow O2/NIV: remdesivir + dexamethasone + baricitinib or tocilizumab',
      'Anticoagulation for VTE prophylaxis',
      'Prone positioning for ARDS',
      'Monoclonal antibodies (if susceptible variant available)',
      'Vaccination for prevention'
    ],
    evidenceReferences: ['NIH COVID-19 Treatment Guidelines (2023)', 'IDSA COVID-19 Guidelines', 'WHO COVID-19 Guidelines'],
    riskFactors: ['age >65', 'obesity', 'diabetes', 'immunosuppression', 'chronic kidney disease', 'COPD', 'cardiovascular disease', 'pregnancy'],
    ageConsiderations: 'Children: rare MIS-C complication. Elderly: higher mortality, atypical presentation. Immunocompromised: prolonged viral shedding.',
    redFlags: ['SpO2 <94%', 'RR >30', 'ARDS', 'cytokine storm', 'thromboembolic events', 'cardiac injury (elevated troponin)', 'multisystem involvement']
  },
  {
    id: 'tuberculosis',
    name: 'Tuberculosis (TB)',
    category: 'Respiratory',
    keySymptoms: ['chronic cough', 'hemoptysis', 'night sweats', 'fever', 'weight loss', 'fatigue', 'anorexia', 'pleuritic chest pain'],
    severity: 'medium',
    urgency: 'urgent',
    diagnosticApproach: 'Sputum AFB smear and culture, NAAT (GeneXpert MTB/RIF), chest X-ray (apical cavitations), interferon-gamma release assay (IGRA), tuberculin skin test',
    treatmentRecommendations: [
      'Drug-susceptible: RIPE (Rifampin, Isoniazid, Pyrazinamide, Ethambutol) x 2 months',
      'Then Rifampin + Isoniazid x 4 months',
      'Vitamin B6 (pyridoxine) with isoniazid',
      'Directly observed therapy (DOT)',
      'MDR-TB: individualized regimen based on susceptibility',
      'Infection control: airborne precautions',
      'Contact investigation'
    ],
    evidenceReferences: ['WHO TB Guidelines (2023)', 'ATS/CDC/IDSA TB Guidelines (2017)'],
    riskFactors: ['immunosuppression (HIV)', 'diabetes', 'end-stage renal disease', 'silicosis', 'substance abuse', 'homelessness', 'incarceration', 'recent immigration from endemic area'],
    ageConsiderations: 'Children: paucibacillary disease, harder to diagnose, consider gastric aspirate. Elderly: reactivation disease more common.',
    redFlags: ['Massive hemoptysis', 'TB meningitis', 'miliary TB', 'drug resistance', 'HIV co-infection with low CD4']
  },
  // ── NEUROLOGICAL ──
  {
    id: 'stroke',
    name: 'Ischemic Stroke',
    category: 'Neurological',
    keySymptoms: ['sudden weakness', 'facial droop', 'speech difficulty', 'visual changes', 'headache', 'dizziness', 'loss of coordination', 'numbness on one side'],
    severity: 'high',
    urgency: 'emergency',
    diagnosticApproach: 'Non-contrast CT head (rule out hemorrhage), CT angiography, CT perfusion, MRI with diffusion weighting, echocardiography, carotid ultrasound, telemetry',
    treatmentRecommendations: [
      'IV tPA (alteplase) within 4.5 hours of symptom onset if eligible',
      'Tenecteplase alternative (0.25 mg/kg)',
      'Mechanical thrombectomy for large vessel occlusion within 24 hours',
      'Aspirin 160-325mg within 24-48h (after ruling out hemorrhage)',
      'DVT prophylaxis',
      'Blood pressure management (permissive hypertension unless >220/120)',
      'Stroke unit care',
      'Rehabilitation: PT, OT, speech therapy'
    ],
    evidenceReferences: ['AHA/ASA Acute Ischemic Stroke Guidelines (2019)', 'AHA/ASA Early Management Guidelines (2022)'],
    riskFactors: ['hypertension', 'atrial fibrillation', 'diabetes', 'dyslipidemia', 'smoking', 'carotid stenosis', 'prior stroke/TIA', 'sickle cell disease'],
    ageConsiderations: 'Elderly: higher risk, higher mortality. Children: consider moyamoya, dissection, congenital heart disease. Young adults: consider PFO, hypercoagulable states.',
    redFlags: ['BE-FAST symptoms', 'hemorrhagic conversion', 'malignant cerebral edema', 'herniation', 'seizures']
  },
  {
    id: 'tia',
    name: 'Transient Ischemic Attack (TIA)',
    category: 'Neurological',
    keySymptoms: ['transient weakness', 'transient speech difficulty', 'transient visual loss', 'transient numbness', 'dizziness', 'symptoms resolving within 24 hours'],
    severity: 'medium',
    urgency: 'urgent',
    diagnosticApproach: 'ABCD2 score, brain MRI with DWI, carotid imaging, echocardiography, telemetry for AFib detection, labs (CBC, BMP, HbA1c, lipids)',
    treatmentRecommendations: [
      'Antiplatelet therapy: ASA + clopidogrel (DAPT) for 21 days then single agent',
      'Carotid endarterectomy for >70% symptomatic stenosis within 2 weeks',
      'Anticoagulation if AFib detected',
      'Risk factor modification: BP, glucose, lipids, smoking cessation',
      'Statins: high-intensity (atorvastatin 80mg)',
      'TIA clinic or urgent evaluation within 24h'
    ],
    evidenceReferences: ['AHA/ASA TIA Guidelines (2021)', 'CHANCE Trial', 'POINT Trial'],
    riskFactors: ['hypertension', 'diabetes', 'AFib', 'carotid disease', 'smoking', 'prior TIA/stroke'],
    ageConsiderations: 'TIA is a major risk factor for subsequent stroke, especially within first 48 hours. Same management regardless of age.',
    redFlags: ['Progressive symptoms', 'new infarct on imaging', 'high ABCD2 score ≥4', 'large vessel stenosis', 'AFib']
  },
  {
    id: 'migraine',
    name: 'Migraine',
    category: 'Neurological',
    keySymptoms: ['severe headache', 'photophobia', 'phonophobia', 'nausea', 'vomiting', 'aura', 'throbbing pain', 'unilateral pain'],
    severity: 'medium',
    urgency: 'routine',
    diagnosticApproach: 'Clinical diagnosis per ICHD-3 criteria, brain MRI if atypical features, consider MRA/MRV if thunderclap',
    treatmentRecommendations: [
      'Acute: triptans (sumatriptan, rizatriptan) - first line',
      'Acute: NSAIDs (ibuprofen, naproxen) for mild-moderate',
      'Acute: CGRP antagonists (ubrogepant, rimegepant)',
      'Prophylaxis: topiramate, propranolol, amitriptyline, valproate',
      'CGRP monoclonal antibodies (erenumab, fremanezumab, galcanezumab)',
      'Botox for chronic migraine (≥15 days/month)',
      'Anti-emetics for nausea (metoclopramide, prochlorperazine)',
      'Lifestyle modifications: trigger avoidance, sleep hygiene, hydration'
    ],
    evidenceReferences: ['AHS Migraine Guidelines (2021)', 'American Academy of Neurology Practice Guidelines'],
    riskFactors: ['female sex', 'family history', 'hormonal changes', 'stress', 'certain foods', 'sleep changes', 'weather changes'],
    ageConsiderations: 'Peak onset in adolescence/young adulthood. Post-menopausal improvement common. Children: shorter attacks, bilateral pain more common.',
    redFlags: ['Thunderclap headache', 'new onset after age 50', 'focal neurologic deficits', 'fever with neck stiffness', 'worst headache of life', 'papilledema']
  },
  {
    id: 'seizure',
    name: 'Seizure / Epilepsy',
    category: 'Neurological',
    keySymptoms: ['convulsions', 'loss of consciousness', 'staring spells', 'automatisms', 'tongue biting', 'urinary incontinence', 'postictal confusion', 'aura'],
    severity: 'high',
    urgency: 'emergency',
    diagnosticApproach: 'EEG, brain MRI, labs (glucose, electrolytes, tox screen, CBC), lumbar puncture if infection suspected, video-EEG monitoring',
    treatmentRecommendations: [
      'Status epilepticus: lorazepam 0.1mg/kg IV → fosphenytoin or valproate',
      'First-line for focal: levetiracetam or lamotrigine',
      'First-line for generalized: valproate (avoid in women of childbearing age)',
      'Alternative: levetiracetam, topiramate, zonisamide',
      'Drug-resistant epilepsy: consider surgery, VNS, RNS, ketogenic diet',
      'Safety precautions: driving restrictions, swimming precautions',
      'Sudden unexpected death in epilepsy (SUDEP) counseling'
    ],
    evidenceReferences: ['AES Guidelines for Seizure Management', 'NICE Epilepsy Guidelines (2022)', 'ILAE Classification (2017)'],
    riskFactors: ['brain injury', 'stroke', 'brain tumor', 'genetic conditions', 'alcohol withdrawal', 'CNS infection', 'metabolic derangements'],
    ageConsiderations: 'Neonates: consider hypoxic-ischemic encephalopathy, metabolic. Elderly: stroke and tumor most common causes. Women: catamenial epilepsy.',
    redFlags: ['Status epilepticus (>5 min)', 'non-convulsive status', 'SUDEP risk factors', 'first seizure at >25 years (higher tumor risk)', 'focal seizure (structural cause)']
  },
  {
    id: 'meningitis',
    name: 'Meningitis',
    category: 'Neurological',
    keySymptoms: ['fever', 'headache', 'neck stiffness', 'photophobia', 'altered mental status', 'nausea', 'vomiting', 'petechial rash'],
    severity: 'high',
    urgency: 'emergency',
    diagnosticApproach: 'Lumbar puncture (CSF analysis: cell count, protein, glucose, Gram stain, culture), blood cultures, CT head before LP if indicated, PCR for viral etiologies',
    treatmentRecommendations: [
      'Bacterial: empiric antibiotics immediately (don\'t delay for LP)',
      'Community-onset: vancomycin + ceftriaxone (+ ampicillin if >50 or immunocompromised)',
      'Dexamethasone 0.15mg/kg before or with first antibiotic dose (suspected S. pneumoniae)',
      'Viral (HSV): acyclovir IV until PCR negative',
      'Enteroviral: supportive care',
      'TB: RIPE therapy',
      'Fungal: amphotericin B + flucytosine',
      'ICP management if elevated'
    ],
    evidenceReferences: ['IDSA Bacterial Meningitis Guidelines (2004, update pending)', 'ESCMID Meningitis Guidelines (2022)'],
    riskFactors: ['immunosuppression', 'asplenia', 'alcoholism', 'neurosurgical procedures', 'cochlear implants', 'CSF leaks', 'crowded living conditions'],
    ageConsiderations: 'Neonates: Group B Strep, E. coli, Listeria. Children: N. meningitidis, S. pneumoniae. Elderly: S. pneumoniae, Listeria.',
    redFlags: ['Septic shock', 'DIC', 'seizures', 'cerebral herniation', 'Waterhouse-Friderichsen syndrome', 'obtunded patient', 'petechial rash']
  },
  {
    id: 'ms',
    name: 'Multiple Sclerosis (MS)',
    category: 'Neurological',
    keySymptoms: ['visual changes', 'optic neuritis', 'limb weakness', 'sensory changes', 'fatigue', 'balance problems', 'bladder dysfunction', 'Lhermitte sign'],
    severity: 'medium',
    urgency: 'routine',
    diagnosticApproach: 'Brain and spinal cord MRI (McDonald criteria), lumbar puncture (oligoclonal bands), visual evoked potentials, blood work to rule out mimics',
    treatmentRecommendations: [
      'Acute relapse: IV methylprednisolone 1g x 3-5 days',
      'Disease-modifying therapies: high-efficacy first approach',
      'Natalizumab, ocrelizumab, alemtuzumab, ofatumumab',
      'Symptomatic: baclofen for spasticity, oxybutynin for bladder',
      'Amantadine or modafinil for fatigue',
      'Dalfampridine for gait impairment',
      'Physical therapy, occupational therapy',
      'Vitamin D supplementation'
    ],
    evidenceReferences: ['McDonald Criteria (2017 revision)', 'AAN MS Disease-Modifying Therapy Guidelines (2018)'],
    riskFactors: ['female sex', 'Northern European descent', 'vitamin D deficiency', 'Epstein-Barr virus', 'smoking', 'family history', 'obesity in adolescence'],
    ageConsiderations: 'Typically diagnosed age 20-40. Pediatric MS has different treatment considerations. Late-onset MS (>50) has more progressive course.',
    redFlags: ['Tumefactive MS lesions', 'neuromyelitis optica spectrum (consider separate diagnosis)', 'progressive multifocal leukoencephalopathy (PML risk with natalizumab)']
  },
  // ── GASTROINTESTINAL ──
  {
    id: 'appendicitis',
    name: 'Acute Appendicitis',
    category: 'Gastrointestinal',
    keySymptoms: ['right lower quadrant pain', 'periumbilical pain migrating to RLQ', 'nausea', 'vomiting', 'anorexia', 'fever', 'rebound tenderness', 'McBurney point tenderness'],
    severity: 'high',
    urgency: 'emergency',
    diagnosticApproach: 'Clinical diagnosis (Alvarado score), CBC (leukocytosis), CRP, abdominal CT scan (most accurate), ultrasound (preferred in children/pregnant women)',
    treatmentRecommendations: [
      'Appendectomy (laparoscopic preferred)',
      'IV antibiotics: ceftriaxone + metronidazole or piperacillin-tazobactam',
      'Uncomplicated: antibiotic-first approach may be considered',
      'Complicated (perforated): IV antibiotics + source control',
      'Appendiceal abscess: percutaneous drainage + antibiotics, interval appendectomy',
      'NPO, IV fluids, pain management'
    ],
    evidenceReferences: ['EAST Guidelines for Appendicitis (2022)', 'WSES Jerusalem Guidelines (2020)', 'ACR Appropriateness Criteria'],
    riskFactors: ['age 10-30', 'male sex', 'family history', 'low-fiber diet', 'lymphoid hyperplasia'],
    ageConsiderations: 'Children: atypical presentation, higher perforation rate. Elderly: delayed presentation, higher complication rates. Pregnancy: upward displacement of appendix.',
    redFlags: ['Perforation', 'peritonitis', 'appendiceal abscess', 'sepsis', 'pylephlebitis']
  },
  {
    id: 'diverticulitis',
    name: 'Acute Diverticulitis',
    category: 'Gastrointestinal',
    keySymptoms: ['left lower quadrant pain', 'fever', 'nausea', 'vomiting', 'change in bowel habits', 'urinary symptoms', 'abdominal tenderness'],
    severity: 'medium',
    urgency: 'urgent',
    diagnosticApproach: 'CT abdomen/pelvis with contrast (gold standard), CBC, CRP, urinalysis, pregnancy test in women of childbearing age',
    treatmentRecommendations: [
      'Uncomplicated (Hinchey I-II): IV or oral antibiotics (7-10 days)',
      'Antibiotics: amoxicillin-clavulanate or ciprofloxacin + metronidazole',
      'Bowel rest, clear liquids, analgesics',
      'Complicated: IV antibiotics + percutaneous drainage or surgery',
      'Elective colectomy after 2+ complicated episodes',
      'High-fiber diet for prevention after resolution',
      'Avoid NSAIDs during acute episode'
    ],
    evidenceReferences: ['ACG Diverticulitis Guidelines (2021)', 'WSES Guidelines (2020)', 'ASCRS Clinical Practice Guidelines'],
    riskFactors: ['age >40', 'low-fiber diet', 'obesity', 'smoking', 'NSAID use', 'sedentary lifestyle', 'genetic factors'],
    ageConsiderations: 'Rare under age 40. Right-sided diverticulitis more common in Asian populations. Young patients may have more aggressive disease.',
    redFlags: ['Perforation with peritonitis', 'abscess', 'fistula', 'bowel obstruction', 'sepsis', 'hemodynamic instability']
  },
  {
    id: 'pancreatitis',
    name: 'Acute Pancreatitis',
    category: 'Gastrointestinal',
    keySymptoms: ['severe epigastric pain', 'pain radiating to back', 'nausea', 'vomiting', 'fever', 'tachycardia', 'abdominal tenderness', 'Cullen/Grey Turner signs'],
    severity: 'high',
    urgency: 'urgent',
    diagnosticApproach: 'Lipase (3x upper limit of normal), amylase, CT abdomen, ultrasound (gallstones), CBC, BMP, LFTs, triglycerides, calcium, CRP',
    treatmentRecommendations: [
      'Aggressive IV fluid resuscitation (LR preferred, 250-500mL/hr x 12-24h)',
      'Pain control: IV acetaminophen, NSAIDs, opioids if needed',
      'Early oral feeding within 24h if tolerated (mild pancreatitis)',
      'Nasogastric tube only if persistent vomiting/ileus',
      'ERCP within 24h for gallstone pancreatitis with cholangitis',
      'Cholecystectomy during same admission or within 30 days',
      'Prophylactic antibiotics NOT recommended',
      'ICU care for severe pancreatitis'
    ],
    evidenceReferences: ['AGA Acute Pancreatitis Guidelines (2018)', 'IAP/APA Evidence-Based Guidelines (2013)', 'ACG Guidelines (2022)'],
    riskFactors: ['gallstones (most common)', 'alcohol', 'hypertriglyceridemia', 'ERCP', 'medications', 'hypercalcemia', 'autoimmune', 'pancreas divisum'],
    ageConsiderations: 'Gallstone pancreatitis more common in older women. Alcohol-induced more common in younger men.',
    redFlags: ['Persistent SIRS', 'organ failure', 'infected necrosis', 'hypotension', 'ARDS', 'DIC', 'Cullen/Grey Turner signs']
  },
  {
    id: 'cholecystitis',
    name: 'Acute Cholecystitis',
    category: 'Gastrointestinal',
    keySymptoms: ['right upper quadrant pain', 'Murphy sign', 'fever', 'nausea', 'vomiting', 'anorexia', 'referred pain to right shoulder'],
    severity: 'medium',
    urgency: 'urgent',
    diagnosticApproach: 'RUQ ultrasound (first-line), HIDA scan if ultrasound indeterminate, CBC, LFTs, lipase, CRP, CT if complications suspected',
    treatmentRecommendations: [
      'IV antibiotics: ceftriaxone + metronidazole or piperacillin-tazobactam',
      'Cholecystectomy within 72 hours (laparoscopic preferred)',
      'Percutaneous cholecystostomy tube if surgical candidate too high-risk',
      'NPO, IV fluids, analgesics',
      'ERCP if choledocholithiasis',
      'Ursodeoxycholic acid for dissolution (poor surgical candidates)'
    ],
    evidenceReferences: ['Tokyo Guidelines (TG18)', 'Society of American Gastrointestinal and Endoscopic Surgeons (SAGES) Guidelines'],
    riskFactors: ['female sex', 'age >40', 'obesity', 'rapid weight loss', 'pregnancy', 'total parenteral nutrition', 'diabetes'],
    ageConsiderations: 'Elderly/diabetic: may have acalculous cholecystitis, more likely to present with gangrene/perforation. Pregnancy: manage conservatively if possible, surgery in 2nd trimester if needed.',
    redFlags: ['Gangrenous cholecystitis', 'perforation', 'emphysematous cholecystitis', 'empyema', 'sepsis', 'gallstone ileus']
  },
  {
    id: 'gerd',
    name: 'Gastroesophageal Reflux Disease (GERD)',
    category: 'Gastrointestinal',
    keySymptoms: ['heartburn', 'regurgitation', 'dysphagia', 'chest pain', 'chronic cough', 'hoarseness', 'sore throat', 'dental erosion'],
    severity: 'low',
    urgency: 'routine',
    diagnosticApproach: 'Clinical diagnosis, PPI trial, upper endoscopy (if alarm symptoms), 24-hour pH monitoring, esophageal manometry',
    treatmentRecommendations: [
      'Lifestyle: weight loss, elevate head of bed, avoid late meals, avoid trigger foods',
      'PPI therapy (omeprazole 20mg, pantoprazole 40mg daily)',
      'H2 receptor antagonists for breakthrough symptoms',
      'Antacids for symptom relief',
      'Prokinetics (metoclopramide) as adjunct',
      'Surgery: Nissen fundoplication for refractory cases',
      'Endoscopic: Stretta, TIF procedures',
      'Surveillance endoscopy for Barrett esophagus'
    ],
    evidenceReferences: ['ACG GERD Guidelines (2022)', 'AGA GERD Guidelines'],
    riskFactors: ['obesity', 'hiatal hernia', 'pregnancy', 'smoking', 'alcohol', 'certain medications', 'delayed gastric emptying'],
    ageConsiderations: 'All ages affected. Elderly: lower symptom severity but higher complication rates (Barrett, stricture). Children: behavioral modifications first.',
    redFlags: ['Dysphagia', 'weight loss', 'anemia', 'GI bleeding', 'recurrent vomiting', 'Barrett esophagus', 'adenocarcinoma risk']
  },
  {
    id: 'pud',
    name: 'Peptic Ulcer Disease (PUD)',
    category: 'Gastrointestinal',
    keySymptoms: ['epigastric pain', 'burning sensation', 'pain worse with empty stomach (duodenal)', 'pain worse after meals (gastric)', 'nausea', 'vomiting', 'GI bleeding', 'melena'],
    severity: 'medium',
    urgency: 'urgent',
    diagnosticApproach: 'Upper endoscopy (gold standard), H. pylori testing (urea breath test, stool antigen, biopsy), CBC, LFTs, lipase',
    treatmentRecommendations: [
      'H. pylori positive: triple therapy (PPI + clarithromycin + amoxicillin) x 14 days',
      'Alternative: quadruple therapy (PPI + bismuth + metronidazole + tetracycline)',
      'PPI therapy x 4-8 weeks',
      'Discontinue NSAIDs',
      'H. pylori eradication test of cure 4 weeks after treatment',
      'Bleeding ulcer: endoscopic hemostasis, IV PPI bolus then infusion',
      'Surgery for perforation or uncontrolled bleeding'
    ],
    evidenceReferences: ['ACG H. pylori Guidelines (2023)', 'ACG PUD Guidelines (2022)'],
    riskFactors: ['H. pylori infection', 'NSAID use', 'smoking', 'alcohol', 'steroids', 'stress (ICU)', 'Zollinger-Ellison syndrome'],
    ageConsiderations: 'Elderly: NSAID-induced ulcers more common, higher bleeding risk. Children: H. pylori more common in developing countries.',
    redFlags: ['Hematemesis', 'melena', 'hemodynamic instability', 'perforation (rigid abdomen)', 'gastric outlet obstruction']
  },
  // ── MUSCULOSKELETAL ──
  {
    id: 'fracture',
    name: 'Fracture',
    category: 'Musculoskeletal',
    keySymptoms: ['pain', 'swelling', 'deformity', 'bruising', 'inability to bear weight', 'crepitus', 'limited range of motion', 'point tenderness'],
    severity: 'medium',
    urgency: 'urgent',
    diagnosticApproach: 'X-rays (AP and lateral), CT for complex fractures, MRI for stress fractures and occult fractures, bone scan',
    treatmentRecommendations: [
      'RICE: Rest, Ice, Compression, Elevation',
      'Immobilization: cast, splint, or brace',
      'Reduction: closed or open (ORIF)',
      'Pain management: acetaminophen, NSAIDs, opioids if severe',
      'Weight-bearing as tolerated per fracture type',
      'Physical therapy for rehabilitation',
      'DVT prophylaxis for lower extremity immobilization',
      'Calcium and Vitamin D supplementation',
      'Consider bisphosphonates for osteoporotic fractures'
    ],
    evidenceReferences: ['AAOS Clinical Practice Guidelines', 'OTA Fracture Management Guidelines'],
    riskFactors: ['osteoporosis', 'trauma', 'age >65', 'female sex', 'chronic steroid use', 'smoking', 'poor nutrition', 'repetitive stress'],
    ageConsiderations: 'Children: Salter-Harris classification for growth plate fractures. Elderly: osteoporotic fractures (hip, vertebral compression, distal radius).',
    redFlags: ['Open fracture', 'neurovascular compromise', 'compartment syndrome', 'fat embolism', 'nonunion', 'osteomyelitis']
  },
  {
    id: 'back_pain',
    name: 'Low Back Pain',
    category: 'Musculoskeletal',
    keySymptoms: ['low back pain', 'muscle spasm', 'pain with movement', 'radiating leg pain', 'stiffness', 'limited flexion', 'point tenderness', 'improved with rest'],
    severity: 'low',
    urgency: 'routine',
    diagnosticApproach: 'Clinical assessment, X-rays (if red flags), MRI (if neurologic deficits or red flags), CT if surgical planning, DEXA for osteoporosis screening',
    treatmentRecommendations: [
      'Acute: NSAIDs (first-line), acetaminophen, stay active',
      'Muscle relaxants for short-term use (cyclobenzaprine)',
      'Physical therapy if not improving in 2-4 weeks',
      'Heat/cold therapy',
      'Epidural steroid injections for radicular pain',
      'Avoid bed rest >2 days',
      'Opioids NOT recommended for chronic low back pain',
      'Surgery: consider for cauda equina, severe neuro deficit, or refractory pain',
      'Cognitive behavioral therapy for chronic pain'
    ],
    evidenceReferences: ['ACP Low Back Pain Guidelines (2021)', 'NICE Guidelines (NG59)'],
    riskFactors: ['obesity', 'sedentary lifestyle', 'heavy lifting', 'smoking', 'depression', 'occupation', 'age', 'deconditioning'],
    ageConsiderations: 'Young adults: consider spondylolysis, disc herniation. Middle-aged: disc degeneration, disc herniation. Elderly: spinal stenosis, compression fractures.',
    redFlags: ['Cauda equina syndrome', 'saddle anesthesia', 'urinary retention', 'progressive neurologic deficit', 'fever', 'unexplained weight loss', 'history of cancer', 'IV drug use']
  },
  // ── INFECTIOUS ──
  {
    id: 'sepsis',
    name: 'Sepsis / Septic Shock',
    category: 'Infectious',
    keySymptoms: ['fever', 'hypotension', 'tachycardia', 'altered mental status', 'oliguria', 'tachypnea', 'leukocytosis or leukopenia', 'skin mottling'],
    severity: 'high',
    urgency: 'emergency',
    diagnosticApproach: 'Sepsis-3 criteria (qSOFA ≥2), blood cultures x 2 sets, lactate, CBC with differential, CMP, procalcitonin, urinalysis, chest X-ray, source identification',
    treatmentRecommendations: [
      'Hour-1 Bundle: measure lactate, blood cultures, broad-spectrum antibiotics, 30mL/kg crystalloid for hypotension/lactate ≥4',
      'Vasopressors for persistent hypotension (norepinephrine first-line)',
      'Antibiotics within 1 hour of recognition',
      'Empiric: piperacillin-tazobactam or meropenem + vancomycin if MRSA risk',
      'Source control (drainage, debridement, device removal)',
      'De-escalate antibiotics based on culture results',
      'ICU care with hemodynamic monitoring',
      'Corticosteroids (hydrocortisone 200mg/day) for refractory shock'
    ],
    evidenceReferences: ['Surviving Sepsis Campaign Guidelines (2021)', 'Sepsis-3 Definitions (JAMA 2016)'],
    riskFactors: ['immunosuppression', 'indwelling devices', 'recent surgery', 'chronic illness', 'extremes of age', 'malnutrition', 'alcoholism'],
    ageConsiderations: 'Neonates: consider congenital infections, Group B Strep. Elderly: atypical presentation, lower fever, confusion may be only sign. Immunocompromised: less inflammatory response.',
    redFlags: ['Septic shock', 'DIC', 'ARDS', 'multi-organ failure', 'lactate >4', 'persistent hypotension despite fluids', 'altered mental status']
  },
  {
    id: 'uti',
    name: 'Urinary Tract Infection (UTI)',
    category: 'Infectious',
    keySymptoms: ['dysuria', 'frequency', 'urgency', 'suprapubic pain', 'hematuria', 'foul-smelling urine', 'cloudy urine', 'nocturia'],
    severity: 'low',
    urgency: 'routine',
    diagnosticApproach: 'Urinalysis with microscopy, urine culture and susceptibility, pregnancy test in women, CBC if systemic symptoms',
    treatmentRecommendations: [
      'Uncomplicated cystitis: nitrofurantoin 100mg BID x 5 days (first-line)',
      'Alternative: TMP-SMX DS BID x 3 days or fosfomycin 3g single dose',
      'Complicated UTI: fluoroquinolone (ciprofloxacin) x 7 days',
      'Pyelonephritis: fluoroquinolone or ceftriaxone IV then oral step-down x 7-14 days',
      'Pregnant: nitrofurantoin (avoid at term), cephalexin',
      'Phenazopyridine for symptomatic dysuria relief',
      'Increased fluid intake',
      'Post-menopausal: consider topical estrogen'
    ],
    evidenceReferences: ['IDSA UTI Guidelines (2010, update pending)', 'ACOG UTI in Pregnancy Guidelines'],
    riskFactors: ['female sex', 'sexual activity', 'diaphragm/spermicide use', 'menopause', 'urinary catheter', 'diabetes', 'obstruction', 'pregnancy'],
    ageConsiderations: 'Children: evaluate for vesicoureteral reflux. Elderly: asymptomatic bacteriuria common, treat only if symptomatic. Pregnancy: always treat, higher risk for pyelonephritis.',
    redFlags: ['Pyelonephritis', 'urosepsis', 'emphysematous pyelonephritis (diabetics)', 'perinephric abscess', 'obstruction with infection']
  },
  {
    id: 'cellulitis',
    name: 'Cellulitis',
    category: 'Infectious',
    keySymptoms: ['erythema', 'swelling', 'warmth', 'pain', 'tenderness', 'fever', 'induration', 'lymphangitis'],
    severity: 'medium',
    urgency: 'urgent',
    diagnosticApproach: 'Clinical diagnosis, CBC, CRP, blood cultures if systemic symptoms, aspiration for culture if abscess suspected, ultrasound to rule out DVT',
    treatmentRecommendations: [
      'Non-purulent: cephalexin 500mg QID or dicloxacillin x 5-10 days',
      'Penicillin-allergic: clindamycin or doxycycline',
      'Purulent with MRSA risk: TMP-SMX or doxycycline',
      'Severe/hospitalized: vancomycin or linezolid for MRSA, cefazolin for MSSA',
      'Mark margins of erythema to track response',
      'Elevation of affected limb',
      'Consider underlying tinea pedis as portal of entry',
      'Recurrent cellulitis: consider suppressive antibiotics'
    ],
    evidenceReferences: ['IDSA MRSA Guidelines (2011)', 'IDSA Skin and Soft Tissue Infection Guidelines (2014)'],
    riskFactors: ['skin breakdown', 'lymphedema', 'venous insufficiency', 'diabetes', 'immunosuppression', 'obesity', 'IV drug use', 'tinea pedis'],
    ageConsiderations: 'All ages affected. Children: consider periorbital cellulitis (emergency). Elderly: more likely to require IV antibiotics.',
    redFlags: ['Rapidly spreading erythema', 'necrotizing fasciitis', 'sepsis', 'abscess formation', 'compartment syndrome', 'crepitus (gas gangrene)']
  },
  {
    id: 'endocarditis',
    name: 'Infective Endocarditis',
    category: 'Infectious',
    keySymptoms: ['fever', 'new heart murmur', 'embolic phenomena', 'vegetations on echocardiography', 'Roth spots', 'Osler nodes', 'Janeway lesions', 'splinter hemorrhages'],
    severity: 'high',
    urgency: 'urgent',
    diagnosticApproach: 'Blood cultures (3 sets from different sites), echocardiography (TTE then TEE), CBC, ESR, CRP, ECG, chest X-ray, Duke Criteria',
    treatmentRecommendations: [
      'Empiric: vancomycin + gentamicin (native valve)',
      'Empiric: vancomycin + gentamicin + rifampin (prosthetic valve)',
      'Targeted therapy based on organism and susceptibility',
      'S. aureus: nafcillin/oxacillin (MSSA) or vancomycin (MRSA)',
      'Viridans streptococci: ceftriaxone or penicillin x 4-6 weeks',
      'Enterococcus: ampicillin + gentamicin x 4-6 weeks',
      'Surgery: heart failure, uncontrolled infection, large vegetations, embolic events',
      'Anticoagulation NOT recommended (increased hemorrhagic stroke risk)'
    ],
    evidenceReferences: ['AHA Endocarditis Guidelines (2023)', 'ESC Endocarditis Guidelines (2023)', 'Duke Criteria (Modified)'],
    riskFactors: ['prosthetic heart valves', 'congenital heart disease', 'IV drug use', 'indwelling catheters', 'prior endocarditis', 'dental procedures with poor dentition', 'hemodialysis'],
    ageConsiderations: 'Increasing age: more likely prosthetic valve or healthcare-associated. Young IV drug users: right-sided (tricuspid) endocarditis with S. aureus.',
    redFlags: ['Acute heart failure', 'embolic stroke', 'mycotic aneurysm rupture', 'AV block (aortic valve abscess)', 'septic pulmonary emboli', 'septic shock']
  },
  // ── ENDOCRINE ──
  {
    id: 'dka',
    name: 'Diabetic Ketoacidosis (DKA)',
    category: 'Endocrine',
    keySymptoms: ['polyuria', 'polydipsia', 'Kussmaul breathing', 'fruity breath', 'nausea', 'vomiting', 'abdominal pain', 'altered mental status', 'dehydration'],
    severity: 'high',
    urgency: 'emergency',
    diagnosticApproach: 'Blood glucose >250, ABG (pH <7.3, HCO3 <18), serum ketones (beta-hydroxybutyrate), BMP (anion gap), CBC, urinalysis, calculated anion gap, osmolality',
    treatmentRecommendations: [
      'IV fluids: 1-1.5L NS over first hour, then adjust based on corrected sodium',
      'Regular insulin IV bolus 0.1U/kg then infusion 0.1U/kg/hr',
      'Potassium replacement: if K 3.3-5.2, add 20-40mEq/L to IV fluids',
      'Hold insulin if K <3.3, replace K first',
      'Switch to D5W + 0.45% NS when glucose <200',
      'Continue insulin until anion gap closes',
      'Bicarbonate only if pH <6.9',
      'Transition to subcutaneous insulin (overlap 1-2 hours)',
      'Identify and treat precipitating cause'
    ],
    evidenceReferences: ['ADA DKA Guidelines (Diabetes Care 2023)', 'ADA Standards of Medical Care (2024)'],
    riskFactors: ['type 1 diabetes', 'infection', 'non-compliance with insulin', 'new diagnosis', 'precipitating illness', 'substance abuse', 'pregnancy'],
    ageConsiderations: 'Can be initial presentation of T1DM in children/young adults. Elderly: consider HHS instead or overlap. Monitor more carefully for cerebral edema in children.',
    redFlags: ['Cerebral edema', 'hypokalemia', 'ARDS', 'thromboembolism', 'altered mental status', 'pH <7.0', 'underlying sepsis']
  },
  {
    id: 'thyroid_disorder',
    name: 'Thyroid Disorder',
    category: 'Endocrine',
    keySymptoms: ['fatigue', 'weight changes', 'temperature sensitivity', 'palpitations', 'hair loss', 'constipation or diarrhea', 'menstrual irregularities', 'goiter'],
    severity: 'medium',
    urgency: 'routine',
    diagnosticApproach: 'TSH, free T4, free T3, thyroid antibodies (TPO, TSH receptor), thyroid ultrasound, radioactive iodine uptake scan, fine needle aspiration for nodules',
    treatmentRecommendations: [
      'Hypothyroidism: levothyroxine (start 25-50mcg, titrate based on TSH)',
      'Hyperthyroidism/Graves: methimazole (first-line), PTU in pregnancy 1st trimester',
      'Thyroid storm: PTU → Lugol iodine (1hr later) → beta-blocker → steroids',
      'Subclinical hypothyroidism: treat if TSH >10 or symptoms + TSH >4.5',
      'Radioactive iodine ablation for hyperthyroidism',
      'Surgery: large goiter, suspicious nodule, Graves ophthalmopathy',
      'Thyroid nodule: FNA if >1cm (ATA guidelines)'
    ],
    evidenceReferences: ['ATA Hypothyroidism Guidelines (2012)', 'ATA Hyperthyroidism Guidelines (2016)', 'ATA Thyroid Nodule Guidelines (2015)'],
    riskFactors: ['female sex', 'family history', 'autoimmune disease', 'radiation exposure', 'iodine deficiency/excess', 'age >60', 'postpartum'],
    ageConsiderations: 'Neonatal screening for congenital hypothyroidism. Elderly: start levothyroxine at low dose (12.5-25mcg), increase slowly. Atrial fibrillation risk in elderly hyperthyroid.',
    redFlags: ['Thyroid storm', 'myxedema coma', 'compressive symptoms (stridor, dysphagia)', 'thyroid nodule with suspicious features', 'new AFib in hyperthyroid patient']
  },
  // ── PSYCHIATRIC ──
  {
    id: 'anxiety',
    name: 'Generalized Anxiety Disorder',
    category: 'Psychiatric',
    keySymptoms: ['excessive worry', 'restlessness', 'difficulty concentrating', 'muscle tension', 'sleep disturbance', 'irritability', 'fatigue', 'somatic complaints'],
    severity: 'low',
    urgency: 'routine',
    diagnosticApproach: 'GAD-7 screening tool, clinical interview, rule out medical causes (thyroid, cardiac, substance), CBC, TSH, ECG if considering medications',
    treatmentRecommendations: [
      'First-line: CBT (cognitive behavioral therapy)',
      'SSRIs: sertraline, escitalopram, paroxetine',
      'SNRIs: venlafaxine, duloxetine',
      'Buspirone for chronic anxiety (non-addictive)',
      'Benzodiazepines: short-term only (risk of dependence)',
      'Hydroxyzine as needed for acute anxiety',
      'Mindfulness-based stress reduction',
      'Regular exercise, sleep hygiene, limit caffeine/alcohol'
    ],
    evidenceReferences: ['APA Practice Guidelines for GAD (2022)', 'NICE Guidelines for GAD'],
    riskFactors: ['family history', 'female sex', 'chronic stress', 'trauma history', 'substance use', 'medical illness', 'personality factors'],
    ageConsiderations: 'Children: separation anxiety, school refusal. Elderly: avoid benzodiazepines (fall risk, cognitive effects). Start SSRIs at low dose.',
    redFlags: ['Suicidal ideation', 'substance abuse', 'panic attacks', 'functional impairment', 'co-morbid depression']
  },
  {
    id: 'depression',
    name: 'Major Depressive Disorder',
    category: 'Psychiatric',
    keySymptoms: ['depressed mood', 'anhedonia', 'sleep disturbance', 'appetite changes', 'fatigue', 'feelings of worthlessness', 'difficulty concentrating', 'suicidal ideation'],
    severity: 'medium',
    urgency: 'routine',
    diagnosticApproach: 'PHQ-9 screening tool, clinical interview (DSM-5 criteria), rule out medical causes (thyroid, vitamin B12, medications), substance use assessment',
    treatmentRecommendations: [
      'Mild: psychotherapy alone (CBT, IPT)',
      'Moderate-severe: psychotherapy + pharmacotherapy',
      'SSRIs first-line: sertraline, escitalopram, fluoxetine',
      'SNRIs: venlafaxine, duloxetine',
      'Atypical: bupropion, mirtazapine',
      'Treatment-resistant: augmentation with aripiprazole, quetiapine, or lithium',
      'ECT for severe/refractory cases',
      'TMS for treatment-resistant depression',
      'Ketamine/esketamine for treatment-resistant with suicidal ideation',
      'Safety assessment and suicide prevention plan'
    ],
    evidenceReferences: ['APA Practice Guidelines for MDD (2023)', 'NICE Depression Guidelines (2022)'],
    riskFactors: ['family history', 'female sex', 'chronic stress', 'trauma', 'substance use', 'chronic illness', 'social isolation', 'prior episodes'],
    ageConsiderations: 'Children/adolescents: fluoxetine first-line, monitor for activation/suicidality. Elderly: SSRIs at low dose, watch for hyponatremia (SIADH), drug interactions.',
    redFlags: ['Suicidal ideation or plan', 'homicidal ideation', 'psychosis', 'severe functional impairment', 'inability to care for self', 'catatonia']
  },
  {
    id: 'panic_disorder',
    name: 'Panic Disorder',
    category: 'Psychiatric',
    keySymptoms: ['sudden intense fear', 'palpitations', 'sweating', 'trembling', 'shortness of breath', 'chest pain', 'feeling of doom', 'derealization', 'fear of dying'],
    severity: 'medium',
    urgency: 'routine',
    diagnosticApproach: 'Clinical diagnosis (recurrent unexpected panic attacks), rule out cardiac/pulmonary/endocrine causes, ECG, TSH, glucose, 24-hr Holter if indicated',
    treatmentRecommendations: [
      'CBT with exposure therapy (first-line)',
      'SSRIs: sertraline, paroxetine, escitalopram',
      'SNRIs: venlafaxine',
      'Benzodiazepines: short-term bridge therapy (alprazolam, clonazepam)',
      'Psychoeducation about the condition',
      'Breathing retraining and relaxation techniques',
      'Avoid caffeine and stimulants',
      'Gradual benzodiazepine taper when SSRI takes effect (2-4 weeks)'
    ],
    evidenceReferences: ['APA Practice Guidelines for Panic Disorder', 'NICE Panic Disorder Guidelines'],
    riskFactors: ['family history', 'female sex', 'anxiety sensitivity', 'major life stressors', 'smoking', 'childhood adversity'],
    ageConsiderations: 'Typical onset in late teens to early 30s. New-onset panic in elderly: thoroughly rule out medical causes first.',
    redFlags: ['Suicidal ideation', 'substance abuse (self-medication)', 'agoraphobia development', 'co-morbid depression', 'medical mimics (pheochromocytoma, cardiac)']
  },
  // ── ADDITIONAL CONDITIONS ──
  {
    id: 'hypertension',
    name: 'Hypertensive Emergency',
    category: 'Cardiovascular',
    keySymptoms: ['severe headache', 'visual changes', 'chest pain', 'dyspnea', 'neurologic deficits', 'altered mental status', 'BP >180/120 with end-organ damage'],
    severity: 'high',
    urgency: 'emergency',
    diagnosticApproach: 'BP measurement, ECG, CBC, BMP, urinalysis, troponin, BNP, chest X-ray, CT head, fundoscopic exam',
    treatmentRecommendations: [
      'IV antihypertensives: nicardipine, labetalol, clevidipine',
      'Target: reduce MAP by 25% in first hour',
      'Avoid rapid BP lowering (risk of hypoperfusion)',
      'Aortic dissection: target HR <60 and SBP <120',
      'ICH: target SBP <140 (per INTERACT2)',
      'Eclampsia: magnesium sulfate + labetalol/hydralazine',
      'Transition to oral agents once stable',
      'Long-term: ACE inhibitor/ARB, CCB, thiazide diuretic'
    ],
    evidenceReferences: ['ACC/AHA Hypertension Guidelines (2017)', 'AHA Scientific Statement on Hypertensive Emergency (2023)'],
    riskFactors: ['essential hypertension', 'non-adherence to medications', 'renal disease', 'pheochromocytoma', 'drug use (cocaine, amphetamines)', 'pregnancy'],
    ageConsiderations: 'Elderly: avoid too rapid BP reduction. Consider isolated systolic hypertension. Children: evaluate for secondary causes.',
    redFlags: ['Encephalopathy', 'aortic dissection', 'acute MI', 'pulmonary edema', 'eclampsia', 'acute renal failure', 'intracranial hemorrhage']
  },
  {
    id: 'ibd',
    name: 'Inflammatory Bowel Disease (IBD)',
    category: 'Gastrointestinal',
    keySymptoms: ['chronic diarrhea', 'bloody stools', 'abdominal pain', 'weight loss', 'fatigue', 'fever', 'extraintestinal manifestations', 'perianal disease'],
    severity: 'medium',
    urgency: 'routine',
    diagnosticApproach: 'Colonoscopy with biopsies, fecal calprotectin, CRP/ESR, CBC, CMP, stool studies (rule out infection), CT/MR enterography, capsule endoscopy',
    treatmentRecommendations: [
      'Mild-moderate UC: 5-ASA (mesalamine) ± topical therapy',
      'Moderate-severe UC: oral steroids → biologic (infliximab, adalimumab, vedolizumab)',
      'Crohn mild: budesonide, mesalamine',
      'Crohn moderate-severe: anti-TNF (infliximab, adalimumab) ± azathioprine/6-MP',
      'Anti-integrin: vedolizumab (gut-selective)',
      'IL-12/23: ustekinumab, risankizumab',
      'JAK inhibitors: tofacitinib, upadacitinib',
      'Surgery: colectomy for refractory UC, bowel-sparing for Crohn',
      'Colorectal cancer surveillance'
    ],
    evidenceReferences: ['AGA IBD Guidelines (2023)', 'ACG Ulcerative Colitis Guidelines (2019)', 'ECCO Guidelines'],
    riskFactors: ['family history', 'Ashkenazi Jewish descent', 'early antibiotic exposure', 'smoking (worsens Crohn)', 'appendectomy (protective for UC)', 'Western diet'],
    ageConsiderations: 'Bimodal onset: 15-30 and 50-70. Children: growth failure, delayed puberty as presenting symptoms. Elderly: differentiate from ischemic colitis, diverticulitis.',
    redFlags: ['Toxic megacolon', 'perforation', 'massive GI bleeding', 'strictures', 'abscess/fistula', 'colorectal cancer', 'primary sclerosing cholangitis']
  },
  {
    id: 'ibs',
    name: 'Irritable Bowel Syndrome (IBS)',
    category: 'Gastrointestinal',
    keySymptoms: ['abdominal pain related to defecation', 'change in stool frequency', 'change in stool form', 'bloating', 'urgency', 'incomplete evacuation', 'mucus in stool'],
    severity: 'low',
    urgency: 'routine',
    diagnosticApproach: 'Rome IV criteria, rule out red flags, CBC, CRP, celiac serology, fecal calprotectin (if IBD concern), colonoscopy if age >45 or alarm features',
    treatmentRecommendations: [
      'Dietary: low FODMAP diet (evidence-based)',
      'Fiber supplementation for IBS-C (psyllium)',
      'IBS-C: lubiprostone, linaclotide, plecanatide',
      'IBS-D: loperamide, rifaximin (non-absorbable antibiotic), eluxadoline',
      'Antispasmodics: dicyclomine, hyoscyamine',
      'Neuromodulators: low-dose TCAs (nortriptyline), SSRIs',
      'CBT, gut-directed hypnotherapy',
      'Peppermint oil',
      'Probiotics (specific strains)'
    ],
    evidenceReferences: ['ACG IBS Guidelines (2021)', 'AGA IBS Guidelines (2020)', 'Rome IV Criteria'],
    riskFactors: ['female sex', 'stress', 'anxiety/depression', 'prior GI infection', 'childhood trauma', 'food intolerances'],
    ageConsiderations: 'Typical onset before age 50. New-onset IBS symptoms after 50: rule out organic disease.',
    redFlags: ['Unexplained weight loss', 'GI bleeding', 'anemia', 'family history of GI cancer', 'nocturnal symptoms', 'progressive symptoms', 'new onset after age 50']
  },
  {
    id: 'pyelonephritis',
    name: 'Pyelonephritis',
    category: 'Infectious',
    keySymptoms: ['flank pain', 'fever', 'chills', 'CVA tenderness', 'nausea', 'vomiting', 'dysuria', 'urinary symptoms'],
    severity: 'medium',
    urgency: 'urgent',
    diagnosticApproach: 'Urinalysis, urine culture, blood cultures, CBC, CMP, CRP, renal ultrasound, CT abdomen if complicated',
    treatmentRecommendations: [
      'Uncomplicated: fluoroquinolone (ciprofloxacin 500mg BID x 7 days)',
      'Alternative: TMP-SMX or ceftriaxone',
      'Complicated/hospitalized: IV ceftriaxone or piperacillin-tazobactam',
      'Adjust antibiotics based on culture results',
      'IV fluids and analgesics',
      'Imaging if no improvement in 48-72 hours',
      'Urology referral for structural abnormalities',
      'Pregnant: always hospitalize, IV ceftriaxone'
    ],
    evidenceReferences: ['IDSA UTI Guidelines', 'ACOG Pyelonephritis in Pregnancy Guidelines'],
    riskFactors: ['female sex', 'pregnancy', 'urinary obstruction', 'diabetes', 'vesicoureteral reflux', 'immunosuppression', 'urinary catheter'],
    ageConsiderations: 'Children: evaluate for structural abnormalities. Pregnancy: higher risk for complications, always treat aggressively. Elderly: may present atypically.',
    redFlags: ['Urosepsis', 'renal abscess', 'emphysematous pyelonephritis', 'obstruction', 'renal failure', 'bacteremia']
  },
  {
    id: 'parkinsons',
    name: "Parkinson's Disease",
    category: 'Neurological',
    keySymptoms: ['tremor at rest', 'bradykinesia', 'rigidity', 'postural instability', 'shuffling gait', 'masked facies', 'micrographia', 'soft speech'],
    severity: 'medium',
    urgency: 'routine',
    diagnosticApproach: 'Clinical diagnosis (MDS criteria), DAT-SPECT scan (DaTscan) if uncertain, MRI to rule out secondary causes, levodopa challenge test',
    treatmentRecommendations: [
      'First-line: levodopa/carbidopa (most effective for motor symptoms)',
      'MAO-B inhibitors: rasagiline, selegiline (early disease)',
      'Dopamine agonists: pramipexole, ropinirole (younger patients)',
      'COMT inhibitor: entacapone (adjunct to levodopa)',
      'Amantadine for dyskinesia',
      'Deep brain stimulation (STN or GPi) for motor complications',
      'Physical therapy, occupational therapy, speech therapy',
      'Avoid antipsychotics (dopamine blockers)',
      'Monitor for non-motor symptoms (depression, constipation, RBD)'
    ],
    evidenceReferences: ['MDS Clinical Diagnostic Criteria (2015)', 'AAN Parkinson Disease Guidelines (2022)', 'NICE PD Guidelines'],
    riskFactors: ['age >60', 'male sex', 'family history', 'pesticide exposure', 'rural living', 'head trauma'],
    ageConsiderations: 'Typically presents after age 60. Young-onset (<50): consider genetic forms, dopamine agonists preferred to delay levodopa complications.',
    redFlags: ['Dementia (Lewy body dementia)', 'early falls', 'poor levodopa response', 'autonomic dysfunction (MSA)', 'vertical gaze palsy (PSP)', 'cerebellar signs (MSA)']
  },
  {
    id: 'adrenal_insufficiency',
    name: 'Adrenal Insufficiency',
    category: 'Endocrine',
    keySymptoms: ['fatigue', 'weakness', 'weight loss', 'hypotension', 'hyperpigmentation (primary)', 'nausea', 'salt craving', 'hyponatremia', 'hyperkalemia'],
    severity: 'high',
    urgency: 'urgent',
    diagnosticApproach: 'Morning cortisol, ACTH level, ACTH stimulation test, electrolytes, glucose, adrenal antibodies, CT adrenal glands',
    treatmentRecommendations: [
      'Adrenal crisis: IV hydrocortisone 100mg bolus then 50-100mg q6-8h',
      'IV fluids: NS with D5W',
      'Maintenance: hydrocortisone 15-25mg/day (split dosing)',
      'Fludrocortisone 0.05-0.2mg/day for mineralocorticoid (primary AI)',
      'Stress dosing: double/triple for illness/surgery',
      'Patient education: MedicAlert bracelet, emergency injection kit',
      'Thyroid replacement only after adequate cortisol replacement',
      'Monitor for over-replacement (Cushingoid features)'
    ],
    evidenceReferences: ['Endocrine Society Adrenal Insufficiency Guidelines (2016)', 'AACE Clinical Practice Guidelines'],
    riskFactors: ['autoimmune disease', 'TB/histoplasmosis', 'chronic steroid use (most common cause of secondary)', 'pituitary disease', 'surgical adrenalectomy', 'HIV/AIDS'],
    ageConsiderations: 'Can occur at any age. Primary AI in children: consider congenital adrenal hyperplasia. Secondary from chronic steroids: very common in elderly.',
    redFlags: ['Adrenal crisis', 'severe hypotension refractory to fluids', 'severe hyponatremia', 'hyperkalemia', 'hypoglycemia', 'shock']
  },
];

// ─── IMAGE FINDINGS DATABASE ───

export const imageFindings: ImageFinding[] = [
  // Chest X-ray
  {
    id: 'cardiomegaly',
    name: 'Cardiomegaly',
    imageType: 'Chest X-ray',
    description: 'Enlarged cardiac silhouette with cardiothoracic ratio >0.5 on PA view. May indicate cardiac chamber dilation, pericardial effusion, or hypertrophy.',
    severity: 'medium',
    associatedConditions: ['heart_failure', 'acs', 'valvular_heart_disease'],
    diagnosticApproach: 'Echocardiography for chamber assessment, BNP/NT-proBNP, ECG',
    recommendations: ['Echocardiography referral', 'Cardiology consultation', 'BNP testing', 'Assess for signs of heart failure']
  },
  {
    id: 'pneumonia_cxr',
    name: 'Pneumonia',
    imageType: 'Chest X-ray',
    description: 'Focal or lobar consolidation with air bronchograms. May show pleural effusion. Opacity in dependent lung zones.',
    severity: 'medium',
    associatedConditions: ['pneumonia'],
    diagnosticApproach: 'CBC, blood cultures, sputum culture, procalcitonin, CT if complicated',
    recommendations: ['CBC and blood cultures', 'Consider antibiotic therapy', 'CT chest if no improvement', 'Follow-up CXR in 6-8 weeks']
  },
  {
    id: 'pleural_effusion',
    name: 'Pleural Effusion',
    imageType: 'Chest X-ray',
    description: 'Blunting of costophrenic angles, meniscus sign, opacification of dependent hemithorax with shift of mediastinum.',
    severity: 'medium',
    associatedConditions: ['heart_failure', 'pneumonia', 'pe', 'malignancy'],
    diagnosticApproach: 'Thoracentesis with fluid analysis (Light\'s criteria), chest CT, pleural biopsy if needed',
    recommendations: ['Thoracentesis for fluid analysis', 'Chest CT for further evaluation', 'Light\'s criteria to classify transudate vs exudate', 'Monitor for expansion']
  },
  {
    id: 'pneumothorax',
    name: 'Pneumothorax',
    imageType: 'Chest X-ray',
    description: 'Visible visceral pleural line with absent lung markings peripheral to the line. May cause mediastinal shift in tension pneumothorax.',
    severity: 'high',
    associatedConditions: ['copd', 'trauma'],
    diagnosticApproach: 'Chest X-ray (expiratory view if small), CT chest, ABG if symptomatic',
    recommendations: ['Immediate chest tube drainage if tension', 'Small (<20%): observe with serial CXR', 'Needle decompression if hemodynamically unstable', 'Surgical consultation for recurrent cases']
  },
  {
    id: 'pulmonary_nodule',
    name: 'Pulmonary Nodule',
    imageType: 'Chest X-ray',
    description: 'Well-circumscribed round opacity <3cm. May be solitary or multiple. Evaluation needed for malignancy risk.',
    severity: 'medium',
    associatedConditions: ['lung_cancer', 'granuloma', 'infection'],
    diagnosticApproach: 'CT chest with thin slices, PET-CT, per Fleischner Society criteria for follow-up',
    recommendations: ['CT characterization', 'PET-CT for nodules >8mm', 'Follow Fleischner Society guidelines', 'Consider biopsy if high-risk features']
  },
  {
    id: 'atelectasis',
    name: 'Atelectasis',
    imageType: 'Chest X-ray',
    description: 'Volume loss with displacement of fissures, mediastinal shift toward affected side, elevation of hemidiaphragm, and increased opacity.',
    severity: 'low',
    associatedConditions: ['post_operative', 'pneumonia', 'mucus_plug'],
    diagnosticApproach: 'CT chest, bronchoscopy if central obstruction suspected',
    recommendations: ['Incentive spirometry', 'Bronchoscopy if persistent', 'Treat underlying cause', 'Physical therapy']
  },
  // Brain MRI/CT
  {
    id: 'intracranial_hemorrhage',
    name: 'Intracranial Hemorrhage',
    imageType: 'Brain CT/MRI',
    description: 'Hyperdense lesion on non-contrast CT indicating acute hemorrhage. May be intraparenchymal, subarachnoid, subdural, or epidural.',
    severity: 'high',
    associatedConditions: ['stroke', 'hypertension', 'trauma', 'aneurysm'],
    diagnosticApproach: 'Non-contrast CT head (emergent), CTA/MRA for vascular causes, coagulation studies',
    recommendations: ['Neurosurgery consultation', 'Blood pressure management', 'Reverse anticoagulation', 'ICU monitoring', 'Repeat CT in 6-24 hours']
  },
  {
    id: 'ischemic_stroke_img',
    name: 'Ischemic Stroke',
    imageType: 'Brain CT/MRI',
    description: 'Early CT: subtle hypodensity, loss of gray-white differentiation, sulcal effacement. MRI DWI: restricted diffusion (bright on DWI, dark on ADC).',
    severity: 'high',
    associatedConditions: ['stroke', 'tia', 'afib'],
    diagnosticApproach: 'Non-contrast CT → CTA → CT perfusion, MRI DWI/FLAIR, echocardiography, telemetry',
    recommendations: ['Immediate stroke team activation', 'Consider IV tPA if within window', 'CTA for large vessel occlusion', 'Thrombectomy evaluation', 'Stroke unit admission']
  },
  {
    id: 'brain_tumor',
    name: 'Brain Tumor',
    imageType: 'Brain MRI',
    description: 'Space-occupying lesion with surrounding edema, mass effect, possible enhancement with gadolinium. May cross corpus callosum (butterfly glioma).',
    severity: 'high',
    associatedConditions: ['glioblastoma', 'metastasis', 'meningioma'],
    diagnosticApproach: 'MRI brain with and without contrast, MR spectroscopy, perfusion MRI, stereotactic biopsy',
    recommendations: ['Neurosurgery consultation', 'Dexamethasone for edema', 'Seizure prophylaxis', 'MRI with contrast for characterization', 'Consider biopsy/resection']
  },
  {
    id: 'hydrocephalus',
    name: 'Hydrocephalus',
    imageType: 'Brain CT/MRI',
    description: 'Dilated ventricular system out of proportion to sulcal atrophy. Transependymal edema in acute hydrocephalus.',
    severity: 'high',
    associatedConditions: ['obstruction', 'meningitis', 'ivh', 'nph'],
    diagnosticApproach: 'CT or MRI brain, CSF flow studies, lumbar puncture (NPH trial)',
    recommendations: ['Neurosurgery for shunt placement', 'External ventricular drain if acute', 'LP for NPH trial', 'Monitor ICP']
  },
  // Abdominal CT
  {
    id: 'appendicitis_ct',
    name: 'Appendicitis',
    imageType: 'Abdominal CT',
    description: 'Dilated appendix >6mm with wall enhancement, periappendiceal fat stranding, possible appendicolith, or abscess formation.',
    severity: 'high',
    associatedConditions: ['appendicitis'],
    diagnosticApproach: 'CT abdomen/pelvis with IV contrast, CBC, CRP',
    recommendations: ['Surgical consultation for appendectomy', 'IV antibiotics', 'NPO', 'Percutaneous drainage if abscess']
  },
  {
    id: 'diverticulitis_ct',
    name: 'Diverticulitis',
    imageType: 'Abdominal CT',
    description: 'Colonic wall thickening with pericolic fat stranding, diverticula visible, possible abscess or free air if perforated.',
    severity: 'medium',
    associatedConditions: ['diverticulitis'],
    diagnosticApproach: 'CT abdomen/pelvis with contrast, CBC, CRP',
    recommendations: ['Antibiotics', 'Bowel rest', 'Percutaneous drainage for abscess', 'Surgery if complicated']
  },
  {
    id: 'bowel_obstruction',
    name: 'Bowel Obstruction',
    imageType: 'Abdominal CT',
    description: 'Dilated proximal bowel with transition point and decompressed distal bowel. May show air-fluid levels, "small bowel feces sign."',
    severity: 'high',
    associatedConditions: ['adhesions', 'hernia', 'tumor'],
    diagnosticApproach: 'CT abdomen/pelvis with contrast, upright CXR for free air, CBC, BMP, lactate',
    recommendations: ['NPO, NG tube decompression', 'IV fluids', 'Surgical consultation', 'Monitor for strangulation', 'CT with contrast for cause identification']
  },
  // Spine MRI
  {
    id: 'herniated_disc',
    name: 'Herniated Disc',
    imageType: 'Spine MRI',
    description: 'Disc material extending beyond vertebral body margin, compressing thecal sac or nerve root. Most common at L4-L5 and L5-S1.',
    severity: 'medium',
    associatedConditions: ['back_pain', 'radiculopathy'],
    diagnosticApproach: 'MRI lumbar spine, EMG/NCS, straight leg raise test',
    recommendations: ['Conservative management first (6 weeks)', 'NSAIDs, physical therapy', 'Epidural steroid injection', 'Surgery if cauda equina or progressive deficit']
  },
  {
    id: 'spinal_stenosis',
    name: 'Spinal Stenosis',
    imageType: 'Spine MRI',
    description: 'Narrowing of spinal canal with compression of neural elements. "Hourglass" appearance on sagittal view.',
    severity: 'medium',
    associatedConditions: ['back_pain', 'neurogenic_claudication'],
    diagnosticApproach: 'MRI spine, CT myelography if MRI contraindicated',
    recommendations: ['Physical therapy', 'Epidural injections', 'Decompressive surgery if refractory', 'Activity modification']
  },
  {
    id: 'compression_fracture',
    name: 'Compression Fracture',
    imageType: 'Spine MRI',
    description: 'Anterior wedging of vertebral body, often with marrow edema on STIR sequences indicating acute fracture.',
    severity: 'medium',
    associatedConditions: ['osteoporosis', 'malignancy', 'trauma'],
    diagnosticApproach: 'MRI with STIR sequences, DEXA scan, CT if surgical planning, biopsy if malignancy suspected',
    recommendations: ['Pain management', 'Kyphoplasty/vertebroplasty if indicated', 'Osteoporosis treatment', 'Bracing', 'Rule out malignancy']
  },
];

// ─── DRUG INTERACTIONS DATABASE ───

export const drugInteractions: DrugInteraction[] = [
  {
    drug1: 'warfarin',
    drug2: 'aspirin',
    severity: 'high',
    description: 'Increased risk of major bleeding when combining anticoagulant with antiplatelet agent.',
    recommendation: 'Avoid combination unless specifically indicated (e.g., mechanical heart valve + ACS). Monitor INR closely. Consider PPI for GI protection.'
  },
  {
    drug1: 'warfarin',
    drug2: 'nsaids',
    severity: 'high',
    description: 'NSAIDs displace warfarin from protein binding sites and impair platelet function, significantly increasing bleeding risk.',
    recommendation: 'Avoid combination. Use acetaminophen for pain. If NSAID absolutely necessary, use lowest dose for shortest duration with GI protection.'
  },
  {
    drug1: 'ace_inhibitor',
    drug2: 'potassium',
    severity: 'high',
    description: 'ACE inhibitors reduce aldosterone, decreasing potassium excretion. Exogenous potassium can cause life-threatening hyperkalemia.',
    recommendation: 'Avoid potassium supplements. Monitor serum potassium within 1 week of starting ACE inhibitor and regularly thereafter.'
  },
  {
    drug1: 'metformin',
    drug2: 'contrast_dye',
    severity: 'high',
    description: 'IV contrast can cause acute kidney injury, leading to metformin accumulation and risk of lactic acidosis.',
    recommendation: 'Hold metformin at time of contrast procedure. Resume 48 hours after if renal function is normal.'
  },
  {
    drug1: 'ssri',
    drug2: 'maoi',
    severity: 'high',
    description: 'Risk of serotonin syndrome: hyperthermia, rigidity, autonomic instability, altered mental status. Potentially fatal.',
    recommendation: 'Absolute contraindication. Washout period of 2 weeks (5 weeks for fluoxetine) between SSRI and MAOI.'
  },
  {
    drug1: 'ssri',
    drug2: 'tramadol',
    severity: 'high',
    description: 'Both increase serotonin. Risk of serotonin syndrome. Tramadol also lowers seizure threshold.',
    recommendation: 'Avoid combination if possible. If necessary, use lowest doses, monitor for serotonin syndrome symptoms.'
  },
  {
    drug1: 'clopidogrel',
    drug2: 'omeprazole',
    severity: 'medium',
    description: 'Omeprazole inhibits CYP2C19, reducing conversion of clopidogrel to its active metabolite, potentially reducing antiplatelet effect.',
    recommendation: 'Use pantoprazole instead (less CYP2C19 inhibition) or H2 receptor antagonist (not cimetidine).'
  },
  {
    drug1: 'simvastatin',
    drug2: 'clarithromycin',
    severity: 'high',
    description: 'Clarithromycin is a strong CYP3A4 inhibitor, dramatically increasing simvastatin levels and risk of rhabdomyolysis.',
    recommendation: 'Hold simvastatin during clarithromycin course. Alternative: switch to azithromycin (no CYP3A4 interaction) or use pravastatin/rosuvastatin.'
  },
  {
    drug1: 'digoxin',
    drug2: 'amiodarone',
    severity: 'high',
    description: 'Amiodarone inhibits P-glycoprotein, increasing digoxin levels by 50-100%. Risk of digoxin toxicity.',
    recommendation: 'Reduce digoxin dose by 50% when starting amiodarone. Monitor digoxin levels closely.'
  },
  {
    drug1: 'lithium',
    drug2: 'nsaids',
    severity: 'high',
    description: 'NSAIDs reduce renal lithium clearance, increasing lithium levels and toxicity risk.',
    recommendation: 'Avoid NSAIDs. Use acetaminophen for pain. If NSAID required, reduce lithium dose and monitor levels.'
  },
  {
    drug1: 'methotrexate',
    drug2: 'trimethoprim',
    severity: 'high',
    description: 'Both are folate antagonists. Combination increases risk of pancytopenia and methotrexate toxicity.',
    recommendation: 'Avoid combination. Use alternative antibiotic. If both required, monitor CBC and methotrexate levels.'
  },
  {
    drug1: 'sildenafil',
    drug2: 'nitroglycerin',
    severity: 'high',
    description: 'Potentiation of vasodilatory effects leading to severe, potentially fatal hypotension.',
    recommendation: 'Absolute contraindication. Do not use nitrates within 24 hours of sildenafil (48 hours for tadalafil).'
  },
  {
    drug1: 'prednisone',
    drug2: 'nsaids',
    severity: 'medium',
    description: 'Additive GI toxicity. Increased risk of peptic ulcer disease and GI bleeding.',
    recommendation: 'Use PPI for GI protection. Consider acetaminophen instead of NSAID. Monitor for GI symptoms.'
  },
  {
    drug1: 'fluoroquinolone',
    drug2: 'calcium',
    severity: 'medium',
    description: 'Divalent/trivalent cations chelate fluoroquinolones, significantly reducing absorption and bioavailability.',
    recommendation: 'Take fluoroquinolone at least 2 hours before or 6 hours after calcium, iron, antacids, or dairy products.'
  },
  {
    drug1: 'amiodarone',
    drug2: 'warfarin',
    severity: 'high',
    description: 'Amiodarone inhibits CYP2C9, increasing warfarin effect and INR. Risk of serious bleeding.',
    recommendation: 'Reduce warfarin dose by 30-50% when starting amiodarone. Check INR weekly until stable.'
  },
];

// ─── HELPER FUNCTIONS ───

export function findConditionsBySymptoms(symptoms: string[]): { condition: MedicalCondition; matchScore: number; matchedSymptoms: string[] }[] {
  const results: { condition: MedicalCondition; matchScore: number; matchedSymptoms: string[] }[] = [];

  for (const condition of medicalConditions) {
    const matchedSymptoms: string[] = [];
    let matchScore = 0;

    for (const symptom of symptoms) {
      const symptomLower = symptom.toLowerCase();
      for (const keySymptom of condition.keySymptoms) {
        const keySymptomLower = keySymptom.toLowerCase();
        if (
          keySymptomLower.includes(symptomLower) ||
          symptomLower.includes(keySymptomLower) ||
          levenshteinDistance(symptomLower, keySymptomLower) <= 3
        ) {
          if (!matchedSymptoms.includes(keySymptom)) {
            matchedSymptoms.push(keySymptom);
          }
        }
      }
    }

    if (matchedSymptoms.length > 0) {
      matchScore = (matchedSymptoms.length / condition.keySymptoms.length) * 100;
      // Boost score for high-severity conditions
      if (condition.severity === 'high') matchScore *= 1.1;
      if (condition.urgency === 'emergency') matchScore *= 1.05;

      results.push({ condition, matchScore: Math.min(matchScore, 100), matchedSymptoms });
    }
  }

  return results.sort((a, b) => b.matchScore - a.matchScore);
}

function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

export function checkDrugInteractions(medications: string[]): DrugInteraction[] {
  const interactions: DrugInteraction[] = [];
  const medLower = medications.map(m => m.toLowerCase());

  for (const interaction of drugInteractions) {
    const d1 = interaction.drug1.toLowerCase();
    const d2 = interaction.drug2.toLowerCase();

    for (const m1 of medLower) {
      for (const m2 of medLower) {
        if (m1 === m2) continue;
        const match1 = m1.includes(d1) || d1.includes(m1);
        const match2 = m2.includes(d2) || d2.includes(m2);
        if (match1 && match2) {
          interactions.push(interaction);
        }
      }
    }
  }

  return interactions;
}

export function getImageTypeOptions(): { value: string; label: string }[] {
  const types = [...new Set(imageFindings.map(f => f.imageType))];
  return types.map(t => ({ value: t, label: t }));
}

export function getFindingsByImageType(imageType: string): ImageFinding[] {
  return imageFindings.filter(f => f.imageType === imageType);
}

export function getSeverityColor(severity: Severity): string {
  switch (severity) {
    case 'high': return 'text-red-600';
    case 'medium': return 'text-amber-600';
    case 'low': return 'text-emerald-600';
  }
}

export function getSeverityBg(severity: Severity): string {
  switch (severity) {
    case 'high': return 'bg-red-50 border-red-200';
    case 'medium': return 'bg-amber-50 border-amber-200';
    case 'low': return 'bg-emerald-50 border-emerald-200';
  }
}

export function getUrgencyLabel(urgency: Urgency): string {
  switch (urgency) {
    case 'emergency': return 'EMERGENCY - Seek Immediate Care';
    case 'urgent': return 'URGENT - See Doctor Within 24 Hours';
    case 'routine': return 'ROUTINE - Schedule Appointment';
  }
}

export function getUrgencyColor(urgency: Urgency): string {
  switch (urgency) {
    case 'emergency': return 'text-red-700 bg-red-100';
    case 'urgent': return 'text-amber-700 bg-amber-100';
    case 'routine': return 'text-emerald-700 bg-emerald-100';
  }
}
