// ============================================================================
// SHOUBRA CLINICS — EGYPTIAN PHARMACY REFERENCE DATABASE (OFFLINE SEED DATA)
// ============================================================================

window.SHOUBRA_INITIAL_CATEGORIES = [
  {
    id: 'cat-antibiotics-systemic',
    title: 'Antibiotics (Systemic)',
    subtitle: 'Penicillins, Quinolones, Macrolides, Cephalosporins & Metronidazole',
    specialties: ['surgery', 'dermatology'],
    icon: 'pill',
    medicines: [
      {
        id: 'med-augmentin',
        brandName: 'Augmentin (1g, 625mg)',
        activeIngredient: 'Amoxicillin + Clavulanic Acid',
        subGroup: 'Broad-Spectrum Penicillins (Beta-Lactam)',
        forms: ['Tablets', 'Suspension', 'IV Vial'],
        strengths: '1g Tablets, 625mg Tablets, 457mg/5ml Suspension, 1.2g IV Vial',
        alternatives: ['Hibiotic 1g / 625mg', 'Megamox 1g / 625mg', 'Curam 1g / 625mg', 'Klavox 1g', 'Emoxclav 1g'],
        adultDosing: '1g tablet orally every 12 hours after meals (or 625mg every 8–12 hours for mild-to-moderate skin/soft-tissue or surgical infections) for 5–7 days.',
        contraindications: 'Contraindicated in Penicillin or Beta-lactam allergy and history of Augmentin-associated cholestatic jaundice. Adjust interval in severe renal impairment (CrCl < 30 mL/min). Pregnancy Category B.'
      },
      {
        id: 'med-hibiotic',
        brandName: 'Hibiotic (1g, 625mg)',
        activeIngredient: 'Amoxicillin + Clavulanic Acid',
        subGroup: 'Broad-Spectrum Penicillins (Beta-Lactam)',
        forms: ['Tablets', 'Suspension'],
        strengths: '1g Tablets, 625mg Tablets, 457mg/5ml & 600mg/5ml Suspension',
        alternatives: ['Augmentin 1g / 625mg', 'Megamox 1g / 625mg', 'Curam 1g / 625mg', 'Averobios 1g'],
        adultDosing: '1g tablet orally twice daily (every 12 hours) at the start of a meal to minimize gastrointestinal upset.',
        contraindications: 'Penicillin/Cephalosporin hypersensitivity; previous hepatic dysfunction with amoxicillin-clavulanate. Reduce dose in severe renal insufficiency.'
      },
      {
        id: 'med-megamox',
        brandName: 'Megamox (1g, 625mg)',
        activeIngredient: 'Amoxicillin + Clavulanic Acid',
        subGroup: 'Broad-Spectrum Penicillins (Beta-Lactam)',
        forms: ['Tablets', 'Suspension'],
        strengths: '1g Tablets, 625mg Tablets, 457mg/5ml Suspension',
        alternatives: ['Augmentin 1g / 625mg', 'Hibiotic 1g / 625mg', 'Curam 1g', 'Delta-Clav 1g'],
        adultDosing: '1g tablet orally every 12 hours with food for 5–7 days depending on infection severity.',
        contraindications: 'Known hypersensitivity to Penicillins. Caution in hepatic impairment, infectious mononucleosis (rash risk), and severe renal impairment.'
      },
      {
        id: 'med-ciprofar',
        brandName: 'Ciprofar (500mg, 750mg)',
        activeIngredient: 'Ciprofloxacin',
        subGroup: 'Fluoroquinolones',
        forms: ['Tablets', 'IV Infusion'],
        strengths: '500mg Tablets, 750mg Tablets, 200mg/100ml IV Infusion',
        alternatives: ['Ciprobay 500mg / 750mg', 'Ciprocin 500mg', 'Mifoxin 500mg', 'Rancif 500mg'],
        adultDosing: '500mg to 750mg orally every 12 hours for 5–14 days. Separate by 2 hours from antacids, calcium, or iron supplements.',
        contraindications: 'Avoid in pregnancy, lactation, patients < 18 years, history of tendonitis/tendon rupture, myasthenia gravis, and QT prolongation. Reduce dose if CrCl < 50 mL/min.'
      },
      {
        id: 'med-tavanic',
        brandName: 'Tavanic (500mg)',
        activeIngredient: 'Levofloxacin',
        subGroup: 'Fluoroquinolones',
        forms: ['Tablets', 'IV Vial'],
        strengths: '500mg Film-Coated Tablets, 500mg/100ml IV Vial',
        alternatives: ['Lee-Flox 500mg / 750mg', 'Levoxin 500mg', 'Tavalox 500mg', 'Venaxan 500mg', 'Unibiotic 500mg'],
        adultDosing: '500mg once daily orally or by slow IV infusion (over 60 mins) for 7–10 days (750mg once daily for complicated skin/surgical infections).',
        contraindications: 'Contraindicated in pregnancy, lactation, epilepsy, and history of quinolone tendon disorder. Caution in elderly patients on corticosteroids (increased Achilles tendon rupture risk) and renal impairment.'
      },
      {
        id: 'med-zithromax',
        brandName: 'Zithromax (500mg)',
        activeIngredient: 'Azithromycin',
        subGroup: 'Macrolides',
        forms: ['Capsules', 'Tablets', 'Suspension'],
        strengths: '250mg Capsules (Pack of 6), 500mg Tablets (Pack of 3), 200mg/5ml Suspension',
        alternatives: ['Zisrocin 500mg', 'Xithrone 500mg', 'Azrolid 500mg', 'Delzosin 500mg', 'Epizithro 500mg'],
        adultDosing: '500mg orally once daily for 3 days (or 500mg on Day 1 followed by 250mg once daily on Days 2–5). Safe alternative in penicillin-allergic patients.',
        contraindications: 'Caution in known QT interval prolongation, arrhythmias, severe hepatic impairment, or myasthenia gravis. No dose adjustment required in mild-to-moderate renal dysfunction.'
      },
      {
        id: 'med-cefotax',
        brandName: 'Cefotax (1g Vial)',
        activeIngredient: 'Cefotaxime Sodium',
        subGroup: '3rd-Generation Cephalosporins (Parenteral)',
        forms: ['IV/IM Vial'],
        strengths: '1g IV/IM Vial, 500mg IV/IM Vial, 250mg Vial',
        alternatives: ['Claforan 1g Vial', 'Ceforan 1g Vial', 'Foxime 1g Vial', 'Wintriaxone / Ceftriaxone 1g (related 3rd-gen)'],
        adultDosing: '1g IM or slow IV every 8–12 hours (up to 2g IV every 6–8 hours in severe surgical sepsis). Surgical prophylaxis: 1g IV 30–60 minutes prior to incision.',
        contraindications: 'Severe immediate Beta-lactam / Cephalosporin allergy. Lidocaine-reconstituted IM vials must NEVER be administered intravenously. Halve dose if CrCl < 20 mL/min.'
      },
      {
        id: 'med-flagyl',
        brandName: 'Flagyl (500mg)',
        activeIngredient: 'Metronidazole',
        subGroup: 'Antianaerobics & Antiprotozoals',
        forms: ['Tablets', 'Syrup', 'IV Infusion'],
        strengths: '500mg Tablets, 250mg Tablets, 125mg/5ml Suspension, 500mg/100ml IV Vial',
        alternatives: ['Amrizole 500mg Tab / IV / Supp', 'Dumozol 500mg', 'Elyzol 500mg', 'Bumexazole 500mg'],
        adultDosing: '500mg orally or IV every 8 hours for 5–7 days for anaerobic surgical, intra-abdominal, perianal, or wound infections. Take after food.',
        contraindications: 'Avoid in 1st trimester of pregnancy and severe hepatic encephalopathy. Potentiates Warfarin (Marevan) — monitor INR closely. Metallic taste is common.'
      }
    ]
  },
  {
    id: 'cat-analgesics-paracetamol',
    title: 'Analgesics & Paracetamols',
    subtitle: 'Safe First-Line Antipyretics, IV Paracetamol & Compound Analgesics',
    specialties: ['surgery'],
    icon: 'shield-plus',
    medicines: [
      {
        id: 'med-panadol-advance',
        brandName: 'Panadol Advance (500mg)',
        activeIngredient: 'Paracetamol (Optizorb Fast-Release)',
        subGroup: 'Pure Paracetamol (Oral)',
        forms: ['Tablets'],
        strengths: '500mg Film-Coated Tablets',
        alternatives: ['Abimol 500mg', 'Cetal 500mg', 'Paramol 500mg', 'Adol 500mg', 'Novaldol 1g', 'Pyral 500mg'],
        adultDosing: '500mg to 1g (1–2 tablets) orally every 4–6 hours as needed. Maximum total daily dose: 4g/day (limit to 2g–3g/day in frail elderly or hepatic mild impairment).',
        contraindications: 'Severe hepatic insufficiency or acute hepatitis. Check all co-prescribed medications to avoid accidental Paracetamol duplication. Safe in renal impairment, peptic ulcer, and pregnancy.'
      },
      {
        id: 'med-panadol-extra',
        brandName: 'Panadol Extra',
        activeIngredient: 'Paracetamol 500mg + Caffeine 65mg',
        subGroup: 'Caffeine-Enhanced Paracetamol',
        forms: ['Tablets'],
        strengths: '500mg / 65mg Film-Coated Tablets (Red Pack)',
        alternatives: ['Abimol Extra', 'Adol Extra', 'Cetal Extra', 'Pronto Plus', 'Stopadol'],
        adultDosing: '1–2 tablets orally every 6 hours as needed for moderate post-procedural or headache pain. Maximum 8 tablets in 24 hours.',
        contraindications: 'Severe liver disease. Caution in uncontrolled hypertension, arrhythmias, anxiety, or insomnia due to caffeine content (avoid evening dosing in elderly).'
      },
      {
        id: 'med-abimol',
        brandName: 'Abimol (500mg)',
        activeIngredient: 'Paracetamol',
        subGroup: 'Pure Paracetamol (Oral & Rectal)',
        forms: ['Tablets', 'Syrup', 'Suppositories'],
        strengths: '500mg Tablets, 150mg/5ml Syrup, 300mg Suppositories',
        alternatives: ['Panadol Advance 500mg', 'Cetal 500mg', 'Paramol 500mg', 'Novaldol 1g', 'Adol 500mg'],
        adultDosing: '1–2 tablets (500mg–1000mg) every 6 hours as required. Maximum 4g (8 tablets) per 24 hours.',
        contraindications: 'Severe hepatocellular insufficiency. Safe in elderly patients, gastritis, anticoagulant therapy, and renal disease.'
      },
      {
        id: 'med-cetal',
        brandName: 'Cetal (500mg)',
        activeIngredient: 'Paracetamol',
        subGroup: 'Pure Paracetamol (Multi-Form)',
        forms: ['Tablets', 'Syrup', 'Suspension', 'Drops'],
        strengths: '500mg Caplets, 250mg/5ml Suspension, 100mg/ml Drops',
        alternatives: ['Panadol Advance 500mg', 'Abimol 500mg', 'Paramol 500mg', 'Perfalgan 1g IV (parenteral)', 'Novaldol 1g'],
        adultDosing: '500mg–1g orally every 6 hours as needed (maximum 4g daily).',
        contraindications: 'Severe hepatic impairment. Avoid combining with other paracetamol-containing cold or pain preparations.'
      },
      {
        id: 'med-perfalgan',
        brandName: 'Perfalgan (1g IV Vial)',
        activeIngredient: 'Paracetamol (Intravenous Infusion)',
        subGroup: 'Parenteral Perioperative Analgesics',
        forms: ['IV Vial'],
        strengths: '1g / 100ml Ready-to-Use IV Infusion Vial (10mg/ml)',
        alternatives: ['Injektemol 1g/100ml Vial', 'Paracetamol-B.Braun 1g IV', 'Cetal IV 1g Vial', 'Temporal 1g IV Vial'],
        adultDosing: 'Adults > 50 kg: 1g by IV infusion over 15 minutes every 6 hours (minimum interval 4 hours; max 4g/day). Adults < 50 kg: 15 mg/kg per dose (max 60 mg/kg/day).',
        contraindications: 'Severe hepatocellular insufficiency. Minimum dosing interval is 6 hours if CrCl <= 30 mL/min. Reduce max daily dose to 3g in elderly dehydrated or low-weight patients.'
      },
      {
        id: 'med-solpadeine',
        brandName: 'Solpadeine',
        activeIngredient: 'Paracetamol 500mg + Caffeine 30mg + Codeine 8mg',
        subGroup: 'Compound Analgesics',
        forms: ['Soluble Tablets', 'Capsules'],
        strengths: '500mg / 30mg / 8mg Effervescent Tablets & Capsules',
        alternatives: ['Novaldol 1g (codeine-free high strength)', 'Panadol Extra', 'Cataflam 50mg (if NSAID tolerated)'],
        adultDosing: '1–2 tablets dissolved in water every 6 hours for short-term acute moderate pain (maximum 3 days continuously).',
        contraindications: 'Avoid in respiratory depression, acute asthma, paralytic ileus, biliary colic, chronic constipation in elderly, and severe liver impairment. Effervescent tablets contain high sodium (caution in hypertension/heart failure).'
      }
    ]
  },
  {
    id: 'cat-nsaids',
    title: 'Anti-Inflammatories (NSAIDs)',
    subtitle: 'Diclofenac, Ibuprofen, Ketorolac & Anti-Edematous Proteolytic Enzymes',
    specialties: ['surgery'],
    icon: 'flame',
    medicines: [
      {
        id: 'med-cataflam',
        brandName: 'Cataflam (50mg)',
        activeIngredient: 'Diclofenac Potassium',
        subGroup: 'Fast-Acting NSAIDs',
        forms: ['Tablets', 'Ampoule', 'Drops'],
        strengths: '50mg Sugar-Coated Tablets, 25mg Tablets, 75mg/3ml Ampoule',
        alternatives: ['Catafast 50mg Sachets', 'Oflam 50mg', 'Rapidus 50mg', 'Antiflam 50mg', 'Dolphin-K 50mg'],
        adultDosing: '50mg orally 2–3 times daily strictly after meals (max 150mg/day) for shortest duration needed. Co-prescribe PPI (e.g., Controloc) in patients over 60.',
        contraindications: 'Active peptic ulcer/GI bleeding, renal insufficiency (CrCl < 30), ischemic heart disease, heart failure, uncontrolled hypertension, aspirin-sensitive asthma, and 3rd trimester pregnancy.'
      },
      {
        id: 'med-voltaren',
        brandName: 'Voltaren (75mg Ampoule / 100mg SR)',
        activeIngredient: 'Diclofenac Sodium',
        subGroup: 'Parenteral & Sustained-Release NSAIDs',
        forms: ['IM Ampoule', 'SR Tablets', 'Suppositories', 'Gel'],
        strengths: '75mg/3ml IM Ampoule, 100mg SR Tablets, 100mg Suppositories, 1% Emulgel',
        alternatives: ['Declophen 75mg Amp / 100mg SR / Supp', 'Epifenac 75mg Amp / 100mg SR', 'Rheumafen 75mg Amp', 'Olfen 75mg Amp / Patch'],
        adultDosing: 'IM: 1 ampoule (75mg) deep intragluteal once daily (max 2 days). Oral SR: 100mg tablet once daily after food.',
        contraindications: 'Peptic ulceration, GI hemorrhage, CKD/acute kidney injury, congestive heart failure, ischemic heart disease, cerebrovascular disease, and anticoagulant co-therapy (bleeding risk).'
      },
      {
        id: 'med-brufen',
        brandName: 'Brufen (400mg, 600mg)',
        activeIngredient: 'Ibuprofen',
        subGroup: 'Propionic Acid NSAIDs',
        forms: ['Tablets', 'SR Tablets', 'Sachets', 'Syrup'],
        strengths: '400mg Tablets, 600mg Tablets, 800mg Retard SR, 600mg Effervescent Granules',
        alternatives: ['Marcofen 400mg / 600mg', 'Flamotal 400mg / 600mg', 'Cataflam (stronger analgesia)', 'Celebrex 200mg (COX-2 selective alternative)'],
        adultDosing: '400mg–600mg orally every 8 hours after meals (max 2400mg/day; typically 1200mg/day in seniors).',
        contraindications: 'Active GI ulcer/bleeding, renal impairment, severe heart failure, anticoagulants, and 3rd trimester pregnancy. Add gastroprotection (PPI) in elderly patients.'
      },
      {
        id: 'med-alphintern',
        brandName: 'Alphintern',
        activeIngredient: 'Chymotrypsin 300 EAU + Trypsin 300 EAU',
        subGroup: 'Anti-Edematous Proteolytic Enzymes',
        forms: ['Tablets'],
        strengths: 'Enteric-Coated Film Tablets',
        alternatives: ['Ambezim-G Tablets', 'Newbezim Tablets', 'Maxilase Syrup (Alpha-Amylase)', 'Reparyl Dragees (Escin)'],
        adultDosing: '1–2 tablets orally 3 times daily on an EMPTY stomach (at least 1 hour before meals or 2 hours after meals), swallowed whole without chewing.',
        contraindications: 'Safe on kidneys and stomach compared to NSAIDs; however avoid in severe coagulopathy, active peptic ulcer, severe hepatic/renal failure, or prior hypersensitivity to proteolytic enzymes.'
      },
      {
        id: 'med-ketolac',
        brandName: 'Ketolac (30mg Ampoule)',
        activeIngredient: 'Ketorolac Tromethamine',
        subGroup: 'Potent Post-Operative Parenteral NSAIDs',
        forms: ['IV/IM Ampoule', 'Tablets'],
        strengths: '30mg/2ml IV/IM Ampoule, 10mg Oral Tablets',
        alternatives: ['Adolor 30mg Ampoule / 10mg Tab', 'Fam 30mg Ampoule', 'Keto 30mg Ampoule', 'Lornoxicam / Xefo 8mg Vial'],
        adultDosing: 'Adults < 65 yrs: 30mg IM or slow IV every 6–8 hours. Seniors (>= 65 yrs) or < 50 kg: Reduce to 15mg IM/IV every 6–8 hours (max 60mg/day). MAXIMUM total duration: 5 days.',
        contraindications: 'HIGH GI & surgical-site bleeding risk! Contraindicated before major surgery with high hemorrhage risk, active peptic ulcer, renal impairment, hypovolemia, and concurrent anticoagulants (Clexane/Marevan).'
      }
    ]
  },
  {
    id: 'cat-topical-antibiotics-wound',
    title: 'Topical Antibiotics & Wound Care',
    subtitle: 'Antibacterial Creams, Burn Ointments, Antiseptics & Enzymatic Debridement',
    specialties: ['surgery', 'dermatology'],
    icon: 'bandage',
    medicines: [
      {
        id: 'med-fucidin',
        brandName: 'Fucidin Cream / Ointment (2%)',
        activeIngredient: 'Fusidic Acid 2%',
        subGroup: 'Topical Antibacterials',
        forms: ['Cream', 'Ointment'],
        strengths: '2% Cream (hydrophilic — weeping lesions/folds), 2% Ointment (Sodium Fusidate — dry/crusted wounds)',
        alternatives: ['Fusi Cream / Ointment', 'Fusiderm Cream / Ointment', 'Fucithalmic (Ophthalmic)', 'Bactroban / Mupirax 2% Ointment (Mupirocin)'],
        adultDosing: 'Apply a thin layer to affected skin/wound 2–3 times daily for 7–10 days (1–2 times daily if covered by sterile gauze dressing).',
        contraindications: 'Hypersensitivity to fusidic acid. Limit continuous topical use to < 14 days to prevent staphylococcal resistance. Avoid direct ocular contact with dermal cream.'
      },
      {
        id: 'med-fucicort',
        brandName: 'Fucicort Cream',
        activeIngredient: 'Fusidic Acid 2% + Betamethasone Valerate 0.1%',
        subGroup: 'Combined Antibiotic + Potent Steroid',
        forms: ['Cream'],
        strengths: '20mg/g Fusidic Acid + 1mg/g Betamethasone (15g & 30g Tubes)',
        alternatives: ['Fusi-Zone Cream', 'Hydrofucidin Cream (mild hydrocortisone + fusidic acid — safer for face)', 'Garamycin + Betaderm'],
        adultDosing: 'Apply thinly to infected eczematous dermatoses twice daily for a maximum of 7–14 days.',
        contraindications: 'Contains potent steroid: DO NOT apply to open surgical ulcers, viral skin infections (herpes/varicella), fungal infections, rosacea, acne, or perioral skin.'
      },
      {
        id: 'med-garamycin',
        brandName: 'Garamycin Cream / Ointment (0.1%)',
        activeIngredient: 'Gentamicin Sulfate 0.1%',
        subGroup: 'Topical Aminoglycoside Antibacterials',
        forms: ['Cream', 'Ointment'],
        strengths: '0.1% Cream & 0.1% Ointment (15g Tube)',
        alternatives: ['Cidomycin Cream / Ointment', 'Gentacure Cream', 'Baneocin Ointment / Powder (Bacitracin + Neomycin)'],
        adultDosing: 'Apply gently to clean infected skin lesions, minor burns, or infected cysts 3–4 times daily.',
        contraindications: 'Aminoglycoside allergy. Avoid application over very large denuded body surfaces or deep ear canal (systemic ototoxicity/nephrotoxicity risk if absorbed in renal failure).'
      },
      {
        id: 'med-mebo',
        brandName: 'Mebo Ointment (0.25%)',
        activeIngredient: 'Beta-Sitosterol 0.25% (in Sesame Oil & Beeswax Base)',
        subGroup: 'Moist Exposed Burn & Surgical Wound Healing',
        forms: ['Ointment'],
        strengths: '0.25% Ointment (15g, 30g, 75g Tubes); Mebo Scar also available',
        alternatives: ['Burnasores Ointment', 'Sito-Burn Ointment', 'Healosol Spray / Ointment', 'Bivatracin + Vaseline Gauze'],
        adultDosing: 'Apply a 1mm thin layer over superficial/partial-thickness burns, donor sites, laser wounds, or chronic ulcers 3–4 times daily (exposed) or twice daily (occluded). Gently wipe liquefied residue before reapplying.',
        contraindications: 'Known sesame oil or beeswax allergy. Note: Distinct natural sesame odor is normal. Seek systemic antibiotics if deep cellulitis develops.'
      },
      {
        id: 'med-betadine',
        brandName: 'Betadine Antiseptic Solution (10%)',
        activeIngredient: 'Povidone-Iodine 10%',
        subGroup: 'Surgical Antiseptics & Disinfectants',
        forms: ['Solution', 'Ointment', 'Surgical Scrub'],
        strengths: '10% Antiseptic Solution (120ml, 200ml), 7.5% Surgical Scrub, 10% Ointment',
        alternatives: ['Povidone Antiseptic Solution 10%', 'Iodosept Solution', 'Octenisan / Chlorhexidine Solution (iodine-free alternative)'],
        adultDosing: 'Apply undiluted for preoperative skin preparation, suture line care, and wound antisepsis 1–2 times daily. Allow to air-dry for optimal bactericidal action.',
        contraindications: 'Iodine hypersensitivity, hyperthyroidism, radioiodine therapy, and dermatitis herpetiformis. Avoid prolonged application over extensive open wounds in renal failure or pregnancy (thyroid suppression).'
      },
      {
        id: 'med-iruxol',
        brandName: 'Iruxol Ointment',
        activeIngredient: 'Clostridiopeptidase A (Collagenase) + Associated Proteases',
        subGroup: 'Enzymatic Necrotic Wound Debridement',
        forms: ['Ointment'],
        strengths: '1.2 Units Collagenase / g Sterile Ointment (15g & 30g Tubes)',
        alternatives: ['Santyl (international equivalent)', 'Hydrogel wound dressings + surgical sharp debridement'],
        adultDosing: 'Apply a 2mm uniform layer ONCE daily directly onto moistened necrotic/sloughy tissue (diabetic foot ulcers, pressure sores, venous ulcers). Moisten dry eschar with normal saline first.',
        contraindications: 'DO NOT combine simultaneously with Betadine (iodine), silver dressings (Dermazin), soaps, or hexachlorophene — heavy metals and antiseptics inactivate collagenase enzymes! Cleanse strictly with Normal Saline.'
      }
    ]
  },
  {
    id: 'cat-topical-corticosteroids',
    title: 'Topical Corticosteroids',
    subtitle: 'Graded Potency Anti-Inflammatory Creams, Ointments & Scalp Lotions',
    specialties: ['dermatology'],
    icon: 'droplet',
    medicines: [
      {
        id: 'med-betaderm',
        brandName: 'Betaderm Cream / Ointment (0.1%)',
        activeIngredient: 'Betamethasone Valerate 0.1%',
        subGroup: 'Potent Corticosteroids (Class III)',
        forms: ['Cream', 'Ointment'],
        strengths: '0.1% Cream & 0.1% Ointment (15g & 30g Tubes)',
        alternatives: ['Betnovate Cream / Ointment / Scalp Lotion', 'Borgasone Cream / Lotion', 'Diprosone (Betamethasone Dipropionate — stronger)'],
        adultDosing: 'Apply thinly to affected trunk or limb plaques 1–2 times daily for 1–2 weeks, then taper frequency.',
        contraindications: 'Avoid on facial skin, groin/axillary folds, untreated fungal/bacterial/viral lesions, rosacea, acne vulgaris, and perioral dermatitis. Prolonged use causes skin atrophy and striae.'
      },
      {
        id: 'med-dermovate',
        brandName: 'Dermovate Cream / Ointment (0.05%)',
        activeIngredient: 'Clobetasol Propionate 0.05%',
        subGroup: 'Super-Potent Corticosteroids (Class I)',
        forms: ['Cream', 'Ointment'],
        strengths: '0.05% Cream (green stripe) & 0.05% Ointment (brown stripe) — 25g Tube',
        alternatives: ['Clovacort Cream / Ointment', 'Dermogo Cream', 'Clobederm Cream'],
        adultDosing: 'Apply a very thin layer 1–2 times daily to thick, recalcitrant plaques (chronic palmoplantar psoriasis, lichen planus, discoid lupus). Maximum 2–4 weeks; max 50g/week.',
        contraindications: 'STRICTLY AVOID on face, eyelids, neck, intertriginous folds, genital area, open wounds, or any infective dermatosis. Risk of HPA-axis suppression, glaucoma (near eyes), and rapid atrophy.'
      },
      {
        id: 'med-elocon',
        brandName: 'Elocon Cream / Ointment / Lotion (0.1%)',
        activeIngredient: 'Mometasone Furoate 0.1%',
        subGroup: 'Potent Soft-Steroids (Once-Daily Class III)',
        forms: ['Cream', 'Ointment', 'Lotion'],
        strengths: '0.1% Cream, 0.1% Ointment, 0.1% Hydroalcoholic Scalp Lotion',
        alternatives: ['Borgasone Mometasone', 'Momenta Cream', 'Elica Cream / Lotion', 'Cutivate (Fluticasone)'],
        adultDosing: 'Apply a thin film ONCE daily to affected skin (or a few drops of lotion massaged into scalp lesions once daily).',
        contraindications: 'Untreated cutaneous infections (tinea, impetigo, herpes, scabies), rosacea, acne, skin atrophy. Limit facial use to very short courses only under specialist supervision.'
      },
      {
        id: 'med-kenacomb',
        brandName: 'Kenacomb Cream / Ointment',
        activeIngredient: 'Triamcinolone 0.1% + Nystatin + Neomycin + Gramicidin',
        subGroup: 'Compound Steroid + Antifungal + Antibacterial',
        forms: ['Cream', 'Ointment'],
        strengths: '15g & 30g Tubes (Cream for moist folds; Ointment for dry scaly lesions)',
        alternatives: ['Pandermal Cream', 'Quadriderm Cream (Betamethasone + Gentamicin + Tolnaftate + Clioquinol)', 'Mixderm Cream', 'Triderm Cream'],
        adultDosing: 'Apply thinly 2–3 times daily for short courses (5–7 days) in mixed candidal/bacterial intertrigo or secondarily infected flexural dermatitis.',
        contraindications: 'Do not use longer than 7–10 days (steroid striae in skin folds; neomycin contact sensitization). Note: Nystatin covers Candida ONLY, NOT dermatophyte Tinea infections (use Pevisone or pure antifungal for Tinea).'
      },
      {
        id: 'med-locoid',
        brandName: 'Locoid Lipocream / Cream (0.1%)',
        activeIngredient: 'Hydrocortisone 17-Butyrate 0.1%',
        subGroup: 'Mild-to-Moderate Corticosteroids (Sensitive Areas)',
        forms: ['Lipocream', 'Cream'],
        strengths: '0.1% Lipocream & Cream (15g & 30g Tubes)',
        alternatives: ['Hydrocort Cream 1% (milder Hydrocortisone Acetate)', 'Texacort', 'Perderm Cream (Alclometasone)', 'Panderm-H'],
        adultDosing: 'Apply thinly 1–2 times daily for facial eczema, seborrheic dermatitis, eyelid/neck dermatitis, or flexural areas for 5–10 days.',
        contraindications: 'Untreated viral (herpes simplex), fungal, or bacterial skin infections, perioral dermatitis, and rosacea. Avoid prolonged continuous application near eyelids.'
      }
    ]
  },
  {
    id: 'cat-topical-antifungals',
    title: 'Topical Antifungals',
    subtitle: 'Allylamines & Azoles for Tinea, Candidiasis, Pityriasis & Onychomycosis',
    specialties: ['dermatology'],
    icon: 'sparkles',
    medicines: [
      {
        id: 'med-lamisil',
        brandName: 'Lamisil Cream / Spray (1%)',
        activeIngredient: 'Terbinafine Hydrochloride 1%',
        subGroup: 'Fungicidal Allylamines (Dermatophytes)',
        forms: ['Cream', 'Spray', 'Gel'],
        strengths: '1% Cream (15g), 1% Dermal Spray, 1% Dermgel',
        alternatives: ['Terbin 1% Cream / Spray', 'Fungicare Cream', 'Lamifen Cream / Spray'],
        adultDosing: 'Apply 1–2 times daily to clean, dry affected skin and 2cm surrounding margin: 1 week for Tinea pedis/cruris/corporis, 2 weeks for cutaneous candidiasis or pityriasis versicolor.',
        contraindications: 'Hypersensitivity to terbinafine. External use only (spray contains alcohol — avoid broken/fissured skin or eyes). Safe and minimal systemic absorption.'
      },
      {
        id: 'med-daktarin',
        brandName: 'Daktarin Cream / Oral Gel (2%)',
        activeIngredient: 'Miconazole Nitrate 2%',
        subGroup: 'Imidazole Antifungals (Skin & Mucosal)',
        forms: ['Cream', 'Oral Gel'],
        strengths: '2% Topical Cream (15g/30g), 2% Oral Gel (40g)',
        alternatives: ['Micoban Cream / Oral Gel', 'Miconaz Cream / Oral Gel', 'Buccazole Oral Gel', 'Daktacort Cream (with Hydrocortisone 1%)'],
        adultDosing: 'Skin Cream: Apply twice daily for 2–4 weeks (continue 1 week after clearing). Oral Gel (thrush/angular cheilitis): 1/2 measuring spoon held in mouth 4 times daily after meals.',
        contraindications: 'IMPORTANT INTERACTION: Miconazole Oral Gel is systemically absorbed enough to strongly potentiate Warfarin (Marevan) and sulfonylureas — CONTRAINDICATED with Warfarin! Topical cream on small skin areas is low risk.'
      },
      {
        id: 'med-canesten',
        brandName: 'Canesten Cream / Solution (1%)',
        activeIngredient: 'Clotrimazole 1%',
        subGroup: 'Broad-Spectrum Imidazole Antifungals',
        forms: ['Cream', 'Solution'],
        strengths: '1% Topical Cream (20g), 1% Ear/Skin Solution (20ml)',
        alternatives: ['Dermatin Cream / Solution / Powder', 'Candistan Cream / Solution', 'Closol Solution', 'Lokasten Cream'],
        adultDosing: 'Apply thinly and rub in 2–3 times daily for 2–4 weeks across tinea, candidal intertrigo, erythrasma, or paronychia (solution ideal for hairy areas, nail folds, and otomycosis).',
        contraindications: 'Local hypersensitivity only. Safe in pregnancy, lactation, and elderly patients with comorbidities.'
      },
      {
        id: 'med-trosyd',
        brandName: 'Trosyd Cream / Nail Solution (1% / 28%)',
        activeIngredient: 'Tioconazole',
        subGroup: 'Imidazole Skin & Nail Antifungals',
        forms: ['Cream', 'Spray', 'Nail Solution'],
        strengths: '1% Dermal Cream, 1% Spray Powder, 28% Nail Solution (with brush applicator)',
        alternatives: ['Tyrosid / Gynotrosyd', 'Batrafen Nail Lacquer (Ciclopirox)', 'Loceryl Nail Lacquer (Amorolfine)', 'Dermatin Solution'],
        adultDosing: '1% Cream: Massage gently twice daily for 2–4 weeks. 28% Nail Solution: Paint onto affected nail and periungual fold every 12 hours for 6–12 months.',
        contraindications: 'Hypersensitivity to imidazole antifungals. Avoid contact of 28% nail solution with eyes or open periungual wounds.'
      },
      {
        id: 'med-pevisone',
        brandName: 'Pevisone Cream',
        activeIngredient: 'Econazole Nitrate 1% + Triamcinolone Acetonide 0.1%',
        subGroup: 'Antifungal + Anti-Inflammatory Steroid Combination',
        forms: ['Cream'],
        strengths: '1% / 0.1% Cream (15g & 30g Tubes)',
        alternatives: ['Daktacort Cream (Miconazole + Hydrocortisone — milder for groin/folds)', 'Travocort Cream (Isoconazole + Diflucortolone)', 'lotriderm Cream'],
        adultDosing: 'Apply thinly twice daily ONLY for the first 5–7 days to rapidly relieve severe pruritus/erythema in inflamed tinea or candidal eczema, then switch to a pure antifungal (Lamisil/Canesten) to complete cure.',
        contraindications: 'DO NOT use beyond 7–10 days (causes "Tinea Incognito" and groin striae). Contraindicated in viral lesions (herpes), tuberculosis of skin, and facial rosacea.'
      }
    ]
  },
  {
    id: 'cat-antihistamines',
    title: 'Antihistamines & Anti-Allergics',
    subtitle: 'Non-Sedating Oral H1 Blockers, Anti-Pruritic Gels & Emergency Ampoules',
    specialties: ['dermatology'],
    icon: 'feather',
    medicines: [
      {
        id: 'med-telfast',
        brandName: 'Telfast (120mg, 180mg)',
        activeIngredient: 'Fexofenadine Hydrochloride',
        subGroup: 'Non-Sedating 2nd/3rd-Generation H1 Antihistamines',
        forms: ['Tablets', 'Suspension'],
        strengths: '180mg Tablets (Urticaria / Pruritus), 120mg Tablets (Allergic Rhinitis), 30mg/5ml Suspension',
        alternatives: ['Allerfen 120mg / 180mg', 'Fexodine 120mg / 180mg', 'Fastel 120mg / 180mg', 'Aerius / Desa 5mg (Desloratadine)'],
        adultDosing: '180mg tablet once daily before a meal with water (avoid fruit juices, which decrease absorption). Safest non-sedating choice for senior patients — zero anticholinergic/cognitive effect.',
        contraindications: 'Safe in elderly (no sedation or urinary retention). In severe renal impairment (CrCl < 30 mL/min), start at 60mg–120mg once daily. Separate from aluminum/magnesium antacids by 2 hours.'
      },
      {
        id: 'med-zyrtec',
        brandName: 'Zyrtec (10mg)',
        activeIngredient: 'Cetirizine Dihydrochloride',
        subGroup: '2nd-Generation H1 Antihistamines',
        forms: ['Tablets', 'Drops', 'Syrup'],
        strengths: '10mg Film-Coated Tablets, 10mg/ml Oral Drops, 5mg/5ml Syrup',
        alternatives: ['Histazine-1 (10mg)', 'Cetrak 10mg', 'Epi-Zyrtec 10mg', 'Xyzal / Levocetirizine 5mg (less sedating isomer)'],
        adultDosing: '10mg orally once daily in the evening (5mg once daily in seniors > 65 yrs or patients sensitive to mild drowsiness).',
        contraindications: 'May cause mild drowsiness in 10% of patients. Caution in benign prostatic hyperplasia (BPH / urinary retention predisposition) and reduce dose to 5mg daily/alternate days in moderate-to-severe renal impairment.'
      },
      {
        id: 'med-claritine',
        brandName: 'Claritine (10mg)',
        activeIngredient: 'Loratadine',
        subGroup: 'Non-Sedating 2nd-Generation H1 Antihistamines',
        forms: ['Tablets', 'Syrup'],
        strengths: '10mg Tablets, 5mg/5ml Syrup',
        alternatives: ['Mosedin 10mg', 'Loratan 10mg', 'Claritac 10mg', 'Aerius / Desa 5mg (Desloratadine)'],
        adultDosing: '10mg tablet orally once daily (with or without food).',
        contraindications: 'Well tolerated in elderly. In severe hepatic impairment or GFR < 30 mL/min, dose 10mg every other day.'
      },
      {
        id: 'med-fenistil',
        brandName: 'Fenistil Gel / Oral Drops',
        activeIngredient: 'Dimethindene Maleate',
        subGroup: 'Topical Anti-Pruritic & 1st-Generation Antihistamine',
        forms: ['Gel', 'Drops'],
        strengths: '0.1% Cooling Topical Gel (30g), 1mg/ml Oral Drops',
        alternatives: ['Priton / Calamine Lotion (soothing topical)', 'Anallerge 4mg Tab (Chlorpheniramine — sedating oral)'],
        adultDosing: 'Gel: Apply 2–4 times daily to insect bites, localized pruritus, mild sunburn, or urticarial wheals. Oral Drops: 20–40 drops 3 times daily (useful at bedtime for severe nocturnal itch).',
        contraindications: 'Oral drops are sedating and anticholinergic: caution in seniors > 60 (fall risk, narrow-angle glaucoma, BPH urinary retention). Topical gel is safe on intact skin; avoid large denuded wounds.'
      },
      {
        id: 'med-avil',
        brandName: 'Avil Ampoule (45.5mg / 2ml)',
        activeIngredient: 'Pheniramine Maleate',
        subGroup: 'Parenteral Emergency H1 Antihistamines',
        forms: ['IV/IM Ampoule', 'Tablets', 'Syrup'],
        strengths: '45.5mg / 2ml Ampoule, 25mg Tablets, 15mg/5ml Syrup',
        alternatives: ['Allergyl', 'Tavegyl Ampoule (Clemastine)', 'Dexamethasone 8mg Ampoule + Epinephrine (for anaphylaxis)'],
        adultDosing: '1 ampoule (2ml) IM or VERY SLOW IV (over 2–3 minutes) for acute allergic/drug reactions or severe acute angioedema/urticaria (always after Epinephrine in true anaphylaxis).',
        contraindications: 'Marked sedation, dizziness, hypotension (if injected rapidly IV), narrow-angle glaucoma, symptomatic prostatic hypertrophy (acute urinary retention in older men). Patient must not drive after injection.'
      }
    ]
  },
  {
    id: 'cat-anticoagulants-hemostatics',
    title: 'Anticoagulants & Hemostatics',
    subtitle: 'Perioperative Thromboprophylaxis, Oral Anticoagulants & Anti-Bleeding Agents',
    specialties: ['surgery'],
    icon: 'heart-pulse',
    medicines: [
      {
        id: 'med-clexane',
        brandName: 'Clexane (40mg, 60mg Syringe)',
        activeIngredient: 'Enoxaparin Sodium (Low-Molecular-Weight Heparin)',
        subGroup: 'Parenteral Anticoagulants (LMWH)',
        forms: ['SC Syringe'],
        strengths: '20mg/0.2ml, 40mg/0.4ml, 60mg/0.6ml, 80mg/0.8ml Pre-Filled SC Syringes',
        alternatives: ['Enoparin 40mg / 60mg / 80mg', 'Clexaparin 40mg / 60mg', 'Innohep (Tinzaparin)', 'Arixtra 2.5mg (Fondaparinux)'],
        adultDosing: 'Surgical DVT Prophylaxis: 40mg SC once daily into anterolateral abdominal wall (do not expel air bubble). Therapeutic DVT/PE: 1 mg/kg SC every 12 hours (or 1.5 mg/kg once daily).',
        contraindications: 'Active major bleeding, history of Heparin-Induced Thrombocytopenia (HIT), spinal/epidural anesthesia within 12h of prophylactic (24h of therapeutic) dose. If CrCl < 30 mL/min: reduce prophylaxis to 20mg SC daily and treatment to 1 mg/kg ONCE daily.'
      },
      {
        id: 'med-marevan',
        brandName: 'Marevan (1mg, 3mg, 5mg)',
        activeIngredient: 'Warfarin Sodium',
        subGroup: 'Oral Vitamin K Antagonists',
        forms: ['Tablets'],
        strengths: '1mg (Brown), 3mg (Blue), 5mg (Pink) Scored Tablets',
        alternatives: ['Coumadin 5mg', 'Marivan', 'Xarelto 15mg/20mg (Rivaroxaban DOAC — non-valvular AF/DVT)', 'Eliquis 2.5mg/5mg (Apixaban)'],
        adultDosing: 'Individualized strictly according to INR (usually 2mg–5mg once daily at the same evening time; target INR typically 2.0–3.0, or 2.5–3.5 for mechanical mitral valve). Hold 5 days pre-operatively (check INR < 1.5; bridge with Clexane if high thromboembolic risk).',
        contraindications: 'Active hemorrhage, pregnancy (teratogenic), uncontrolled severe hypertension, recent CNS/eye surgery. MAJOR INTERACTIONS: Flagyl, Ciprofar, Daktarin Oral Gel, Sulfonamides, and NSAIDs dramatically increase INR and bleeding!'
      },
      {
        id: 'med-kapron',
        brandName: 'Kapron (500mg Ampoule / Tab)',
        activeIngredient: 'Tranexamic Acid',
        subGroup: 'Antifibrinolytic Hemostatics',
        forms: ['IV Ampoule', 'Tablets'],
        strengths: '500mg / 5ml IV Ampoule, 500mg Film-Coated Tablets',
        alternatives: ['Cyclokapron 500mg Tab / Ampoule', 'Tranex 500mg', 'Savibleed 500mg', 'Haemostop 500mg'],
        adultDosing: 'Oral: 500mg–1g (1–2 tablets) 2–3 times daily for 3–5 days (epistaxis, post-minor surgery ooze, menorrhagia). IV: 500mg–1g by SLOW IV injection (max 100mg/min) 2–3 times daily; can also soak sterile gauze topically for capillary bleeding.',
        contraindications: 'CONTRAINDICATED in active thromboembolic disease (history of DVT, PE, cerebral thrombosis), subarachnoid hemorrhage, and macroscopic hematuria from upper urinary tract (ureteric clot obstruction risk!). Reduce dose in renal impairment.'
      },
      {
        id: 'med-dicynone',
        brandName: 'Dicynone (500mg Tab / 250mg Amp)',
        activeIngredient: 'Etamsylate',
        subGroup: 'Capillary Hemostatics / Angioprotectives',
        forms: ['Tablets', 'IV/IM Ampoule'],
        strengths: '500mg Tablets, 250mg / 2ml IV/IM Ampoule',
        alternatives: ['Haemostop 500mg Tab / 250mg Amp', 'Etamsylate 500mg', 'Daflon 500mg (for venous/hemorrhoidal capillary fragility)'],
        adultDosing: 'Oral: 500mg (1 tablet) 3 times daily with meals. Surgical Prophylaxis / Acute Capillary Oozing: 1–2 ampoules (250mg–500mg) IV or IM 1 hour pre-op, repeatable every 6 hours.',
        contraindications: 'Acute porphyria, history of active arterial/venous thrombosis. Note: Acts on platelet adhesion and capillary endothelium; ineffective if bleeding is from major transected vessels requiring surgical ligation.'
      }
    ]
  },
  {
    id: 'cat-gastroprotective',
    title: 'Gastroprotective / PPIs',
    subtitle: 'Proton Pump Inhibitors, Prokinetics, Antacids & Intestinal Antiseptics',
    specialties: ['surgery'],
    icon: 'stomach',
    medicines: [
      {
        id: 'med-controloc',
        brandName: 'Controloc (40mg, 20mg)',
        activeIngredient: 'Pantoprazole Sodium',
        subGroup: 'Proton Pump Inhibitors (Minimal Drug Interactions)',
        forms: ['Tablets', 'IV Vial'],
        strengths: '40mg Gastro-Resistant Tablets, 20mg Tablets, 40mg IV Vial',
        alternatives: ['Zurcal 40mg / 20mg', 'Pantazol 40mg', 'Antopral 40mg', 'Perloc 40mg'],
        adultDosing: '40mg orally once daily 30 minutes before breakfast (20mg daily for routine NSAID gastroprotection in seniors). IV: 40mg slow IV over 2–15 minutes once daily in NPO surgical patients.',
        contraindications: 'Preferred PPI in elderly cardiac patients taking Clopidogrel (Plavix) or Warfarin due to minimal CYP2C19 interaction. Investigate alarm symptoms (dysphagia, weight loss, melena) before long-term empirical PPI use.'
      },
      {
        id: 'med-nexium',
        brandName: 'Nexium (40mg, 20mg)',
        activeIngredient: 'Esomeprazole Magnesium',
        subGroup: 'Potent Proton Pump Inhibitors',
        forms: ['Tablets', 'Sachets', 'IV Vial'],
        strengths: '40mg Tablets, 20mg Tablets, 10mg Oral Granule Sachets, 40mg IV Vial',
        alternatives: ['Esmopump 40mg / 20mg', 'Ezogast 40mg', 'Esomelodan 40mg', 'Dexilant 60mg (Dexlansoprazole)'],
        adultDosing: '20mg–40mg orally once daily 30 minutes before breakfast for GERD, erosive esophagitis, or peptic ulcer healing (4–8 weeks).',
        contraindications: 'AVOID co-administration with Clopidogrel (Plavix) — inhibits CYP2C19 activation of clopidogrel (use Controloc/Zurcal instead). Long-term high-dose therapy (> 1 year) increases hypomagnesemia, B12 deficiency, and fracture risk.'
      },
      {
        id: 'med-antinal',
        brandName: 'Antinal (200mg)',
        activeIngredient: 'Nifuroxazide',
        subGroup: 'Non-Absorbable Luminal Intestinal Antiseptics',
        forms: ['Capsules', 'Suspension'],
        strengths: '200mg Yellow Capsules, 220mg/5ml Oral Suspension',
        alternatives: ['Diax 200mg Capsules / Susp', 'Streptoquin (Diiodohydroxyquinoline — caution), Nanazoxid 500mg (Nitazoxanide)'],
        adultDosing: '1 capsule (200mg) orally 4 times daily (every 6 hours) for 3–5 days alongside oral rehydration fluids for acute uncomplicated bacterial diarrhea.',
        contraindications: 'Not systemically absorbed (safe in seniors and polypharmacy). HOWEVER, discontinue and switch to systemic antibiotics/stool workup if high fever (> 38.5 C), bloody/mucoid dysentery, or dehydration is present.'
      },
      {
        id: 'med-motilium',
        brandName: 'Motilium (10mg)',
        activeIngredient: 'Domperidone',
        subGroup: 'Peripheral Dopamine Antagonist Prokinetics / Antiemetics',
        forms: ['Tablets', 'Suspension'],
        strengths: '10mg Film-Coated Tablets, 1mg/ml Oral Suspension',
        alternatives: ['Gastromotil 10mg', 'Motinorm 10mg', 'Mosapride / Fluxopride 5mg (QT-safer prokinetic for seniors!)', 'Ganaton 50mg (Itopride — safest in elderly)'],
        adultDosing: '10mg orally up to 3 times daily 15–30 minutes before meals for nausea/vomiting (MAXIMUM 30mg/day; keep duration <= 7 days).',
        contraindications: 'CARDIAC SAFETY IN > 60 YRS: Contraindicated in QT prolongation, congestive heart failure, electrolyte disturbances, moderate/severe hepatic disease, GI obstruction/hemorrhage, and with QT-prolonging drugs (Ciprofar, Zithromax, Fluconazole). Consider Ganaton (Itopride 50mg) for chronic dyspepsia in seniors.'
      },
      {
        id: 'med-gaviscon',
        brandName: 'Gaviscon Advance',
        activeIngredient: 'Sodium Alginate + Potassium Bicarbonate',
        subGroup: 'Alginate Reflux Suppressants',
        forms: ['Suspension', 'Tablets'],
        strengths: 'Peppermint / Aniseed Oral Suspension (150ml, 300ml) & Chewable Tablets',
        alternatives: ['Epicogel Suspension', 'Maalox Plus Suspension', 'Moxal Plus'],
        adultDosing: '5–10 ml (1–2 teaspoons) after meals and at bedtime.',
        contraindications: 'Contains sodium and potassium: exercise caution in patients on strict salt restriction (severe congestive heart failure, cirrhosis, or advanced renal impairment). Separate from oral antibiotics/iron/thyroxine by 2 hours.'
      }
    ]
  },
  {
    id: 'cat-dermatology-skincare',
    title: 'Acne, Retinoids & Skin Care',
    subtitle: 'Topical Retinoids, Barrier Repair Emollients, Azelaic Acid & Cleansers',
    specialties: ['dermatology'],
    icon: 'sun',
    medicines: [
      {
        id: 'med-acretin',
        brandName: 'Acretin Cream (0.025%, 0.05%)',
        activeIngredient: 'Tretinoin',
        subGroup: 'Topical Retinoids (Comedolytic & Photoaging)',
        forms: ['Cream'],
        strengths: '0.025% Cream (30g — sensitive/starter), 0.05% Cream (30g — standard)',
        alternatives: ['Acne-Free 0.05% Cream', 'Zarotex Gel (Tazarotene)', 'Differin 0.1% Gel (less irritating retinoid)'],
        adultDosing: 'Apply a pea-sized amount AT NIGHT ONLY to completely dry skin (wait 20 mins after washing), starting 2–3 nights/week and gradually increasing. Daytime SPF 50+ sunscreen and moisturizer (Panthenol/Bepanthen) mandatory.',
        contraindications: 'STRICTLY AVOID in pregnancy and women planning pregnancy. Avoid eye corners, nasal folds, lips, eczematous or sunburned skin, and waxing treated areas.'
      },
      {
        id: 'med-differin',
        brandName: 'Differin Gel / Cream (0.1%)',
        activeIngredient: 'Adapalene 0.1%',
        subGroup: '3rd-Generation Topical Retinoids',
        forms: ['Gel', 'Cream'],
        strengths: '0.1% Aqueous Gel (oily skin — 30g), 0.1% Cream (dry/sensitive skin — 30g)',
        alternatives: ['Maraplene 0.1% Gel / Cream', 'Adapalene Borg 0.1% Gel', 'Epiduo Gel (Adapalene + Benzoyl Peroxide)'],
        adultDosing: 'Apply a thin film once daily in the evening to clean, dry acne-affected areas. Better tolerated and more photostable than Tretinoin.',
        contraindications: 'Avoid in pregnancy. Do not apply to broken, abraded, sunburned, or eczematous skin. Mild erythema/peeling in weeks 1–2 responds to moisturizer buffering.'
      },
      {
        id: 'med-panthenol',
        brandName: 'Panthenol Cream (2%)',
        activeIngredient: 'Dexpanthenol (Pro-Vitamin B5) 2%',
        subGroup: 'Soothing Emollients & Epithelialization Promoters',
        forms: ['Cream'],
        strengths: '2% Topical Cream (20g & 50g Tubes — Nile / Carbamide-free)',
        alternatives: ['Macro Panthenol Cream', 'Bepanthen Cream 5%', 'Shaan Soothing Gel / Cream', 'Panthophil Cream'],
        adultDosing: 'Apply generously 2–4 times daily for dry/irritated skin, retinoid xerosis, post-peel/electrocautery soothing, mild radiation dermatitis, or healed surgical scars.',
        contraindications: 'Virtually none — safe across all ages, elderly fragile skin, pregnancy, lactation, and facial/periorbital areas. (Note: Avoid "Carbamide" urea creams on raw/fissured facial skin as urea stings).'
      },
      {
        id: 'med-bepanthen',
        brandName: 'Bepanthen Cream / Lotion (5%)',
        activeIngredient: 'Dexpanthenol 5%',
        subGroup: 'Premium Barrier Repair & Wound Re-Epithelialization',
        forms: ['Cream', 'Ointment', 'Lotion'],
        strengths: '5% Light Moisturizing Cream (blue line — 30g), 5% Barrier Ointment (pink line — 30g), Moisturizing Lotion (200ml)',
        alternatives: ['Panthenol Cream 2%', 'Macro Panthenol Plus', 'La Roche-Posay Cicaplast Baume B5', 'CeraVe Moisturizing Cream'],
        adultDosing: 'Apply 1–3 times daily to compromised skin barrier, senile xerosis (dry itchy elderly skin), post-laser/cryotherapy sites, or fissured hands/lips.',
        contraindications: 'Rare lanolin sensitivity (with pink ointment formulation only). Completely safe in pregnancy, lactation, and fragile geriatric skin.'
      },
      {
        id: 'med-starville',
        brandName: 'Starville Acne Prone Facial Cleanser',
        activeIngredient: 'Tea Tree Oil + Salicylic Acid + Panthenol + Vitamin E',
        subGroup: 'Medicated Dermocosmetic Cleansers',
        forms: ['Gel'],
        strengths: '200ml & 400ml Pump Cleanser Gel; Whitening & Sensitive washes also in range',
        alternatives: ['Synobar Facial Wash', 'Malinda Cleansing Gel', 'Topigent / Natry Cleanser', 'La Roche-Posay Effaclar Gel'],
        adultDosing: 'Massage gently onto wet face/back for 30–60 seconds 1–2 times daily, then rinse thoroughly with lukewarm water and pat dry.',
        contraindications: 'External use only; avoid direct contact with eyes. Reduce to once daily if patient is also using Acretin/Isotretinoin and experiences excessive dryness.'
      },
      {
        id: 'med-skinoren',
        brandName: 'Skinoren Cream (20%)',
        activeIngredient: 'Azelaic Acid 20%',
        subGroup: 'Anti-Acne, Rosacea & Post-Inflammatory Hyperpigmentation',
        forms: ['Cream'],
        strengths: '20% Micronized Cream (30g Tube)',
        alternatives: ['Azaderm 20% Cream', 'Melatex Cream (brightening)', 'Metroruboril (for rosacea)'],
        adultDosing: 'Apply thinly twice daily (morning and evening) to affected areas (inflammatory acne, papulopustular rosacea, melasma/PIH); start once daily for 1 week in sensitive skin.',
        contraindications: 'Safe in pregnancy (Category B — preferred acne/pigmentation option in pregnant women!). Transient mild tingling/itching during first week is normal.'
      }
    ]
  }
];

// ============================================================================
// INTERNAL EXPANDED EGYPTIAN LOOKUP LIBRARY FOR "+ ADD NEW CATEGORY"
// Supports forgiving partial input, symptoms, informal terms & typos
// ============================================================================

window.EGYPTIAN_CATEGORY_LIBRARY = [
  {
    key: 'antihypertensives',
    title: 'Antihypertensives & Cardiac',
    subtitle: 'Beta-Blockers, CCBs, ARBs, ACE Inhibitors & Diuretics in Egypt',
    specialties: ['surgery'],
    isQuickChip: true,
    chipLabel: 'Antihypertensives',
    keywords: [
      'antihypertensives', 'hypertension', 'blood pressure', 'high bp', 'bp', 'cardiac',
      'heart', 'beta blocker', 'calcium channel', 'ace inhibitor', 'arb', 'diuretic',
      'concor', 'norvasc', 'tareg', 'lasix', 'ezapril', 'hypertenshun', 'presure'
    ],
    medicines: [
      {
        id: 'lib-concor',
        brandName: 'Concor (5mg, 10mg, 2.5mg)',
        activeIngredient: 'Bisoprolol Fumarate',
        subGroup: 'Cardioselective Beta-1 Blockers',
        forms: ['Tablets'],
        strengths: '2.5mg, 5mg, 10mg Scored Tablets (Concor 5 Plus / 10 Plus contains HCTZ)',
        alternatives: ['Bistol 5mg / 10mg', 'Bisocard 5mg', 'Nebilet 5mg (Nebivolol)'],
        adultDosing: '2.5mg–10mg orally once daily in the morning. DO NOT stop abruptly perioperatively (rebound tachycardia/ischemia).',
        contraindications: 'Severe bradycardia (< 50 bpm), 2nd/3rd-degree AV block, acute decompensated heart failure, severe asthma/bronchospasm.'
      },
      {
        id: 'lib-norvasc',
        brandName: 'Norvasc (5mg, 10mg)',
        activeIngredient: 'Amlodipine Besylate',
        subGroup: 'Calcium Channel Blockers (Dihydropyridine)',
        forms: ['Tablets'],
        strengths: '5mg & 10mg Tablets',
        alternatives: ['Alcndipine / Alkapress 5mg / 10mg', 'Amilo 5mg / 10mg', 'Vascopin 5mg / 10mg', 'Plendil 5mg / 10mg (Felodipine)'],
        adultDosing: '5mg orally once daily (may increase to 10mg once daily). Safe in elderly, asthma, and CKD.',
        contraindications: 'Cardiogenic shock, severe aortic stenosis, unstable angina. Dose-dependent bilateral ankle edema is a benign peripheral vasodilation effect (not fluid overload).'
      },
      {
        id: 'lib-tareg',
        brandName: 'Tareg (80mg, 160mg)',
        activeIngredient: 'Valsartan',
        subGroup: 'Angiotensin II Receptor Blockers (ARBs)',
        forms: ['Tablets'],
        strengths: '80mg & 160mg Tablets (Co-Tareg includes HCTZ; Exforge includes Amlodipine)',
        alternatives: ['Disartan 80mg / 160mg', 'Valsetens 80mg / 160mg', 'Atacand 8mg / 16mg (Candesartan)', 'Micardis 40mg / 80mg (Telmisartan)'],
        adultDosing: '80mg–160mg orally once daily.',
        contraindications: 'Pregnancy (contraindicated), bilateral renal artery stenosis, hyperkalemia (> 5.5 mEq/L). Monitor serum K+ and creatinine, especially if NSAIDs are co-prescribed ("Triple Whammy" AKI risk).'
      },
      {
        id: 'lib-ezapril',
        brandName: 'Ezapril (10mg, 20mg)',
        activeIngredient: 'Enalapril Maleate',
        subGroup: 'ACE Inhibitors',
        forms: ['Tablets'],
        strengths: '10mg & 20mg Tablets (Ezapril-Co includes HCTZ)',
        alternatives: ['Tritace 2.5mg / 5mg / 10mg (Ramipril)', 'Coversyl 5mg / 10mg (Perindopril)', 'Capoten 25mg (Captopril — sublingual/short-acting)'],
        adultDosing: '5mg–20mg orally once or twice daily.',
        contraindications: 'History of ACE-inhibitor angioedema (switch to non-ACE class carefully), pregnancy, hyperkalemia, bilateral renal artery stenosis. Persistent dry cough occurs in 10–15%.'
      },
      {
        id: 'lib-lasix',
        brandName: 'Lasix (40mg Tab / 20mg Ampoule)',
        activeIngredient: 'Furosemide',
        subGroup: 'Loop Diuretics',
        forms: ['Tablets', 'IV/IM Ampoule'],
        strengths: '40mg Tablets, 20mg/2ml IV/IM Ampoule',
        alternatives: ['Lafurex 40mg', 'Salex 40mg / Amp', 'Torseretic 10mg / 20mg (Torasemide — longer oral bioavailability)'],
        adultDosing: '20mg–40mg orally in the morning (or 20mg–40mg slow IV in acute pulmonary edema/fluid overload).',
        contraindications: 'Anuria, severe hypokalemia, hyponatremia, hypovolemia/dehydration, hepatic coma. Monitor electrolytes and uric acid in elderly patients.'
      },
      {
        id: 'lib-natrilix',
        brandName: 'Natrilix SR (1.5mg)',
        activeIngredient: 'Indapamide',
        subGroup: 'Thiazide-Like Diuretics (Senior-Preferred)',
        forms: ['SR Tablets'],
        strengths: '1.5mg Sustained-Release Film-Coated Tablets',
        alternatives: ['Dapamide 1.5mg SR', 'Pamidstad 1.5mg SR', 'Noliterax (Perindopril + Indapamide)'],
        adultDosing: '1.5mg SR tablet once daily in the morning, swallowed whole. First-line evidence for isolated systolic hypertension in patients aged 60–80+.',
        contraindications: 'Severe renal failure, hepatic encephalopathy, hypokalemia, or hyponatremia (check serum sodium in elderly frail patients).'
      },
      {
        id: 'lib-capoten',
        brandName: 'Capoten (25mg, 50mg)',
        activeIngredient: 'Captopril',
        subGroup: 'Short-Acting ACE Inhibitors (Clinic Urgency)',
        forms: ['Tablets'],
        strengths: '25mg & 50mg Scored Tablets',
        alternatives: ['Capotril 25mg', 'Farcopril 25mg', 'Epilat Retard 20mg (Nifedipine SR — NEVER use rapid-release nifedipine capsules!)'],
        adultDosing: '12.5mg–25mg orally for gradual clinic BP lowering in non-ischemic hypertensive urgency (avoid precipitous drops in elderly cerebral perfusion).',
        contraindications: 'Angioedema history, bilateral renal artery stenosis, acute stroke (do not acutely lower BP unless > 220/120 mmHg), hyperkalemia.'
      }
    ]
  },
  {
    key: 'antidiabetics',
    title: 'Antidiabetics & Glycemic Control',
    subtitle: 'Metformin, Sulfonylureas, DPP-4i, SGLT2i & Basal Insulins',
    specialties: ['surgery'],
    isQuickChip: true,
    chipLabel: 'Antidiabetics',
    keywords: [
      'antidiabetics', 'diabetes', 'diabetic', 'sugar', 'blood sugar', 'glucose',
      'insulin', 'metformin', 'glucophage', 'amaryl', 'diamicron', 'janumet', 'forxiga', 'diabetis'
    ],
    medicines: [
      {
        id: 'lib-glucophage',
        brandName: 'Glucophage (500mg, 1000mg / XR)',
        activeIngredient: 'Metformin Hydrochloride',
        subGroup: 'Biguanides (First-Line)',
        forms: ['Tablets', 'SR Tablets'],
        strengths: '500mg, 850mg, 1000mg Standard & Glucophage XR 500mg / 1000mg Extended-Release',
        alternatives: ['Cidophage 500mg / 850mg / 1000mg Retard', 'Mepha-Gluco', 'Amophage 1000mg', 'Dialon 500mg'],
        adultDosing: '500mg–1000mg twice daily WITH or immediately after meals (XR taken once daily with evening meal to minimize GI upset).',
        contraindications: 'CONTRAINDICATED if eGFR < 30 mL/min (avoid initiation if eGFR 30–45). Hold 48 hours around IV iodinated contrast or major general anesthesia surgery (lactic acidosis risk). Check Vitamin B12 annually.'
      },
      {
        id: 'lib-diamicron',
        brandName: 'Diamicron MR (60mg, 30mg)',
        activeIngredient: 'Gliclazide Modified-Release',
        subGroup: 'Sulfonylureas (Lowest Hypoglycemia Risk in Class)',
        forms: ['SR Tablets'],
        strengths: '60mg Scored MR Tablets, 30mg MR Tablets',
        alternatives: ['Gliclazide 60mg MR', 'Diacronal MR 60mg', 'Amaryl 1mg / 2mg / 3mg (Glimepiride)'],
        adultDosing: '30mg–120mg (half to 2 tablets of 60mg MR) ONCE daily AT BREAKFAST. Hold on morning of NPO surgery!',
        contraindications: 'Type 1 diabetes/DKA, severe renal or hepatic failure, NPO/fasting without meal (hypoglycemia risk in elderly — prefer DPP-4i/SGLT2i if frail). Avoid Miconazole (Daktarin Oral Gel — severe hypoglycemia!).'
      },
      {
        id: 'lib-amaryl',
        brandName: 'Amaryl (1mg, 2mg, 3mg, 4mg)',
        activeIngredient: 'Glimepiride',
        subGroup: 'Sulfonylureas',
        forms: ['Tablets'],
        strengths: '1mg, 2mg, 3mg, 4mg Scored Tablets',
        alternatives: ['Dolcyl 1mg / 2mg / 3mg', 'Glimadel 2mg / 3mg', 'Glempid 2mg', 'Diamicron MR 60mg (safer in elderly)'],
        adultDosing: '1mg–4mg orally once daily immediately before or during first main breakfast meal. Omit dose if patient is NPO.',
        contraindications: 'Hypoglycemia risk in seniors > 65 yrs, skipped meals, and CKD. Contraindicated in severe hepatic/renal dysfunction and DKA.'
      },
      {
        id: 'lib-janumet',
        brandName: 'Janumet (50/500mg, 50/1000mg)',
        activeIngredient: 'Sitagliptin + Metformin',
        subGroup: 'DPP-4 Inhibitor + Metformin Combinations',
        forms: ['Tablets'],
        strengths: '50mg/500mg & 50mg/1000mg Film-Coated Tablets (Januvia 100mg = pure Sitagliptin)',
        alternatives: ['Galvus Met 50/850mg & 50/1000mg (Vildagliptin + Metformin)', 'Gliptus Plus 50/1000mg', 'Janaglip Plus 50/1000mg', 'Trajenta 5mg (Linagliptin — safe at ANY renal eGFR!)'],
        adultDosing: '1 tablet twice daily with morning and evening meals (zero intrinsic hypoglycemia risk).',
        contraindications: 'History of acute pancreatitis, eGFR < 30 mL/min (for full-dose Metformin component; if renal failure is present, use Trajenta 5mg once daily alone — no renal adjustment needed).'
      },
      {
        id: 'lib-forxiga',
        brandName: 'Forxiga (10mg)',
        activeIngredient: 'Dapagliflozin',
        subGroup: 'SGLT2 Inhibitors (Cardio-Renal Protective)',
        forms: ['Tablets'],
        strengths: '10mg & 5mg Tablets (Xigduo XR combines Dapagliflozin + Metformin)',
        alternatives: ['Jardiance 10mg / 25mg (Empagliflozin)', 'Diglifloz 10mg', 'Forflozin 10mg', 'Gliflozin 10mg'],
        adultDosing: '10mg orally once daily at any time. SURGICAL RULE: Hold SGLT2 inhibitors 3 DAYS BEFORE elective major surgery (risk of euglycemic DKA!).',
        contraindications: 'DERMATOLOGY & SURGERY NOTE: Predisposes to genital mycotic infections (candidal balanitis/vulvovaginitis) and rare Fournier perineal necrotizing fasciitis! Hold during acute dehydration, fasting, or surgery.'
      },
      {
        id: 'lib-lantus',
        brandName: 'Lantus SoloStar (100 IU/ml Pen)',
        activeIngredient: 'Insulin Glargine (Long-Acting Basal)',
        subGroup: 'Basal Insulins',
        forms: ['SC Pen'],
        strengths: '100 IU/ml Pre-filled SoloStar Pen (3ml); Toujeo 300 IU/ml also available',
        alternatives: ['Toujeo SoloStar', 'Tresiba FlexTouch (Insulin Degludec)', 'Basaglar KwikPen', 'glargine-EVA'],
        adultDosing: 'Subcutaneously ONCE daily at the same time every day (individualized units). Perioperative NPO morning: commonly administer 75–80% of usual evening/basal dose while monitoring capillary BG every 4 hours.',
        contraindications: 'NEVER administer Lantus intravenously! Rotate SC injection sites to prevent lipohypertrophy.'
      }
    ]
  },
  {
    key: 'muscle-relaxants',
    title: 'Muscle Relaxants',
    subtitle: 'Skeletal Muscle Spasmolytics & Analgesic-Relaxant Combinations',
    specialties: ['surgery'],
    isQuickChip: true,
    chipLabel: 'Muscle Relaxants',
    keywords: [
      'muscle relaxants', 'muscle', 'spasm', 'back pain', 'neck pain', 'lumbago', 'cramp',
      'torticollis', 'myolgin', 'dimra', 'sirdalud', 'multi relax', 'baclofen', 'relaxant'
    ],
    medicines: [
      {
        id: 'lib-myolgin',
        brandName: 'Myolgin Capsules',
        activeIngredient: 'Chlorzoxazone 250mg + Paracetamol 300mg',
        subGroup: 'NSAID-Free Analgesic + Muscle Relaxant',
        forms: ['Capsules'],
        strengths: '250mg / 300mg Hard Gelatin Capsules',
        alternatives: ['Relax Capsules', 'Parafon Capsules', 'Myofen Capsules (contains Ibuprofen 200mg + Chlorzoxazone 250mg)'],
        adultDosing: '1–2 capsules orally 3 times daily after meals (safe stomach/renal profile vs NSAID combinations, though mildly sedating).',
        contraindications: 'Hepatic dysfunction (chlorzoxazone rare hepatotoxicity — avoid in liver disease). Causes drowsiness/dizziness: warn elderly patients against falls at night.'
      },
      {
        id: 'lib-dimra',
        brandName: 'Dimra Tablets',
        activeIngredient: 'Methocarbamol 500mg + Diclofenac Potassium 50mg',
        subGroup: 'Potent Muscle Relaxant + NSAID Combinations',
        forms: ['Tablets'],
        strengths: '500mg / 50mg Film-Coated Tablets',
        alternatives: ['Mark Fast Capsules (Chlorzoxazone + Ibuprofen)', 'Myofen Capsules', 'Icy Hot / Deep Freeze Gel (topical)'],
        adultDosing: '1 tablet orally 2–3 times daily strictly after meals for acute musculoskeletal spasm (3–5 days).',
        contraindications: 'Contains Diclofenac 50mg: contraindicated in peptic ulcer, CKD, heart failure, ischemic heart disease, and anticoagulants. Sedating in elderly.'
      },
      {
        id: 'lib-sirdalud',
        brandName: 'Sirdalud (2mg, 4mg)',
        activeIngredient: 'Tizanidine Hydrochloride',
        subGroup: 'Central Alpha-2 Agonist Spasmolytics',
        forms: ['Tablets'],
        strengths: '2mg & 4mg Scored Tablets',
        alternatives: ['Smudalud 2mg / 4mg', 'Tizanidine 2mg'],
        adultDosing: 'Start low in seniors: 2mg orally at bedtime (may gradually titrate to 2mg 2–3 times daily if tolerated).',
        contraindications: 'STRICTLY CONTRAINDICATED with Ciprofloxacin (Ciprofar) — causes 10-fold spike in Tizanidine levels with severe hypotension and somnolence! Also avoid in hepatic impairment.'
      },
      {
        id: 'lib-multirelax',
        brandName: 'Multi-Relax (5mg, 10mg)',
        activeIngredient: 'Cyclobenzaprine Hydrochloride',
        subGroup: 'Centrally Acting Muscle Relaxants',
        forms: ['Tablets'],
        strengths: '5mg & 10mg Film-Coated Tablets',
        alternatives: ['Moveasy 5mg / 10mg', 'Cycloflex 5mg'],
        adultDosing: '5mg orally once at bedtime (or 5mg twice daily; avoid 10mg TID in patients over 60).',
        contraindications: 'Structurally tricyclic (anticholinergic): AVOID in arrhythmias, recent MI, heart failure, hyperthyroidism, narrow-angle glaucoma, urinary retention/BPH, and MAOIs.'
      },
      {
        id: 'lib-mylobac',
        brandName: 'Mylobac / Baclofen (10mg, 25mg)',
        activeIngredient: 'Baclofen',
        subGroup: 'GABA-B Agonist Antispastics & Hiccup Therapy',
        forms: ['Tablets'],
        strengths: '10mg & 25mg Scored Tablets',
        alternatives: ['Baclofen-B.E. 10mg / 25mg', 'Lioresal 10mg / 25mg'],
        adultDosing: 'Start 5mg (half a 10mg tablet) 2–3 times daily with food; titrate slowly. Useful in neurogenic spasticity and intractable postoperative hiccups.',
        contraindications: 'RENALLY EXCRETED: High toxicity/encephalopathy risk in CKD or dialysis patients! Never discontinue chronic Baclofen abruptly (withdrawal seizures/hallucinations).'
      },
      {
        id: 'lib-methorelax',
        brandName: 'Methorelax (500mg)',
        activeIngredient: 'Methocarbamol (Pure, NSAID-Free)',
        subGroup: 'Pure Central Muscle Relaxants',
        forms: ['Tablets'],
        strengths: '500mg Tablets',
        alternatives: ['Robaxin 500mg', 'Myolgin (with Paracetamol)'],
        adultDosing: '500mg–1000mg (1–2 tablets) 3 times daily for acute painful muscle spasm.',
        contraindications: 'Drowsiness and lightheadedness in older adults; myasthenia gravis.'
      }
    ]
  },
  {
    key: 'vitamins-supplements',
    title: 'Vitamins, Iron & Supplements',
    subtitle: 'Neurotropic B-Complex, Iron/Lactoferrin, Calcium, Vitamin D3 & Capillary Support',
    specialties: ['surgery', 'dermatology'],
    isQuickChip: true,
    chipLabel: 'Vitamins & Supplements',
    keywords: [
      'vitamins', 'supplements', 'vitamin', 'b12', 'neuropathy', 'nerves', 'iron',
      'anemia', 'calcium', 'vitamin d', 'hair loss', 'zinc', 'vitamin c', 'milga',
      'neuroton', 'feroglobin', 'pravotin', 'osteocare', 'tonic'
    ],
    medicines: [
      {
        id: 'lib-milga',
        brandName: 'Milga Advance / Milga Tablets',
        activeIngredient: 'Benfotiamine (Fat-Soluble B1) + Vitamin B6 + Vitamin B12',
        subGroup: 'Neurotropic Vitamin B-Complex (Neuropathy)',
        forms: ['Tablets'],
        strengths: 'Milga (40mg/60mg/250mcg) & Milga Advance (300mg Benfotiamine + 100mg B6 + 500mcg B12)',
        alternatives: ['Neuroton Tablets / Ampoules', 'Neurobion Tablets / Ampoules', 'Thiotacid Compound (Alpha-Lipoic Acid + B1/B12)', 'Methycobal 500mcg (Methylcobalamin)'],
        adultDosing: '1 tablet orally 1–3 times daily after meals (Milga Advance: 1 tablet once daily) for diabetic/peripheral neuropathy, herpes zoster neuralgia, or Metformin B12 depletion.',
        contraindications: 'Well tolerated. Avoid mega-dose Vitamin B6 (> 200mg/day) continuously for many months (paradoxical sensory neuropathy).'
      },
      {
        id: 'lib-neuroton',
        brandName: 'Neuroton Tablets / IM Ampoules',
        activeIngredient: 'Vitamins B1 + B2 + B6 + B12 + Folic Acid',
        subGroup: 'Parenteral & Oral B-Complex',
        forms: ['Tablets', 'IM Ampoule'],
        strengths: 'Film-Coated Tablets & 2ml Deep IM Ampoules',
        alternatives: ['Neurobion Ampoules / Tab', 'Becozyme Ampoules', 'Betolvex 1mg Long-Acting IM Ampoule', 'Depovit B12 Ampoule'],
        adultDosing: 'IM: 1 ampoule deep intragluteally 2–3 times per week in acute neuritis/deficiency, then 1 oral tablet 1–2 times daily.',
        contraindications: 'IM ampoules contain lidocaine/benzyl alcohol — administer strictly deep IM (never IV). Caution with IM injections in anticoagulated patients (gluteal hematoma — use sublingual/oral Methylcobalamin instead!).'
      },
      {
        id: 'lib-pravotin',
        brandName: 'Pravotin (100mg Sachets)',
        activeIngredient: 'Lactoferrin 100mg',
        subGroup: 'GI-Friendly Iron Absorption & Anemia Support',
        forms: ['Sachets'],
        strengths: '100mg Oral Powder Sachets (14 or 30 Sachets)',
        alternatives: ['Sansofer', 'Feroglobin B12 Capsules', 'Pharafero 27 Plus', 'Ferosac IV Ampoules (Iron Sucrose — parenteral)'],
        adultDosing: '1 sachet dissolved in half a cup of water or juice 1–2 times daily before meals. Causes NO constipation or gastritis in elderly surgical patients.',
        contraindications: 'Cow milk protein allergy or hemochromatosis / iron overload syndromes.'
      },
      {
        id: 'lib-feroglobin',
        brandName: 'Feroglobin B12 Capsules',
        activeIngredient: 'Gentle Iron (24mg) + Zinc + Copper + Folic Acid + Vitamin B12',
        subGroup: 'Hematinics & Hair/Nail Nutrition',
        forms: ['Capsules', 'Syrup'],
        strengths: 'Slow-Release Capsules (30 Caps) & Liquid Syrup',
        alternatives: ['Haemoton Capsules', 'Ferrotron Capsules (Chelated Iron — very gentle)', 'Pantogar / Hairtone Capsules (specifically for telogen effluvium hair loss)'],
        adultDosing: '1 capsule once daily after the main meal with a glass of water (avoid tea/coffee/calcium within 2 hours).',
        contraindications: 'Hemochromatosis, hemosiderosis, non-iron-deficiency anemias (e.g., Thalassemia trait). Darkening of stools is benign — distinguish from melena.'
      },
      {
        id: 'lib-osteocare',
        brandName: 'Osteocare Tablets',
        activeIngredient: 'Calcium Carbonate (400mg Ca) + Magnesium + Zinc + Vitamin D3',
        subGroup: 'Bone Health & Calcium/Magnesium Support',
        forms: ['Tablets', 'Suspension'],
        strengths: '30 Tablets Pack & 120ml Liquid',
        alternatives: ['Calcid / Calci-Max', 'Calcimate', 'Cal-Mag Tablets'],
        adultDosing: '1–2 tablets daily with main meals and a full glass of water.',
        contraindications: 'Hypercalcemia, hypercalciuria, calcium renal stones. Separate by at least 2–3 hours from Ciprofar, Tavanic, Tetracyclines, Iron, and Eltroxin (Levothyroxine).'
      },
      {
        id: 'lib-sansod3',
        brandName: 'Sanso D3 / Ossofortin (Vitamin D3)',
        activeIngredient: 'Cholecalciferol (Vitamin D3)',
        subGroup: 'Vitamin D Replacement',
        forms: ['Tablets', 'Drops'],
        strengths: 'Sanso D3 10,000 IU Tablets; Vidrop Oral Drops (2800 IU/ml); Devarol-S 200,000 IU IM Amp',
        alternatives: ['Limitless Ossofortin 5,000 IU / 10,000 IU', 'Davalindi 1,000 IU', 'Vidrop Drops', 'One-Alpha 0.25mcg / 1mcg (Alfacalcidol — for CKD patients!)'],
        adultDosing: 'Deficiency loading: 10,000 IU 2–3 times weekly (or 50,000 IU once weekly) for 8 weeks after a fatty meal, then maintenance 1,000–2,000 IU daily. (Use One-Alpha in advanced CKD).',
        contraindications: 'Hypercalcemia, sarcoidosis, Vitamin D toxicity, nephrolithiasis.'
      },
      {
        id: 'lib-rutac',
        brandName: 'Ruta C 60 / Vitacid C 1g',
        activeIngredient: 'Rutin 60mg + Vitamin C (Ascorbic Acid) 160mg / 1000mg',
        subGroup: 'Capillary Fragility, Purpura & Wound Collagen Support',
        forms: ['Tablets', 'Effervescent'],
        strengths: 'Ruta C 60 Coated Tablets; Vitacid C 1000mg Effervescent Tablets; C-Retard 500mg Caps',
        alternatives: ['C-Retard 500mg SR Capsules', 'Cevamol Effervescent', 'Daflon 500mg'],
        adultDosing: 'Ruta C 60: 1–2 tablets 3 times daily for senile purpura, easy bruising, epistaxis, or post-surgical wound collagen healing. C-Retard 500mg: 1 capsule 1–2 times daily.',
        contraindications: 'High-dose Vitamin C (> 1g/day) should be avoided in history of calcium oxalate renal stones and G6PD deficiency.'
      }
    ]
  },
  {
    key: 'antispasmodics',
    title: 'Antispasmodics & GI Motility',
    subtitle: 'Smooth Muscle Antispasmodics for Biliary/Renal Colic, IBS & Abdominal Cramps',
    specialties: ['surgery'],
    isQuickChip: true,
    chipLabel: 'Antispasmodics',
    keywords: [
      'antispasmodics', 'spasm', 'colic', 'stomach cramps', 'abdominal pain', 'ibs',
      'colon', 'irritable bowel', 'buscopan', 'visceralgine', 'colona', 'coloverin', 'gastreg'
    ],
    medicines: [
      {
        id: 'lib-visceralgine',
        brandName: 'Visceralgine (50mg Tab / 5mg Ampoule)',
        activeIngredient: 'Tiemonium Methylsulphate',
        subGroup: 'Visceral Smooth Muscle Antispasmodics',
        forms: ['Tablets', 'IV/IM Ampoule', 'Syrup'],
        strengths: '50mg Coated Tablets, 5mg/2ml IV/IM Ampoule, 10mg/5ml Syrup',
        alternatives: ['Spasmofree 50mg Tab / 5mg Ampoule', 'Timogen 5mg Ampoule', 'Buscopan 10mg / 20mg Amp'],
        adultDosing: 'Oral: 1–2 tablets (50–100mg) 3 times daily. Acute Biliary/Renal/Intestinal Colic: 1 ampoule (5mg) IM or SLOW IV.',
        contraindications: 'SENIOR CAUTION (Anticholinergic effect): Contraindicated in prostatic hyperplasia (acute urinary retention in men > 60!) and narrow-angle glaucoma, tachycardia, or paralytic ileus.'
      },
      {
        id: 'lib-buscopan',
        brandName: 'Buscopan (10mg Tab / 20mg Ampoule)',
        activeIngredient: 'Hyoscine Butylbromide',
        subGroup: 'Antimuscarinic Antispasmodics',
        forms: ['Tablets', 'IV/IM Ampoule'],
        strengths: '10mg Coated Tablets, 20mg/1ml Ampoule (Buscopan Plus contains Paracetamol 500mg)',
        alternatives: ['Butacid', 'Nu-Spasm', 'Spasmocin'],
        adultDosing: 'Oral: 10mg–20mg 3 times daily. Acute Colic: 20mg IM or slow IV.',
        contraindications: 'AVOID or use extreme caution in elderly men with BPH/urinary retention, narrow-angle glaucoma, tachyarrhythmias, megacolon, mechanical GI obstruction, and myasthenia gravis.'
      },
      {
        id: 'lib-coloverin',
        brandName: 'Coloverin (135mg / SR 200mg / A / D)',
        activeIngredient: 'Mebeverine Hydrochloride (Pure — Non-Anticholinergic!)',
        subGroup: 'Direct Musculotropic GI Spasmolytics (Safe in BPH & Glaucoma!)',
        forms: ['Tablets', 'SR Capsules'],
        strengths: '135mg Plain Tablets, 200mg SR Capsules (Note: Coloverin-D adds Dimethicone; Coloverin-A adds Chlordiazepoxide)',
        alternatives: ['Duspatalin 135mg / Retard 200mg', 'Colospasmin Forte 135mg', 'Spasmotalin 135mg'],
        adultDosing: 'Plain Coloverin 135mg: 1 tablet 3 times daily 20 mins before meals (or Coloverin SR 200mg: 1 capsule twice daily). PREFERRED IN SENIORS WITH BPH OR GLAUCOMA!',
        contraindications: 'Plain Coloverin / Coloverin-D has NO anticholinergic side effects (safe in prostate enlargement and glaucoma!). Avoid Coloverin-A in seniors if possible due to sedating benzodiazepine (Chlordiazepoxide).'
      },
      {
        id: 'lib-colona',
        brandName: 'Colona Tablets',
        activeIngredient: 'Mebeverine 100mg + Sulpiride 25mg',
        subGroup: 'IBS & Stress-Related Functional Colonic Spasm',
        forms: ['Tablets'],
        strengths: '100mg / 25mg Film-Coated Tablets',
        alternatives: ['Coloverin D (non-sedating)', 'Gast-Reg 200mg', 'Dogmatil 50mg (pure Sulpiride)'],
        adultDosing: '1 tablet 3 times daily 20 minutes before meals for short courses.',
        contraindications: 'Contains Sulpiride: caution in Parkinson disease (extrapyramidal symptoms in elderly!), severe renal impairment, prolactin-dependent tumors, and pheochromocytoma.'
      },
      {
        id: 'lib-gastreg',
        brandName: 'Gast-Reg (100mg, 200mg)',
        activeIngredient: 'Trimebutine Maleate',
        subGroup: 'Enkephalinergic Bowel Motility Regulators',
        forms: ['Tablets', 'Suspension', 'Ampoule'],
        strengths: '100mg & 200mg Tablets, 24mg/5ml Suspension, 50mg/5ml Ampoule',
        alternatives: ['Tritone 100mg / 200mg', 'Debridat 200mg', 'Regulon'],
        adultDosing: '100mg–200mg orally 2–3 times daily before meals. Regulates both hypermotility (cramps/diarrhea) and hypomotility (bloating/postoperative ileus recovery) without anticholinergic urinary retention.',
        contraindications: 'Very safe in senior patients, BPH, and glaucoma. Avoid only in mechanical bowel perforation/obstruction.'
      },
      {
        id: 'lib-spasmomen',
        brandName: 'Spasmomen (40mg)',
        activeIngredient: 'Otilonium Bromide',
        subGroup: 'Colon-Selective Calcium Channel Antispasmodics',
        forms: ['Tablets'],
        strengths: '40mg Film-Coated Tablets',
        alternatives: ['Dicetel 50mg / 100mg (Pinaverium Bromide)', 'Coloverin SR 200mg', 'Eucarbon (herbal charcoal/senna)'],
        adultDosing: '1 tablet (40mg) 2–3 times daily 20 minutes before meals. Acts locally in colonic smooth muscle with < 3% systemic absorption.',
        contraindications: 'Minimal systemic absorption; caution only in severe glaucoma or pyloric/intestinal obstruction.'
      }
    ]
  },
  {
    key: 'hemorrhoids-phlebotonics',
    title: 'Hemorrhoids, Fissure & Phlebotonics',
    subtitle: 'Micronized Diosmin, Proctological Creams/Suppositories & Venotonics',
    specialties: ['surgery'],
    isQuickChip: true,
    chipLabel: 'Hemorrhoids & Venotonics',
    keywords: [
      'hemorrhoids', 'piles', 'fissure', 'anal', 'proctology', 'varicose veins', 'edema',
      'venous', 'daflon', 'proctoglyvenol', 'facto', 'sediproct', 'reparyl', 'bleeding piles'
    ],
    medicines: [
      {
        id: 'lib-daflon',
        brandName: 'Daflon (500mg, 1000mg)',
        activeIngredient: 'Micronized Purified Flavonoid Fraction (Diosmin + Hesperidin)',
        subGroup: 'Systemic Venotonics & Capillary Protectives',
        forms: ['Tablets'],
        strengths: '500mg & 1000mg Film-Coated Tablets',
        alternatives: ['Diosed 500mg / 1000mg', 'Dioven 500mg', 'Vasotal 500mg', 'Difrarel'],
        adultDosing: 'Acute Hemorrhoidal Attack: 3000mg/day (two 500mg tabs TID or one 1000mg tab TID) for 4 days, then 2000mg/day for 3 days with meals. Chronic Venous Insufficiency / Lymphedema: 1000mg once daily.',
        contraindications: 'Very safe in seniors, hypertension, diabetes, and anticoagulant users. Take with meals to avoid mild dyspepsia.'
      },
      {
        id: 'lib-proctoglyvenol',
        brandName: 'Proctoglyvenol Cream / Suppositories',
        activeIngredient: 'Tribenoside + Lidocaine (Steroid-Free!)',
        subGroup: 'Steroid-Free Local Anesthetic + Venotonic Proctologicals',
        forms: ['Cream', 'Suppositories'],
        strengths: '30g Rectal Cream (5% / 2%) & Suppositories (400mg / 40mg)',
        alternatives: ['Proctan Ointment / Supp', 'Facto Ointment / Supp (steroid-free Policresulen + Cinchocaine)', 'Sediproct (contains steroid)'],
        adultDosing: '1 suppository or rectal cream application twice daily (morning and evening after defecation/warm sitz bath) until acute symptoms subside, then once daily.',
        contraindications: 'Steroid-free (no mucosal atrophy). Caution in severe hepatic disease or amide local anesthetic allergy.'
      },
      {
        id: 'lib-facto',
        brandName: 'Facto Ointment / Suppositories',
        activeIngredient: 'Policresulen + Cinchocaine Hydrochloride',
        subGroup: 'Hemostatic/Astringent + Local Anesthetic Proctologicals',
        forms: ['Ointment', 'Suppositories'],
        strengths: '30g Ointment with rectal applicator & Suppositories',
        alternatives: ['Proctoglyvenol', 'Neo-Healar Ointment / Supp (herbal lupinus/aloe)'],
        adultDosing: 'Apply ointment 2–3 times daily or insert 1 suppository 2 times daily after bowel movement for bleeding internal hemorrhoids or mucosal oozing.',
        contraindications: 'Hypersensitivity to cinchocaine.'
      },
      {
        id: 'lib-sediproct',
        brandName: 'Sediproct Cream / Suppositories',
        activeIngredient: 'Hydrocortisone + Cinchocaine + Framycetin + Esculoside',
        subGroup: 'Steroid-Containing Anti-Inflammatory Proctologicals',
        forms: ['Cream', 'Suppositories'],
        strengths: '20g Rectal Cream & Suppositories',
        alternatives: ['Proctosedyl', 'Xyloproct'],
        adultDosing: 'Apply cream or 1 suppository twice daily for SHORT-TERM acute inflamed/thrombosed hemorrhoids or pruritus ani (maximum 7 days).',
        contraindications: 'Contains Hydrocortisone: DO NOT use longer than 7 days (perianal skin atrophy/fungal superinfection) and avoid in perianal tuberculosis, herpes, or fungal infection.'
      },
      {
        id: 'lib-gtn-rectal',
        brandName: 'GTN 0.2% Rectal Ointment (Diltiazem / Nitroglycerin)',
        activeIngredient: 'Glyceryl Trinitrate 0.2%',
        subGroup: 'Chemical Sphincterotomy for Anal Fissure',
        forms: ['Ointment'],
        strengths: '0.2% Rectal Ointment (30g Tube)',
        alternatives: ['Rectogesic 0.4%', 'Compounded Nifedipine 0.3% / Diltiazem 2% Gel (headache-free sphincter relaxant)'],
        adultDosing: 'Apply a small pea-sized dab (approx. 1–1.5 cm strip using gloved finger) just inside the anal canal 2–3 times daily for 6–8 weeks alongside Duphalac stool softener.',
        contraindications: 'STRICTLY CONTRAINDICATED within 24–48h of Sildenafil/Tadalafil (Viagra/Cialis — fatal hypotension!), severe hypotension, anemia, or raised intracranial pressure. Transient nitrate headache is common.'
      },
      {
        id: 'lib-reparyl',
        brandName: 'Reparyl Gel N / Reparyl Dragees (20mg)',
        activeIngredient: 'Escin (Gel adds Diethylamine Salicylate)',
        subGroup: 'Anti-Edematous & Post-Traumatic Hematoma / Thrombophlebitis',
        forms: ['Gel', 'Tablets'],
        strengths: '40g Topical Gel & 20mg Gastro-Resistant Dragees',
        alternatives: ['Hemoclar Cream (Pentosan Polysulfate — great for IV cannula phlebitis/bruising)', 'Hirudoid Cream', 'Alphintern Tablets'],
        adultDosing: 'Gel: Spread thinly (do not rub vigorously over superficial thrombophlebitis) 2–3 times daily over bruises, sprains, or IV phlebitis. Oral: 1–2 dragees TID after meals.',
        contraindications: 'Do not apply gel to open wounds, ulcers, mucous membranes, or irradiated skin. Avoid oral Reparyl in renal insufficiency.'
      }
    ]
  },
  {
    key: 'local-anesthetics',
    title: 'Local Anesthetics (Clinic Procedures)',
    subtitle: 'Injectable Lidocaine, Bupivacaine & Topical Numbing Creams/Sprays',
    specialties: ['surgery', 'dermatology'],
    isQuickChip: true,
    chipLabel: 'Local Anesthetics',
    keywords: [
      'local anesthetics', 'anesthetic', 'numbing', 'lidocaine', 'xylocaine', 'pridocaine',
      'emla', 'biopsy', 'suture', 'cautery', 'minor surgery', 'infiltration', 'marcaine'
    ],
    medicines: [
      {
        id: 'lib-xylocaine-vial',
        brandName: 'Xylocaine / Lidocaine 2% Vial (Plain)',
        activeIngredient: 'Lidocaine Hydrochloride 2% (20mg/ml — Adrenaline-Free)',
        subGroup: 'Injectable Amide Local Anesthetics',
        forms: ['Vial'],
        strengths: '2% Multi-Dose Vial (50ml — 20mg/ml)',
        alternatives: ['Debocaine 2% Vial (Al-Debeiky — standard in Egypt)', 'Lignocaine 2% Vial'],
        adultDosing: 'Local infiltration for suturing, abscess drainage, skin biopsy, or digital ring block. Maximum plain dose: 4.5 mg/kg (max ~300mg = 15ml of 2% plain solution in a 70kg adult). Always aspirate before injecting!',
        contraindications: 'Amide anesthetic allergy, severe sinoatrial/AV heart block without pacemaker. Reduce max total dose by 30% in frail elderly or severe liver failure.'
      },
      {
        id: 'lib-lidocaine-adrenaline',
        brandName: 'Lidocaine 2% + Epinephrine (1:100,000 / 1:200,000)',
        activeIngredient: 'Lidocaine HCl + Epinephrine (Adrenaline)',
        subGroup: 'Hemostatic Injectable Local Anesthetics',
        forms: ['Vial', 'Ampoule'],
        strengths: '2% Vial / Dental-Surgical Cartridges (1.8ml)',
        alternatives: ['Articaine / Septanest', 'Xylocaine with Adrenaline'],
        adultDosing: 'Local infiltration for vascular scalp/trunk excisions (prolongs anesthesia to 2–3 hours and reduces oozing; max 7 mg/kg up to 500mg).',
        contraindications: 'CLASSIC SURGICAL RULE: Avoid epinephrine in end-arterial ischemia, unstable angina, uncontrolled arrhythmias, severe hypertension, hyperthyroidism, and tricyclic antidepressants. Always aspirate to prevent IV injection!'
      },
      {
        id: 'lib-pridocaine',
        brandName: 'Pridocaine Cream (Lidocaine 2.5% + Prilocaine 2.5%)',
        activeIngredient: 'Eutectic Mixture of Lidocaine 2.5% + Prilocaine 2.5%',
        subGroup: 'Topical Intact-Skin Surface Anesthetics (Dermatology)',
        forms: ['Cream'],
        strengths: '5% Total Cream (15g & 30g Tubes)',
        alternatives: ['Emla 5% Cream', 'Lidopril Cream', 'Lignopril Cream'],
        adultDosing: 'Apply a thick layer (1.5–2g per 10 cm2) under occlusive plastic wrap 45–60 minutes BEFORE electrocautery, curettage, laser, cryotherapy, or minor dermal procedures; wipe clean before antiseptic.',
        contraindications: 'G6PD deficiency or congenital methemoglobinemia (prilocaine metabolite). Do not apply over very large areas (> 300 cm2) or open ulcers (systemic CNS/cardiac toxicity).'
      },
      {
        id: 'lib-lidocaine-gel-spray',
        brandName: 'Lignocaine 2% Jelly / Lidocaine 10% Spray',
        activeIngredient: 'Lidocaine Hydrochloride',
        subGroup: 'Mucosal, Catheterization & Proctoscopy Anesthetics',
        forms: ['Gel', 'Spray'],
        strengths: '2% Sterile Urethral/Mucosal Gel (30g), 10% Metered Topical Pump Spray (10mg/puff)',
        alternatives: ['Xylocaine 2% Jelly', 'Xylocaine 10% Pump Spray', 'BBC Spray (oropharyngeal)'],
        adultDosing: '2% Sterile Gel: Instill 5–10ml gently 5 minutes before urinary catheterization or proctoscopy/anoscopy. 10% Spray: 1–3 puffs onto mucosal/wound surface (max 20 puffs).',
        contraindications: 'Rapidly absorbed across inflamed/traumatized urethra or mucosa — never exceed maximum dose in elderly cardiac patients.'
      },
      {
        id: 'lib-marcaine',
        brandName: 'Marcaine / Sunny-pivacaine (0.5% Vial)',
        activeIngredient: 'Bupivacaine Hydrochloride 0.5% (5mg/ml)',
        subGroup: 'Long-Acting Injectable Local Anesthetics',
        forms: ['Vial'],
        strengths: '0.5% Sterile Vial (20ml — 5mg/ml)',
        alternatives: ['Bupivacaine 0.5% Vial', 'Chirocaine (Levobupivacaine)'],
        adultDosing: 'Long-acting post-operative surgical wound infiltration or hernia nerve block (4–8 hours analgesia). Maximum dose: 2 mg/kg (max 150mg = 30ml of 0.5%).',
        contraindications: 'HIGH CARDIOTOXICITY IF INJECTED INTRAVENOUSLY: Meticulous aspiration before every injection is mandatory!'
      },
      {
        id: 'lib-ethyl-chloride',
        brandName: 'Ethyl Chloride Vapocoolant Spray',
        activeIngredient: 'Chloroethane Rapid Skin Refrigerant',
        subGroup: 'Instant Cryo-Numbing Sprays (Quick Abscess / Injection)',
        forms: ['Spray'],
        strengths: '100ml Aerosol Can',
        alternatives: ['Cryo-Spray', 'Pridocaine Cream'],
        adultDosing: 'Hold 10–15 cm from antiseptic-prepared skin and spray for 3–5 seconds just until a white frost film appears, then immediately incise/puncture.',
        contraindications: 'HIGHLY FLAMMABLE — NEVER use immediately prior to electrocautery / diathermy! Do not spray > 7 seconds (frostbite/hypopigmentation risk) or near eyes/poorly perfused diabetic toes.'
      }
    ]
  },
  {
    key: 'oral-antifungals-antiparasitics',
    title: 'Oral Antifungals & Scabicides',
    subtitle: 'Systemic Fluconazole, Itraconazole, Terbinafine, Ivermectin & Permethrin',
    specialties: ['dermatology'],
    isQuickChip: true,
    chipLabel: 'Oral Antifungals & Scabies',
    keywords: [
      'oral antifungals', 'fungus pills', 'onychomycosis', 'nail fungus', 'tinea capitis',
      'candida', 'scabies', 'lice', 'parasites', 'diflucan', 'flucoral', 'itrapex',
      'iverzine', 'ectomethrin', 'actinic'
    ],
    medicines: [
      {
        id: 'lib-flucoral',
        brandName: 'Diflucan / Flucoral (150mg Capsule)',
        activeIngredient: 'Fluconazole 150mg',
        subGroup: 'Systemic Triazole Antifungals',
        forms: ['Capsules'],
        strengths: '150mg Single/2-Cap Pack; 50mg Capsules also available',
        alternatives: ['Fungican 150mg', 'Treflucan 150mg', 'Amrizole / Diflucan'],
        adultDosing: 'Candidiasis: 150mg single oral dose. Extensive Tinea corporis/cruris or Pityriasis versicolor: 150mg–300mg once weekly for 2–4 weeks.',
        contraindications: 'MAJOR DRUG INTERACTIONS IN SENIORS: Strongly increases levels of Warfarin (bleeding!), Sulfonylureas (hypoglycemia!), Statins (rhabdomyolysis!), and prolongs QT interval. Halve maintenance dose if CrCl < 50 mL/min.'
      },
      {
        id: 'lib-itrapex',
        brandName: 'Itrapex / Sporanox (100mg Capsules)',
        activeIngredient: 'Itraconazole 100mg',
        subGroup: 'Broad-Spectrum Systemic Azoles (Pulse Therapy)',
        forms: ['Capsules'],
        strengths: '100mg Micropellet Capsules (4, 14, or 15 Caps)',
        alternatives: ['Itranox 100mg', 'Funganox 100mg', 'Itracon 100mg'],
        adultDosing: 'Take IMMEDIATELY AFTER A FULL MEAL (needs gastric acid — PPIs reduce absorption unless taken with acidic cola beverage). Onychomycosis Pulse: 200mg (2 caps) twice daily for 7 days/month (2 pulses fingernails, 3 pulses toenails).',
        contraindications: 'BLACK BOX: Contraindicated in Congestive Heart Failure (negative inotrope!), active liver disease, pregnancy, and with Simvastatin/Atorvastatin or Ivabradine. Check LFTs.'
      },
      {
        id: 'lib-lamisil-oral',
        brandName: 'Lamisil / Terbin (250mg Tablets)',
        activeIngredient: 'Terbinafine 250mg (Oral)',
        subGroup: 'Oral Fungicidal Allylamines (First-Line Dermatophyte Nail)',
        forms: ['Tablets'],
        strengths: '250mg Scored Tablets (14 Tablets Pack)',
        alternatives: ['Terbin 250mg Tablets', 'Fungibless 250mg', 'Lamifen 250mg'],
        adultDosing: '250mg tablet orally once daily: 2–4 weeks for extensive recalcitrant Tinea pedis/corporis, 6 weeks for fingernail onychomycosis, 12 weeks for toenail onychomycosis. Fewest cardiac/CYP3A4 drug interactions in seniors!',
        contraindications: 'Check baseline ALT/AST before starting! Contraindicated in chronic/active liver disease and CrCl < 50 mL/min. Rare reversible taste disturbance.'
      },
      {
        id: 'lib-iverzine',
        brandName: 'Iverzine (6mg Tablets)',
        activeIngredient: 'Ivermectin 6mg',
        subGroup: 'Oral Scabicides & Antiparasitics',
        forms: ['Tablets'],
        strengths: '6mg Scored Tablets (Pack of 8)',
        alternatives: ['Ivermec 6mg', 'Scabioral'],
        adultDosing: 'Scabies: 200 mcg/kg as a single dose (approx. one 6mg tablet per 30 kg body weight — e.g., 2 tablets for 60kg, 2.5–3 tablets for 75–90kg), REPEATED ONCE AFTER 7–14 DAYS (mandatory 2nd dose as it is not ovicidal!). Treat all household contacts simultaneously.',
        contraindications: 'Pregnancy, lactation, children < 15 kg, CNS blood-brain barrier disorders.'
      },
      {
        id: 'lib-ectomethrin',
        brandName: 'Acticin / Ectomethrin (5% Cream / Lotion)',
        activeIngredient: 'Permethrin 5%',
        subGroup: 'First-Line Topical Scabicides',
        forms: ['Cream', 'Lotion'],
        strengths: '5% Dermal Cream / Lotion (60ml)',
        alternatives: ['Scabimethrin 5% Cream', 'Benzanil 25% Lotion (Benzyl Benzoate — more irritating)', 'Eurax Cream (Crotamiton — anti-itch post-scabies)'],
        adultDosing: 'Apply thoroughly from neck down to soles of feet (including under fingernails, interdigital webs, umbilicus, and gluteal cleft) on cool dry skin at night; wash off after 8–14 hours. Repeat once after 7 days. Wash bedding at 60 C.',
        contraindications: 'Safe in pregnancy, lactation, and elderly patients. Note: Post-scabetic pruritic nodules may persist 2–3 weeks after mite eradication (treat itch with Locoid/Betaderm + Telfast, not endless permethrin).'
      },
      {
        id: 'lib-bendax',
        brandName: 'Alzental / Bendax (200mg, 400mg)',
        activeIngredient: 'Albendazole',
        subGroup: 'Antihelmintics & Cutaneous Larva Migrans',
        forms: ['Tablets', 'Suspension'],
        strengths: '200mg Chewable/Film Tablets, 400mg Suspension',
        alternatives: ['Zentel 200mg', 'Vermizole 200mg', 'Antiver (Mebendazole)'],
        adultDosing: '400mg once daily with a fatty meal for 3 days (Cutaneous larva migrans or intestinal nematodes; single 400mg repeated in 2 weeks for Enterobius pinworm).',
        contraindications: 'STRICTLY CONTRAINDICATED in pregnancy and severe liver disease.'
      }
    ]
  },
  {
    key: 'laxatives-bowel',
    title: 'Laxatives & Bowel Preparation',
    subtitle: 'Osmotic Stool Softeners, Bulk Fiber, Stimulant Laxatives & Enemas',
    specialties: ['surgery'],
    isQuickChip: false,
    chipLabel: 'Laxatives & Constipation',
    keywords: [
      'laxatives', 'constipation', 'stool softener', 'bowel', 'enema', 'duphalac',
      'lactulose', 'picolax', 'minalax', 'agiolax', 'glycerin', 'postop constipation'
    ],
    medicines: [
      {
        id: 'lib-duphalac',
        brandName: 'Duphalac / Lactulose Syrup',
        activeIngredient: 'Lactulose (667mg/ml)',
        subGroup: 'Osmotic Stool Softeners (Post-Proctology Gold Standard)',
        forms: ['Syrup'],
        strengths: '200ml & 300ml Oral Syrup Bottle',
        alternatives: ['Lactulose-EIPICO Syrup', 'Sedalac Syrup', 'Laxolac Syrup'],
        adultDosing: '15–30 ml (1–2 tablespoons) once or twice daily with plenty of water; titrate for 1 soft non-straining stool daily (essential post-hemorrhoidectomy, anal fissure, or inguinal hernia repair!).',
        contraindications: 'Complete intestinal obstruction, galactosemia. Safe in diabetes at standard constipation doses, CKD, cardiac disease, and hepatic encephalopathy.'
      },
      {
        id: 'lib-picolax',
        brandName: 'Picolax Oral Drops (7.5mg/ml)',
        activeIngredient: 'Sodium Picosulfate',
        subGroup: 'Gentle Overnight Colonic Stimulant Drops',
        forms: ['Drops'],
        strengths: '15ml Dropper Bottle (7.5mg/ml)',
        alternatives: ['Normalax Drops', 'Laxo Drops', 'Minalax Tablets'],
        adultDosing: '10–15 drops in half a glass of water at bedtime (produces bowel movement in 6–12 hours next morning). Easy drop-by-drop titration for senior patients.',
        contraindications: 'Acute surgical abdomen (appendicitis, bowel obstruction, acute inflammatory bowel disease), severe dehydration.'
      },
      {
        id: 'lib-agiolax',
        brandName: 'Agiolax Granules',
        activeIngredient: 'Plantago Ovata (Psyllium Seed/Husk) + Senna Pods',
        subGroup: 'Bulk-Forming Fiber + Mild Sennoside Granules',
        forms: ['Granules'],
        strengths: '100g & 250g Granules Container',
        alternatives: ['Fybogel Sachets (pure Ispaghula husk — stimulant-free)', 'Biolax Sachets'],
        adultDosing: '1 teaspoonful swallowed WHOLE (do not chew) with a FULL LARGE GLASS OF WATER (250ml) after the evening meal.',
        contraindications: 'MUST take with abundant fluids (esophageal/intestinal bolus obstruction risk in bedridden or dysphagic seniors!). Contraindicated in bowel stenosis/obstruction.'
      },
      {
        id: 'lib-minalax',
        brandName: 'Minalax Tablets',
        activeIngredient: 'Bisacodyl 5mg + Docusate Sodium 100mg',
        subGroup: 'Stimulant + Wetting Stool Softener Tablets',
        forms: ['Tablets'],
        strengths: 'Enteric-Coated Tablets',
        alternatives: ['Abilaxine Tablets / Supp', 'Dulcolax 5mg', 'Senna Lax Tablets'],
        adultDosing: '1–2 tablets swallowed whole at bedtime for short-term relief (do not take within 1 hour of milk or PPIs/antacids, which dissolve enteric coating prematurely and cause stomach cramps).',
        contraindications: 'Ileus, intestinal obstruction, acute surgical abdomen, chronic daily overuse (hypokalemia).'
      },
      {
        id: 'lib-glycerin-supp',
        brandName: 'Glycerin Adult Suppositories',
        activeIngredient: 'Glycerol (1.4g – 2.1g)',
        subGroup: 'Rapid Rectal Osmotic Lubricant Suppositories',
        forms: ['Suppositories'],
        strengths: 'Adult Size Rectal Suppositories (Pack of 10)',
        alternatives: ['Enema-Max / Phosphate Enema (caution in CKD!)'],
        adultDosing: 'Insert 1 moistened adult suppository rectally as needed; acts within 15–30 minutes for distal rectal fecal impaction without systemic absorption.',
        contraindications: 'Acute painful anal fissure or ulcerated bleeding hemorrhoids (local rectal irritation). Note: NEVER use sodium phosphate enemas in elderly CKD patients (severe hyperphosphatemia!).'
      },
      {
        id: 'lib-movicol',
        brandName: 'Movicol / Forlax Sachets',
        activeIngredient: 'Macrogol (Polyethylene Glycol 3350 / 4000)',
        subGroup: 'Iso-Osmotic Electrolyte-Safe Laxatives',
        forms: ['Sachets'],
        strengths: '13.8g / 10g Oral Powder Sachets',
        alternatives: ['Duphalac Syrup', 'Prudac 2mg (Prucalopride)'],
        adultDosing: '1–2 sachets daily dissolved in 125ml water. Zero gas/fermentation bloating compared to Lactulose; safest long-term laxative in seniors.',
        contraindications: 'Intestinal perforation or mechanical obstruction.'
      }
    ]
  },
  {
    key: 'antiemetics-vertigo',
    title: 'Antiemetics & Vertigo',
    subtitle: '5-HT3 Antagonists (Post-Op Nausea), B6 Combinations & Betahistine',
    specialties: ['surgery'],
    isQuickChip: false,
    chipLabel: 'Antiemetics & Nausea',
    keywords: [
      'antiemetics', 'nausea', 'vomiting', 'vomit', 'postop nausea', 'ponv', 'dizziness',
      'vertigo', 'zofran', 'danset', 'primperan', 'cortigen', 'betaserc'
    ],
    medicines: [
      {
        id: 'lib-danset',
        brandName: 'Zofran / Danset (4mg, 8mg Ampoule & Tab)',
        activeIngredient: 'Ondansetron',
        subGroup: '5-HT3 Receptor Antagonists (First-Line Post-Op Nausea)',
        forms: ['IV/IM Ampoule', 'Tablets', 'ODT Film'],
        strengths: '4mg/2ml & 8mg/4ml Ampoules, 4mg & 8mg Tablets / Oral Dissolving Films',
        alternatives: ['Emerest 4mg / 8mg Amp & ODT', 'Ondalenz 4mg / 8mg Oral Film', 'Granisetron / Kytril 1mg Amp'],
        adultDosing: '4mg–8mg slow IV, IM, or oral/sublingual film every 8–12 hours as needed. Does NOT cause extrapyramidal dystonia or Parkinsonism worsening in seniors!',
        contraindications: 'Congenital long QT syndrome; caution with co-administered QT-prolonging drugs. Causes mild constipation.'
      },
      {
        id: 'lib-primperan',
        brandName: 'Primperan (10mg Tab / 10mg Ampoule)',
        activeIngredient: 'Metoclopramide Hydrochloride',
        subGroup: 'Central Dopamine Antagonist Antiemetics / Prokinetics',
        forms: ['Tablets', 'IV/IM Ampoule'],
        strengths: '10mg Scored Tablets, 10mg/2ml Ampoule',
        alternatives: ['Meclopram', 'Danset 4mg (safer in elderly/Parkinsonism)'],
        adultDosing: '10mg orally, IM, or slow IV up to 3 times daily (maximum 5 days). Reduce to 5mg in frail seniors or renal impairment.',
        contraindications: 'CONTRAINDICATED in GI mechanical obstruction/perforation, recent GI anastomosis, Parkinson disease (causes severe rigidity/dystonia!), epilepsy, and pheochromocytoma.'
      },
      {
        id: 'lib-cortigen',
        brandName: 'Cortigen B6 Adult Ampoule',
        activeIngredient: 'Adrenal Cortex Extract + Pyridoxine (Vitamin B6)',
        subGroup: 'Supportive Clinic Antiemetics',
        forms: ['IV/IM Ampoule'],
        strengths: 'Adult Ampoule (Box of 3 or 6)',
        alternatives: ['Navoproxine Plus Tablets (Meclizine + B6)', 'Vomidoxine Tablets'],
        adultDosing: '1 adult ampoule IM or slow IV 1–2 times daily for mild gastroenteritis vomiting.',
        contraindications: 'Caution in uncontrolled severe hypertension or fluid retention.'
      },
      {
        id: 'lib-vomidoxine',
        brandName: 'Vomidoxine / Navoproxine Tablets',
        activeIngredient: 'Meclizine HCl 25mg + Pyridoxine (Vitamin B6) 50mg',
        subGroup: 'Vestibular / Motion Nausea & Antiemetics',
        forms: ['Tablets'],
        strengths: '25mg / 50mg Scored Tablets',
        alternatives: ['Dizirest B6 Tablets', 'Dramamine 50mg (Dimenhydrinate)'],
        adultDosing: '1 tablet 1–2 times daily for labyrinthine vertigo, motion sickness, or mild nausea.',
        contraindications: 'Anticholinergic drowsiness: caution with driving, glaucoma, and prostatic enlargement in elderly men.'
      },
      {
        id: 'lib-betaserc',
        brandName: 'Betaserc (16mg, 24mg)',
        activeIngredient: 'Betahistine Dihydrochloride',
        subGroup: 'Vestibular Vertigo & Meniere Syndrome',
        forms: ['Tablets'],
        strengths: '16mg & 24mg Scored Tablets',
        alternatives: ['Verserc 16mg / 24mg', 'Histitec 16mg / 24mg', 'Betasten 16mg / 24mg'],
        adultDosing: '16mg three times daily or 24mg twice daily WITH MEALS (non-sedating!).',
        contraindications: 'Pheochromocytoma; caution in active peptic ulcer disease (take strictly after food) and bronchial asthma.'
      },
      {
        id: 'lib-ganaton',
        brandName: 'Ganaton (50mg)',
        activeIngredient: 'Itopride Hydrochloride',
        subGroup: 'Cardiac-Safe & CNS-Safe Upper GI Prokinetics',
        forms: ['Tablets'],
        strengths: '50mg Film-Coated Tablets; Ganaton OD 150mg SR also available',
        alternatives: ['Itopride 50mg', 'Fluxopride 5mg (Mosapride)'],
        adultDosing: '50mg tablet 3 times daily before meals (or Ganaton OD 150mg once daily). Does NOT cross blood-brain barrier and does NOT prolong QT interval — ideal senior replacement for Motilium/Primperan!',
        contraindications: 'GI hemorrhage, mechanical obstruction, or perforation.'
      }
    ]
  },
  {
    key: 'systemic-corticosteroids',
    title: 'Systemic Corticosteroids (Oral & Injectable)',
    subtitle: 'Prednisolone, Dexamethasone, Betamethasone Depot & Hydrocortisone',
    specialties: ['dermatology', 'surgery'],
    isQuickChip: false,
    chipLabel: 'Systemic Corticosteroids',
    keywords: [
      'systemic corticosteroids', 'oral steroids', 'cortisone', 'prednisolone', 'dexamethasone',
      'solupred', 'hostacortin', 'diprofos', 'kenacort', 'intralesional', 'keloid', 'alopecia', 'anaphylaxis'
    ],
    medicines: [
      {
        id: 'lib-solupred',
        brandName: 'Solupred Orodispersible (20mg, 5mg)',
        activeIngredient: 'Prednisolone (as Sodium Metasulfobenzoate)',
        subGroup: 'Short/Intermediate-Acting Oral Corticosteroids',
        forms: ['Tablets'],
        strengths: '20mg & 5mg Orodispersible Tablets (Sodium-free formulation)',
        alternatives: ['Hostacortin-H 5mg (Prednisolone)', 'Xilone Syrup', 'Medrol 4mg / 16mg (Methylprednisolone)'],
        adultDosing: 'Administer as a SINGLE MORNING DOSE after breakfast (e.g., 20mg–40mg daily for acute severe contact dermatitis, drug eruption, or acute urticaria flare for 5–7 days; taper if used > 10–14 days). Co-prescribe PPI.',
        contraindications: 'Systemic fungal/untreated bacterial infections, active peptic ulcer, live vaccines. CLOSELY MONITOR blood glucose in diabetics and blood pressure in seniors!'
      },
      {
        id: 'lib-dexamethasone',
        brandName: 'Dexamethasone / Dexaglobe (8mg / 2ml Ampoule)',
        activeIngredient: 'Dexamethasone Sodium Phosphate',
        subGroup: 'Long-Acting Potent Parenteral Glucocorticoids',
        forms: ['IV/IM Ampoule'],
        strengths: '8mg / 2ml Ampoule',
        alternatives: ['Epidron 8mg/2ml Ampoule', 'Fortecortin 8mg/2ml Ampoule', ' Orazone'],
        adultDosing: '4mg–8mg IM or slow IV for acute severe allergic reaction, laryngeal/airway edema, or perioperative PONV/edema prophylaxis.',
        contraindications: 'Causes marked transient hyperglycemia for 24–48h in diabetic patients! Avoid in active untreated systemic infection or GI ulceration.'
      },
      {
        id: 'lib-diprofos',
        brandName: 'Diprofos / Betafos Suspension Ampoule',
        activeIngredient: 'Betamethasone Dipropionate 5mg + Betamethasone Sodium Phosphate 2mg',
        subGroup: 'Dual-Acting Depot & Intralesional Corticosteroids',
        forms: ['IM/Intralesional Amp'],
        strengths: '1ml Pre-filled / Glass Suspension Ampoule (5mg + 2mg / ml)',
        alternatives: ['Betafos 1ml Ampoule', 'Diprocel Ampoule', 'Kenacort-A 40mg/ml Vial (Triamcinolone Acetonide — standard for intralesional keloid/alopecia areata!)'],
        adultDosing: 'Deep gluteal IM (1ml) or diluted intralesional dermatology injection (keloids, hypertrophic scars, patchy alopecia areata). Shake well before drawing.',
        contraindications: 'NEVER INJECT INTRAVENOUSLY or subcutaneously into fat (causes deep lipoatrophy dimple)! Avoid repeated monthly IM depot steroid shots in seniors (osteoporosis, diabetes, hypertension, adrenal suppression, cataracts).'
      },
      {
        id: 'lib-kenacort',
        brandName: 'Kenacort-A (40mg / ml Vial)',
        activeIngredient: 'Triamcinolone Acetonide Suspension',
        subGroup: 'Intralesional Dermatology & Intra-Articular Steroid',
        forms: ['Vial'],
        strengths: '40mg / 1ml Sterile Aqueous Suspension Vial',
        alternatives: ['Epirelefan Vial', 'Diprofos Ampoule'],
        adultDosing: 'Dermatology Intralesional: Dilute with Normal Saline or Lidocaine 1–2% to 2.5–5 mg/ml for alopecia areata (or 10–40 mg/ml directly into thick keloids) every 4 weeks into dermis (not subcutis).',
        contraindications: 'NEVER administer IV! Risk of localized dermal atrophy and hypopigmentation if injected too superficially or undiluted on face/thin skin.'
      },
      {
        id: 'lib-solucortef',
        brandName: 'Solu-Cortef (100mg IV/IM Vial)',
        activeIngredient: 'Hydrocortisone Sodium Succinate',
        subGroup: 'Rapid Emergency Steroids & Perioperative Stress Dose',
        forms: ['IV/IM Vial'],
        strengths: '100mg Lyophilized Vial with Solvent',
        alternatives: ['Hydrocortisone-Roussel 100mg Vial', 'Solu-Medrol 500mg / 1g Vial (Methylprednisolone)'],
        adultDosing: 'Acute severe drug allergy / anaphylaxis adjunct / adrenal crisis / perioperative steroid stress cover: 100mg–200mg slow IV or IM.',
        contraindications: 'Mineralocorticoid fluid/sodium retention with repeated high doses in heart failure.'
      },
      {
        id: 'lib-hostacortin',
        brandName: 'Hostacortin-H (5mg Tablets)',
        activeIngredient: 'Prednisolone 5mg',
        subGroup: 'Precision Oral Steroid Tapering Tablets',
        forms: ['Tablets'],
        strengths: '5mg Scored Tablets',
        alternatives: ['Solupred 5mg / 20mg', 'Prednisolone 5mg'],
        adultDosing: 'Ideal 5mg scored unit for gradual step-down tapering (e.g., reducing by 5mg every 5–7 days after prolonged bullous pemphigoid, lichen planus, or vasculitis courses). Always take in the morning after food.',
        contraindications: 'Osteoporosis prophylaxis (Calcium + Vitamin D3) and PPI required if course > 2–3 weeks in patients over 60.'
      }
    ]
  },
  {
    key: 'lipids-statins',
    title: 'Lipid-Lowering & Statins',
    subtitle: 'Atorvastatin, Rosuvastatin, Ezetimibe & Fenofibrate',
    specialties: [],
    isQuickChip: false,
    chipLabel: 'Cholesterol / Statins',
    keywords: [
      'statins', 'cholesterol', 'lipids', 'triglycerides', 'hyperlipidemia', 'lipitor',
      'crestor', 'ator', 'ezetrol', 'lipanthyl'
    ],
    medicines: [
      {
        id: 'lib-ator',
        brandName: 'Lipitor / Ator (10mg, 20mg, 40mg)',
        activeIngredient: 'Atorvastatin Calcium',
        subGroup: 'HMG-CoA Reductase Inhibitors (Renal-Safe Statin)',
        forms: ['Tablets'],
        strengths: '10mg, 20mg, 40mg, 80mg Tablets (Atoreza combines Atorvastatin + Ezetimibe)',
        alternatives: ['Ator 10mg / 20mg / 40mg (EIPICO)', 'Lipona 20mg / 40mg', 'Atorstat 20mg / 40mg'],
        adultDosing: '10mg–40mg orally once daily at any time of day. Requires NO renal dose adjustment at any stage of CKD!',
        contraindications: 'Active liver disease, pregnancy. DRUG INTERACTION ALERT: Temporarily HOLD Atorvastatin if prescribing Clarithromycin, Itraconazole (Itrapex), or Fusidic Acid oral (rhabdomyolysis risk!).'
      },
      {
        id: 'lib-crestor',
        brandName: 'Crestor / Rosuvast (5mg, 10mg, 20mg)',
        activeIngredient: 'Rosuvastatin Calcium',
        subGroup: 'High-Potency Hydrophilic Statins (Minimal CYP3A4 Interaction)',
        forms: ['Tablets'],
        strengths: '5mg, 10mg, 20mg Tablets (Rosuzet / Cholerose combines Rosuvastatin + Ezetimibe)',
        alternatives: ['Rosuvast 10mg / 20mg', 'Suvikan 10mg / 20mg', 'Crestolip 10mg / 20mg'],
        adultDosing: '5mg–20mg orally once daily. Minimal CYP3A4 metabolism (safer than Atorvastatin with azoles/macrolides).',
        contraindications: 'Active liver disease, severe renal failure (CrCl < 30 mL/min — max 10mg or switch to Atorvastatin), unexplained myopathy.'
      },
      {
        id: 'lib-ezetrol',
        brandName: 'Ezetrol / Choletimb (10mg)',
        activeIngredient: 'Ezetimibe 10mg',
        subGroup: 'Cholesterol Absorption Inhibitors',
        forms: ['Tablets'],
        strengths: '10mg Tablets',
        alternatives: ['Choletimb 10mg', 'Zetocor 10mg', 'Atoreza 10/20mg', 'Rosuzet 10/10mg'],
        adultDosing: '10mg once daily alone (in statin-intolerant seniors) or combined with low-dose statin to achieve LDL target without high-dose statin myalgia.',
        contraindications: 'Active hepatic disease (when combined with statin).'
      },
      {
        id: 'lib-lipanthyl',
        brandName: 'Lipanthyl Supra (160mg / 145mg)',
        activeIngredient: 'Fenofibrate (Micronized / Nanoparticle)',
        subGroup: 'Fibrates (Severe Hypertriglyceridemia)',
        forms: ['Tablets'],
        strengths: '145mg Nano Tablets & 160mg Supra Tablets',
        alternatives: ['Fenolip 160mg', 'Tricardial'],
        adultDosing: '1 tablet once daily (160mg with meal; 145mg any time) primarily when fasting triglycerides > 500 mg/dL (pancreatitis prevention).',
        contraindications: 'CONTRAINDICATED if eGFR < 30 mL/min (reversibly raises serum creatinine!), gallbladder disease/cholelithiasis, severe liver disease. Caution combining with statins.'
      },
      {
        id: 'lib-plavix',
        brandName: 'Plavix / Clatex (75mg) & Jusprin (81mg)',
        activeIngredient: 'Clopidogrel 75mg / Low-Dose Aspirin 81mg',
        subGroup: 'Cardiovascular Antiplatelets (Perioperative Check!)',
        forms: ['Tablets'],
        strengths: 'Plavix 75mg; Aspocid / Jusprin / Ezacard 75mg–81mg Enteric-Coated',
        alternatives: ['Clopex 75mg', 'Stroka 75mg', 'Aspocid 75mg', 'Brilique 90mg (Ticagrelor)'],
        adultDosing: '75mg–81mg once daily after food. SURGICAL NOTE: Never stop dual antiplatelet therapy within 6–12 months of coronary stent without cardiology clearance! Minor skin biopsies/excisions can usually proceed on single Aspirin with meticulous cautery/pressure dressing.',
        contraindications: 'Active GI/intracranial hemorrhage. With Plavix, use Controloc (Pantoprazole) — avoid Omeprazole/Nexium.'
      },
      {
        id: 'lib-omega3',
        brandName: 'Omacor / Zodin (1000mg)',
        activeIngredient: 'Highly Purified Omega-3 Acid Ethyl Esters (EPA + DHA)',
        subGroup: 'Triglyceride-Lowering Adjuncts',
        forms: ['Capsules'],
        strengths: '1000mg Soft Gelatin Capsules',
        alternatives: ['Omega-3 Plus (lower concentration OTC)', 'Limitless Omega-3'],
        adultDosing: '1–2 capsules twice daily with meals for hypertriglyceridemia.',
        contraindications: 'Fish allergy; monitor INR if high doses (> 3g/day) combined with Warfarin.'
      }
    ]
  },
  {
    key: 'gout-hyperuricemia',
    title: 'Gout & Hyperuricemia',
    subtitle: 'Febuxostat, Allopurinol, Colchicine & Urinary Alkalinizers',
    specialties: ['surgery'],
    isQuickChip: false,
    chipLabel: 'Gout & Uric Acid',
    keywords: [
      'gout', 'uric acid', 'hyperuricemia', 'podagra', 'joints', 'zyloric', 'feburic',
      'colchicine', 'urosolvin', 'epimag', 'stones'
    ],
    medicines: [
      {
        id: 'lib-zyloric',
        brandName: 'Zyloric / No-Uric (100mg, 300mg)',
        activeIngredient: 'Allopurinol',
        subGroup: 'Xanthine Oxidase Inhibitors (Chronic Urate Lowering)',
        forms: ['Tablets'],
        strengths: '100mg & 300mg Scored Tablets',
        alternatives: ['No-Uric 100mg / 300mg', 'Goutyless'],
        adultDosing: 'Start LOW: 100mg once daily after meals (50mg–100mg in CKD), titrating monthly. DO NOT initiate for the first time during an acute gout attack (wait 2 weeks or cover with Colchicine 0.5mg daily)!',
        contraindications: 'DERMATOLOGY RED FLAG: Stop IMMEDIATELY at the first sign of ANY skin rash (risk of severe Allopurinol DRESS / Stevens-Johnson Syndrome, especially in CKD!). Fatal bone-marrow toxicity if combined with Azathioprine (Imuran)!'
      },
      {
        id: 'lib-feburic',
        brandName: 'Feburic / Stacyt (80mg, 120mg, 40mg)',
        activeIngredient: 'Febuxostat',
        subGroup: 'Non-Purine Xanthine Oxidase Inhibitors (Mild-Mod CKD Friendly)',
        forms: ['Tablets'],
        strengths: '40mg, 80mg, 120mg Film-Coated Tablets',
        alternatives: ['Xanthistop 80mg', 'Donifoxate 80mg', 'Goutifade 80mg', 'Andouric 80mg'],
        adultDosing: '40mg–80mg once daily (no dose reduction needed in mild-to-moderate CKD). Do not start mid-acute flare without flare prophylaxis.',
        contraindications: 'CONTRAINDICATED with Azathioprine / Mercaptopurine! Caution in established ischemic heart disease or congestive heart failure (prefer Allopurinol titrated slowly if tolerated).'
      },
      {
        id: 'lib-colchicine',
        brandName: 'Colchicine (0.5mg Tablets)',
        activeIngredient: 'Colchicine 0.5mg (500 mcg)',
        subGroup: 'Acute Gout Flare & Prophylaxis (NSAID-Free Option)',
        forms: ['Tablets'],
        strengths: '0.5mg Scored Tablets (El-Nasr / Amoun)',
        alternatives: ['Colmediten', 'Solupred 20mg–30mg x 5 days (safest acute gout flare choice in severe CKD!)'],
        adultDosing: 'MODERN LOW-DOSE REGIMEN: 1mg (2 tabs) at flare onset followed 1 hour later by 0.5mg (1 tab) — DO NOT exceed 1.5mg on Day 1! Maintenance/prophylaxis: 0.5mg 1–2 times daily.',
        contraindications: 'NARROW THERAPEUTIC INDEX IN SENIORS: Avoid in severe CKD (eGFR < 30 — use oral Prednisolone instead!) and NEVER combine with Clarithromycin or Itraconazole (fatal pancytopenia/myotoxicity!). Stop if diarrhea occurs.'
      },
      {
        id: 'lib-urosolvin',
        brandName: 'Urosolvin Effervescent Granules',
        activeIngredient: 'Piperazine + Colchicine (0.3mg) + Sodium Citrate + Atropine',
        subGroup: 'Compound Urinary Urate Alkalinizer + Colchicine',
        forms: ['Sachets'],
        strengths: '5g Effervescent Sachets (Box of 12)',
        alternatives: ['Urivin Effervescent', 'Epimag Effervescent (pure Magnesium Citrate — safer in seniors!)'],
        adultDosing: '1 sachet in half glass of water 2–3 times daily before meals for short courses only.',
        contraindications: 'SENIOR CAUTION: Urosolvin contains BOTH Colchicine (watch duplication!), Atropine (urinary retention in BPH / glaucoma!), and high Sodium (hypertension/HF)!'
      },
      {
        id: 'lib-epimag',
        brandName: 'Epimag Effervescent Sachets',
        activeIngredient: 'Magnesium Citrate (2.125g)',
        subGroup: 'Safe Urinary Oxalate/Urate Crystal Inhibitor',
        forms: ['Sachets'],
        strengths: '5g Effervescent Powder Sachets (Box of 12)',
        alternatives: ['Citracid Magnesium', 'Poly-Citra / Potassium Citrate'],
        adultDosing: '1 sachet dissolved in water 2–3 times daily with ample oral hydration to inhibit calcium oxalate stone recurrence.',
        contraindications: 'Severe renal failure (hypermagnesemia risk).'
      },
      {
        id: 'lib-arcoxia',
        brandName: 'Arcoxia / Anselacox (60mg, 90mg, 120mg)',
        activeIngredient: 'Etoricoxib (Selective COX-2 Inhibitor)',
        subGroup: 'Selective COX-2 Anti-Inflammatories (Acute Gout / Arthritis)',
        forms: ['Tablets'],
        strengths: '60mg, 90mg, 120mg Film-Coated Tablets',
        alternatives: ['Celebrex / Eurocox 200mg (Celecoxib — lower BP effect)', 'Anselacox 90mg', 'etoricoxib'],
        adultDosing: 'Acute gouty arthritis: 120mg once daily for MAX 8 days only. Osteoarthritis: 60mg once daily.',
        contraindications: 'CONTRAINDICATED in uncontrolled hypertension, ischemic heart disease, stroke/TIA, heart failure, peripheral arterial disease, and CKD!'
      }
    ]
  },
  {
    key: 'urology-bph-uti',
    title: 'Urology, BPH & Urinary Antiseptics',
    subtitle: 'Alpha-Blockers for Benign Prostatic Hyperplasia & Elderly UTI Therapy',
    specialties: ['surgery'],
    isQuickChip: false,
    chipLabel: 'Prostate (BPH) & UTI',
    keywords: [
      'urology', 'prostate', 'bph', 'urinary', 'uti', 'cystitis', 'dysuria', 'stones',
      'renal colic', 'tamsulin', 'omnic', 'uvamin', 'monuril', 'proxymol', 'retention'
    ],
    medicines: [
      {
        id: 'lib-tamsulin',
        brandName: 'Tamsulin / Omnic Ocas (0.4mg)',
        activeIngredient: 'Tamsulosin Hydrochloride 0.4mg',
        subGroup: 'Uroselective Alpha-1A Blockers (BPH & Distal Ureteric Stones)',
        forms: ['Capsules', 'SR Tablets'],
        strengths: '0.4mg Modified-Release Capsules / OCAS Tablets (Duodart adds Dutasteride 0.5mg)',
        alternatives: ['Omnic Ocas 0.4mg', 'Blokium-Uro / Contiflo 0.4mg', 'Xatral XL 10mg (Alfuzosin)', 'Urecare 4mg / 8mg (Silodosin)'],
        adultDosing: '0.4mg ONCE daily 30 minutes after the same meal (or Omnic Ocas any time). Essential perioperatively in older men to prevent post-operative acute urinary retention!',
        contraindications: 'First-dose postural hypotension/dizziness (warn senior to stand slowly). OPHTHALMOLOGY ALERT: Inform cataract surgeon before eye surgery (Intraoperative Floppy Iris Syndrome — IFIS)!'
      },
      {
        id: 'lib-prostec',
        brandName: 'Prostec / Proscar (5mg) & Avodart (0.5mg)',
        activeIngredient: 'Finasteride 5mg / Dutasteride 0.5mg',
        subGroup: '5-Alpha-Reductase Inhibitors (Enlarged Prostate > 40g)',
        forms: ['Tablets', 'Capsules'],
        strengths: 'Prostec 5mg Tablets; Avodart 0.5mg Soft Capsules',
        alternatives: ['Finastura 5mg', 'Duodart (Dutasteride 0.5mg + Tamsulosin 0.4mg)'],
        adultDosing: '1 tablet/capsule once daily long-term (takes 3–6 months to shrink prostate volume by ~25%).',
        contraindications: 'IMPORTANT: Halves serum PSA value! Multiply measured PSA by 2 when screening men on Finasteride/Dutasteride for > 6 months so prostate cancer is not masked! Pregnant women must not handle crushed tablets.'
      },
      {
        id: 'lib-uvamin',
        brandName: 'Uvamin Retard (100mg Capsules)',
        activeIngredient: 'Nitrofurantoin Macrocrystals 100mg',
        subGroup: 'First-Line Uncomplicated Cystitis / Lower UTI Antibacterials',
        forms: ['Capsules'],
        strengths: '100mg Sustained-Release Capsules (Pack of 20)',
        alternatives: ['Mepafuran 100mg', 'Macrofuran 100mg', 'Monuril 3g Sachet'],
        adultDosing: '100mg capsule orally TWICE daily (every 12 hours) WITH FOOD for 5 days (7 days in male/diabetic lower cystitis). Low resistance in Egyptian E. coli!',
        contraindications: 'CONTRAINDICATED if eGFR < 30–45 mL/min (fails to concentrate in urine and increases peripheral neuropathy!), G6PD deficiency (hemolysis!), and pyelonephritis/febrile prostatitis (achieves zero tissue/blood levels — urine only!).'
      },
      {
        id: 'lib-monuril',
        brandName: 'Monuril / Fosfocin (3g Oral Sachet)',
        activeIngredient: 'Fosfomycin Trometamol 3g',
        subGroup: 'Single-Dose Oral UTI Bactericidal Therapy',
        forms: ['Sachets'],
        strengths: '3g Single-Dose Granules Sachet',
        alternatives: ['Fosfolag 3g Sachet', 'Minaphos 3g Sachet'],
        adultDosing: 'Dissolve 1 single 3g sachet in half a glass of cool water on an EMPTY stomach AT BEDTIME immediately after emptying the bladder (concentrates in urine for 48–72 hours; may repeat 1 sachet after 48h in complicated cases).',
        contraindications: 'Severe renal failure (CrCl < 10 mL/min) or upper pyelonephritis/urosepsis.'
      },
      {
        id: 'lib-rowatinex',
        brandName: 'Rowatinex Capsules',
        activeIngredient: 'Purified Terpenes (Pinene, Camphene, Cineol, Fenchone, Borneol)',
        subGroup: 'Ureteric Spasmolytic & Stone Expulsion Adjuncts',
        forms: ['Capsules'],
        strengths: 'Enteric-Coated Soft Gelatin Capsules (30 or 45 Caps)',
        alternatives: ['Kellagon Capsules', 'Cystone Tablets', 'Proxymol Effervescent / Tablets'],
        adultDosing: '1–2 capsules 3 times daily 30 minutes before meals with high oral water intake.',
        contraindications: 'Anuria or severe colic with complete infected ureteric obstruction (urgent urological drainage required!).'
      },
      {
        id: 'lib-proxymol',
        brandName: 'Proxymol Compound Effervescent / Tablets',
        activeIngredient: 'Proxazole (Ureteric Smooth Muscle Relaxant) + Hexamine + Piperazine',
        subGroup: 'Egyptian Ureteric Colic & Crystalluria Adjuncts',
        forms: ['Sachets', 'Tablets'],
        strengths: 'Effervescent Granules Sachets & Tablets',
        alternatives: ['Coli-Urinal Effervescent (contains Khellin + Hexamine)', 'Rowatinex'],
        adultDosing: '1 sachet in half a glass of water 3 times daily after meals with abundant fluids.',
        contraindications: 'Severe renal or hepatic insufficiency, metabolic acidosis, or concurrent sulfonamide antibiotics (hexamine precipitates with sulfonamides in urine).'
      }
    ]
  },
  {
    key: 'ophthalmic-drops',
    title: 'Ophthalmic (Eye Drops & Ointments)',
    subtitle: 'Topical Antibiotic Drops, Lubricant Artificial Tears & Red-Eye Relief',
    specialties: ['dermatology', 'surgery'],
    isQuickChip: false,
    chipLabel: 'Ophthalmic / Eye Care',
    keywords: [
      'eye drops', 'ophthalmic', 'eye', 'conjunctivitis', 'dry eyes', 'blepharitis',
      'stye', 'chalazion', 'tobrex', 'vigamox', 'terramycin', 'refresh tears', 'systane'
    ],
    medicines: [
      {
        id: 'lib-tobrex',
        brandName: 'Tobrex (0.3% Eye Drops / Ointment)',
        activeIngredient: 'Tobramycin 0.3% (Steroid-Free!)',
        subGroup: 'Safe First-Line Ophthalmic Antibacterials',
        forms: ['Drops', 'Ointment'],
        strengths: '0.3% Sterile Eye Drops (5ml) & 0.3% Eye Ointment (3.5g)',
        alternatives: ['Tobrin 0.3% Drops / Ointment', 'Fucithalmic 1% Viscous Eye Drops (twice daily — great for stye/blepharitis!)', 'Terramycin Eye Ointment'],
        adultDosing: 'Drops: 1–2 drops every 4 hours for 5–7 days. Ointment: Apply 1cm ribbon inside lower eyelid at bedtime (safe for periocular impetigo/blepharitis/hordeolum without steroid glaucoma risk!).',
        contraindications: 'Aminoglycoside hypersensitivity. Steroid-free — safe even if corneal epithelium integrity is uncertain.'
      },
      {
        id: 'lib-vigamox',
        brandName: 'Vigamox / Fortymox (0.5% Eye Drops)',
        activeIngredient: 'Moxifloxacin 0.5%',
        subGroup: 'Broad-Spectrum 4th-Gen Fluoroquinolone Eye Drops',
        forms: ['Drops'],
        strengths: '0.5% Preservative-Free Sterile Eye Drops (5ml)',
        alternatives: ['Moxiflox 0.5% Drops', 'Zymar (Gatifloxacin)', 'Oflox 0.3% Eye Drops'],
        adultDosing: '1 drop in affected eye(s) 3 times daily for 7 days for acute purulent bacterial conjunctivitis.',
        contraindications: 'Quinolone hypersensitivity. Refer immediately to ophthalmologist if patient has eye pain, photophobia, reduced visual acuity, or herpes zoster ophthalmicus.'
      },
      {
        id: 'lib-terramycin-eye',
        brandName: 'Terramycin Ophthalmic Ointment',
        activeIngredient: 'Oxytetracycline + Polymyxin B Sulfate',
        subGroup: 'Classic Eyelid Margin, Stye & Facial Suture Line Ointments',
        forms: ['Ointment'],
        strengths: '3.5g Sterile Ophthalmic Tube',
        alternatives: ['Tobrex Eye Ointment', 'Fucithalmic 1% Gel'],
        adultDosing: 'Apply 2–3 times daily to lid margin (blepharitis/stye) or cleanly over periocular/eyelid surgical sutures (ophthalmic-grade sterility prevents ocular irritation!).',
        contraindications: 'Tetracycline hypersensitivity.'
      },
      {
        id: 'lib-systane',
        brandName: 'Refresh Tears / Systane Ultra / Polyfresh',
        activeIngredient: 'Carboxymethylcellulose / Polyethylene Glycol / Sodium Hyaluronate',
        subGroup: 'Lubricating Artificial Tears (Dry Eye & Isotretinoin Care)',
        forms: ['Drops'],
        strengths: '10ml–15ml Multi-Dose or Single-Use Preservative-Free Vials',
        alternatives: ['Polyfresh 0.2% (Sodium Hyaluronate — Egyptian favorite!)', 'Hyfresh Drops', 'Solo-Fresh Drops', 'Corneregel (Dexpanthenol Eye Gel — bedtime)'],
        adultDosing: '1–2 drops in each eye 3–6 times daily as needed (mandatory for dermatology patients on Isotretinoin/Netlook and elderly dry eye syndrome).',
        contraindications: 'None (choose preservative-free vials if instilling > 4 times daily).'
      },
      {
        id: 'lib-tobradex',
        brandName: 'Tobradex Eye Drops / Ointment',
        activeIngredient: 'Tobramycin 0.3% + Dexamethasone 0.1%',
        subGroup: 'Combined Antibiotic + Steroid Eye Preparations',
        forms: ['Drops', 'Ointment'],
        strengths: '5ml Suspension Drops & 3.5g Ointment',
        alternatives: ['Dexatobrin Drops / Ointment', 'Co-Avazir', 'Maxitrol'],
        adultDosing: 'Specialist-guided short course (e.g., inflamed chalazion lid margin or post-op eye care) for 5–7 days.',
        contraindications: 'SENIOR RED FLAG: Contains Dexamethasone — NEVER prescribe empirically for an undiagnosed red eye! Fatal to cornea in Herpes Simplex dendritic keratitis, corneal abrasion/foreign body, fungal keratitis, and raises intraocular pressure in glaucoma!'
      },
      {
        id: 'lib-orchadexoline',
        brandName: 'Orchadexoline / Patanol (Allergic Conjunctivitis)',
        activeIngredient: 'Olopatadine 0.1% / 0.2% (Steroid-Free Anti-Allergic)',
        subGroup: 'Safe Anti-Allergic Mast-Cell Stabilizer + H1 Eye Drops',
        forms: ['Drops'],
        strengths: 'Patanol 0.1% / Olopatadine Drops (5ml)',
        alternatives: ['Opatanol 0.1%', 'Zaditen / Ketotifen Eye Drops', 'Nostamine (Antazoline + Naphazoline — short-term only)'],
        adultDosing: 'Olopatadine 0.1%: 1 drop twice daily (safe steroid-free relief for itchy allergic eyes without raising intraocular pressure!).',
        contraindications: 'Note: Avoid decongestant "whitening" drops (Naphazoline/Nostamine) in seniors with narrow-angle glaucoma!'
      }
    ]
  },
  {
    key: 'cough-respiratory',
    title: 'Cough, Bronchodilators & Respiratory',
    subtitle: 'Mucolytics, Antitussives, Nebulizer Solutions & Inhalers',
    specialties: [],
    isQuickChip: false,
    chipLabel: 'Cough & Chest',
    keywords: [
      'cough', 'chest', 'sputum', 'phlegm', 'bronchitis', 'asthma', 'copd', 'wheezing',
      'nebulizer', 'ventolin', 'atrovent', 'mucosolvan', 'bronchicum', 'acetylcysteine'
    ],
    medicines: [
      {
        id: 'lib-acetylcysteine',
        brandName: 'Acetylcysteine / Fluimucil (200mg, 600mg Sachets)',
        activeIngredient: 'N-Acetylcysteine (NAC)',
        subGroup: 'Mucolytics (Post-Op Sputum Clearance)',
        forms: ['Sachets', 'Effervescent'],
        strengths: '200mg & 600mg Effervescent Sachets / Tablets',
        alternatives: ['Wintac 600mg', 'Mucosolvan 30mg Tab / 75mg SR Cap (Ambroxol)', 'Bisolvon'],
        adultDosing: '600mg dissolved in half glass of water ONCE daily (or 200mg TID) with good hydration to clear thick bronchial secretions (helps prevent post-operative basal atelectasis without suppressing cough reflex).',
        contraindications: 'Caution in active peptic ulcer or acute bronchospasm/asthma flare.'
      },
      {
        id: 'lib-mucosolvan',
        brandName: 'Mucosolvan (30mg Tab / 75mg SR Capsules)',
        activeIngredient: 'Ambroxol Hydrochloride',
        subGroup: 'Sugar-Free Mucolytics (Diabetic-Safe)',
        forms: ['Tablets', 'SR Capsules', 'Syrup'],
        strengths: '30mg Tablets, 75mg LA Sustained-Release Capsules, Sugar-Free Syrup',
        alternatives: ['Ambroxol Drops / Syrup', 'Mucosin 75mg SR', 'Ultrabolvon'],
        adultDosing: '1 SR capsule (75mg) once daily after breakfast (or 30mg tablet 2–3 times daily). Sugar-free and blood-pressure neutral for elderly patients!',
        contraindications: 'Rare severe cutaneous reactions; caution in active gastric ulcer.'
      },
      {
        id: 'lib-bronchicum',
        brandName: 'Bronchicum Elixir S / Ivyrospan (Sugar-Free)',
        activeIngredient: 'Thyme & Primula / Dried Ivy Leaf Extract',
        subGroup: 'Herbal Soothing Cough Syrups',
        forms: ['Syrup'],
        strengths: '100ml Bottles (Ivyrospan / Sinupret / Guava-free sugar-free options for diabetics)',
        alternatives: ['Ivyrospan Sugar-Free Syrup (safe in diabetics!)', 'Prospan Syrup', 'Tusskan', 'Selgon Drops/Supp (Pipazethate — dry irritating cough)'],
        adultDosing: 'Ivyrospan Sugar-Free: 5–7.5 ml 3 times daily. (Note: Bronchicum Elixir S contains sucrose/alcohol — prefer Ivyrospan Sugar-Free in diabetic patients!).',
        contraindications: 'Check sugar content in diabetic seniors; avoid suppressing productive cough post-operatively.'
      },
      {
        id: 'lib-notussil',
        brandName: 'Notussil / Selgon (Dry Irritating Cough)',
        activeIngredient: 'Cloperastine (Notussil) / Pipazethate (Selgon)',
        subGroup: 'Non-Opioid Antitussives (Post-Hernia Cough Protection!)',
        forms: ['Syrup', 'Tablets', 'Drops'],
        strengths: 'Notussil 60ml Syrup; Selgon 20mg Coated Tablets & Oral Drops',
        alternatives: ['Codelar Syrup (Dextromethorphan)', 'Sinecod Syrup (Butamirate — sugar-free sorbitol base!)'],
        adultDosing: 'Sinecod / Notussil: 10–15 ml 3 times daily to calm severe dry paroxysmal cough (especially critical after inguinal/incisional hernia mesh repair or laparotomy to protect suture line!).',
        contraindications: 'Do NOT use in productive purulent cough or COPD mucus retention.'
      },
      {
        id: 'lib-ventolin',
        brandName: 'Ventolin Evohaler / Farcolin Nebulizer Solution',
        activeIngredient: 'Salbutamol (Albuterol)',
        subGroup: 'Short-Acting Beta-2 Bronchodilators (Rescue)',
        forms: ['Inhaler', 'Nebulizer Solution'],
        strengths: '100 mcg/puff MDI Inhaler; Farcolin 0.5% Respiratory Nebulizer Drops (20ml)',
        alternatives: ['Vental Inhaler', 'Farcolin Solution (0.5ml–1ml diluted in 3ml Normal Saline for clinic nebulizer)'],
        adultDosing: 'Inhaler: 2 puffs every 4–6 hours PRN acute wheeze/bronchospasm. Clinic Nebulizer: 0.5ml (2.5mg) Farcolin + 3ml Normal Saline nebulized with oxygen.',
        contraindications: 'Causes tachycardia, tremor, and hypokalemia: exercise caution in elderly patients with ischemic heart disease or atrial fibrillation!'
      },
      {
        id: 'lib-atrovent',
        brandName: 'Atrovent (250mcg / 500mcg Nebulizer Vials)',
        activeIngredient: 'Ipratropium Bromide',
        subGroup: 'Short-Acting Antimuscarinic Bronchodilators (Less Tachycardia!)',
        forms: ['Nebulizer Vial', 'Inhaler'],
        strengths: '250 mcg/2ml & 500 mcg/2ml Unit-Dose Nebulizer Vials',
        alternatives: ['Combivent Vial (Ipratropium + Salbutamol)', 'Spiriva (Tiotropium — maintenance)'],
        adultDosing: '1 unit-dose vial (250–500 mcg) via mouthpiece nebulizer every 6–8 hours in COPD/bronchospasm (preferred via mouthpiece rather than loose face mask in seniors!).',
        contraindications: 'Direct mist into eyes can precipitate acute angle-closure glaucoma in susceptible seniors — use mouthpiece or keep eyes closed during nebulization!'
      }
    ]
  }
];
