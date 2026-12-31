/* =========================================================
   Suhani's Study Command Center — JavaScript
   Pure vanilla JS • localStorage persistence
   Manual hours logging (no live timer)
   ========================================================= */

/* ---------- STRICT COACH MESSAGES ---------- */
const COACH_MESSAGES = [
  "If you scroll instead of studying, you are choosing to lose today's match.",
  "You said you want a good college. Prove it in this 25-minute block.",
  "Every unchecked box is a future you that's unprepared. Choose wisely.",
  "Discipline is doing it even when you don't feel like it. Start now.",
  "Your phone is not a study partner. Put it in another room.",
  "Future-you is watching. Make her proud.",
  "Toppers don't take days off from discipline. Neither do you.",
  "Hard work in silence. Let the results make the noise.",
  "Excuses don't score marks. Pen and paper do.",
  "5 more minutes of focus > 1 hour of distracted 'studying'.",
  "Stop negotiating with the part of you that wants to quit.",
  "Today's pain is tomorrow's rank. Train hard.",
  "Marks are earned in silence. Excuses are made out loud.",
  "Suhani, the JEE/Boards don't care how you feel today. Sit and solve.",
  "Two hours of deep work beats six hours of half-attention. Lock in."
];

/* ---------- SYLLABUS DATA (DETAILED) ---------- */
/* Chemistry: 9 chapters (Solid State removed; Solutions is Ch 1) */

const CHEMISTRY = {
  name: "Chemistry",
  chapters: [
    { name: "Solutions", sections: [
      { type: "intext",   label: "Intext Questions",   count: 15 },
      { type: "example",  label: "Example Questions",  count: 10 },
      { type: "exercise", label: "Exercise Questions", count: 18 },
      { type: "lectures", label: "PW Lectures (Lakshya)", count: 0, editable: true },
      { type: "concepts", label: "Core Concepts",      items: [
        "Types of solutions (solid/liquid/gas)",
        "Expressing concentration (mass%, mole fraction, molarity, molality, ppm)",
        "Solubility of solids in liquids",
        "Solubility of gases in liquids (Henry's law)",
        "Vapour pressure of liquid solutions",
        "Raoult's law for volatile + non-volatile solutes",
        "Ideal vs Non-ideal solutions (positive/negative deviation)",
        "Azeotropes (minimum & maximum boiling)",
        "Colligative properties – overview",
        "Relative lowering of vapour pressure",
        "Elevation of boiling point (Kb)",
        "Depression of freezing point (Kf)",
        "Osmosis & osmotic pressure",
        "Van't Hoff factor (i) – association & dissociation",
        "Abnormal molar masses"
      ]},
      { type: "formulas", label: "Formulas to Memorize", items: [
        "Molarity = moles solute / L solution",
        "Molality = moles solute / kg solvent",
        "Mole fraction (x) formula",
        "Henry's law: p = K_H · x",
        "Raoult's law: p_total = p₁°x₁ + p₂°x₂",
        "ΔTb = Kb · m · i",
        "ΔTf = Kf · m · i",
        "π = CRT · i (osmotic pressure)",
        "Relative lowering: (p° − p)/p° = x_solute"
      ]},
      { type: "theory",   label: "Theory Revised", items: [
        "Why molality is preferred over molarity",
        "Reverse osmosis & water purification",
        "Isotonic, hypertonic, hypotonic solutions",
        "Real-life examples of colligative properties"
      ]},
      { type: "ptype",    label: "Problem Types", items: [
        "Concentration conversion problems",
        "Henry's law numericals",
        "Vapour pressure & Raoult's law sums",
        "Kb / Kf molar mass determination",
        "Osmotic pressure sums",
        "Van't Hoff factor problems (NaCl, CaCl₂, weak acids)"
      ]}
    ]},
    { name: "Electrochemistry", sections: [
      { type: "intext",   label: "Intext Questions",   count: 9 },
      { type: "example",  label: "Example Questions",  count: 10 },
      { type: "exercise", label: "Exercise Questions", count: 30 },
      { type: "lectures", label: "PW Lectures (Lakshya)", count: 0, editable: true },
      { type: "concepts", label: "Core Concepts", items: [
        "Redox reactions revisited",
        "Galvanic cells – construction & working",
        "Daniell cell & salt bridge",
        "Electrode potential & SHE",
        "Standard electrode potentials (electrochemical series)",
        "EMF of a cell",
        "Nernst equation – single electrode & cell",
        "Equilibrium constant from Nernst",
        "Gibbs energy & cell EMF (ΔG = −nFE)",
        "Conductance of electrolytic solutions",
        "Specific & molar conductivity",
        "Variation of conductivity with concentration",
        "Kohlrausch's law of independent migration",
        "Electrolysis & Faraday's laws",
        "Primary & secondary batteries (Leclanché, mercury, lead storage, Ni-Cd)",
        "Fuel cells (H₂-O₂)",
        "Corrosion – mechanism & prevention"
      ]},
      { type: "formulas", label: "Formulas to Memorize", items: [
        "E_cell = E_cathode − E_anode",
        "Nernst: E = E° − (0.0591/n) log Q",
        "ΔG° = −nFE°",
        "log K = nE°/0.0591",
        "Λm = κ × 1000 / C",
        "Kohlrausch: Λ°m = ν₊λ°₊ + ν₋λ°₋",
        "Faraday: w = ZIt = (M·I·t)/(n·F)"
      ]},
      { type: "theory",   label: "Theory Revised", items: [
        "Why we use salt bridge",
        "Difference between galvanic & electrolytic cell",
        "Applications of Kohlrausch's law",
        "Rusting mechanism (electrochemical theory)"
      ]},
      { type: "ptype",    label: "Problem Types", items: [
        "EMF calculation from SRP table",
        "Nernst equation numericals",
        "ΔG° and K from E°",
        "Λm at infinite dilution",
        "Faraday's law (mass/volume deposited)",
        "Mixed problems – electrolysis + stoichiometry"
      ]}
    ]},
    { name: "Chemical Kinetics", sections: [
      { type: "intext",   label: "Intext Questions",   count: 10 },
      { type: "example",  label: "Example Questions",  count: 10 },
      { type: "exercise", label: "Exercise Questions", count: 38 },
      { type: "lectures", label: "PW Lectures (Lakshya)", count: 0, editable: true },
      { type: "concepts", label: "Core Concepts", items: [
        "Rate of reaction (average & instantaneous)",
        "Factors affecting rate (conc, temp, catalyst, surface area)",
        "Rate law & rate constant",
        "Order vs Molecularity",
        "Zero order reactions – examples & graph",
        "First order reactions – derivation",
        "Pseudo first order reactions",
        "Half-life for zero & first order",
        "Integrated rate equations",
        "Temperature dependence – Arrhenius equation",
        "Activation energy & its graphical determination",
        "Effect of catalyst on Ea",
        "Collision theory of reactions"
      ]},
      { type: "formulas", label: "Formulas to Memorize", items: [
        "Rate = k[A]^m[B]^n",
        "First order: k = (2.303/t) log([A]₀/[A])",
        "Zero order: [A] = [A]₀ − kt",
        "t½ first order = 0.693/k",
        "t½ zero order = [A]₀/2k",
        "Arrhenius: k = A·e^(−Ea/RT)",
        "log(k₂/k₁) = (Ea/2.303R)(1/T₁ − 1/T₂)"
      ]},
      { type: "theory",   label: "Theory Revised", items: [
        "Why molecularity can't exceed 3",
        "Why order can be fractional/zero",
        "Why temperature increases rate (Maxwell-Boltzmann)",
        "Catalyst lowers Ea – explain with diagram"
      ]},
      { type: "ptype",    label: "Problem Types", items: [
        "Rate law from initial-rate data",
        "First order integrated equation sums",
        "Half-life problems",
        "Arrhenius two-temperature sums",
        "Ea from log k vs 1/T graph"
      ]}
    ]},
    { name: "d and f Block Elements", sections: [
      { type: "intext",   label: "Intext Questions",   count: 8 },
      { type: "example",  label: "Example Questions",  count: 5 },
      { type: "exercise", label: "Exercise Questions", count: 20 },
      { type: "lectures", label: "PW Lectures (Lakshya)", count: 0, editable: true },
      { type: "concepts", label: "Core Concepts", items: [
        "Position of d & f block in periodic table",
        "Electronic configurations (exceptions: Cr, Cu)",
        "Atomic & ionic radii trends",
        "Ionization enthalpy",
        "Oxidation states (variable)",
        "Standard electrode potentials",
        "Magnetic properties (μ = √n(n+2))",
        "Formation of coloured ions",
        "Catalytic properties",
        "Formation of complex compounds & interstitial compounds",
        "Alloy formation",
        "Preparation & properties of K₂Cr₂O₇",
        "Preparation & properties of KMnO₄",
        "Lanthanides – electronic config & lanthanide contraction",
        "Consequences of lanthanide contraction",
        "Actinides – general features",
        "Comparison: lanthanides vs actinides"
      ]},
      { type: "formulas", label: "Key Reactions/Equations", items: [
        "Magnetic moment μ = √n(n+2) BM",
        "K₂Cr₂O₇ + acidic medium reactions",
        "KMnO₄ in acidic/basic/neutral medium",
        "Oxidation states of Mn (+2 to +7)"
      ]},
      { type: "theory",   label: "Theory Revised", items: [
        "Why Zn, Cd, Hg are not transition metals",
        "Why transition metals are coloured (d-d transitions)",
        "Why transition metals show variable oxidation states",
        "Why lanthanide contraction occurs"
      ]},
      { type: "ptype",    label: "Problem Types", items: [
        "Electronic configuration & exceptions",
        "Calculate magnetic moment (μ)",
        "Balancing K₂Cr₂O₇/KMnO₄ equations",
        "Predicting colour & oxidation state"
      ]}
    ]},
    { name: "Coordination Compounds", sections: [
      { type: "intext",   label: "Intext Questions",   count: 9 },
      { type: "example",  label: "Example Questions",  count: 5 },
      { type: "exercise", label: "Exercise Questions", count: 14 },
      { type: "lectures", label: "PW Lectures (Lakshya)", count: 0, editable: true },
      { type: "concepts", label: "Core Concepts", items: [
        "Werner's theory of coordination compounds",
        "Primary & secondary valencies",
        "Ligands – types (mono, bi, poly, ambidentate, chelating)",
        "Coordination number & coordination sphere",
        "Denticity & chelate effect",
        "IUPAC nomenclature (mononuclear)",
        "Isomerism – structural (ionization, hydrate, linkage, coordination)",
        "Isomerism – stereo (geometrical, optical)",
        "Valence Bond Theory (VBT) – hybridization",
        "Inner vs outer orbital complexes",
        "Crystal Field Theory (CFT) – octahedral",
        "CFSE calculations",
        "Spectrochemical series",
        "High spin vs Low spin",
        "Colour in coordination compounds",
        "Applications (biological, analytical, medicinal)"
      ]},
      { type: "formulas", label: "Key Formulas", items: [
        "CFSE = [−0.4(t₂g) + 0.6(eg)] Δ₀",
        "EAN = Z − OS + 2×CN",
        "μ = √n(n+2) BM"
      ]},
      { type: "theory",   label: "Theory Revised", items: [
        "Limitations of Werner's theory",
        "Why [Ni(CN)₄]²⁻ is diamagnetic but [NiCl₄]²⁻ is paramagnetic",
        "Why [Fe(CN)₆]³⁻ is low spin",
        "Why coordination compounds are coloured"
      ]},
      { type: "ptype",    label: "Problem Types", items: [
        "IUPAC naming (both ways)",
        "Identifying isomers",
        "Hybridization & geometry prediction",
        "CFSE calculation",
        "Magnetic moment prediction"
      ]}
    ]},
    { name: "Haloalkanes and Haloarenes", sections: [
      { type: "intext",   label: "Intext Questions",   count: 8 },
      { type: "example",  label: "Example Questions",  count: 0 },
      { type: "exercise", label: "Exercise Questions", count: 25 },
      { type: "lectures", label: "PW Lectures (Lakshya)", count: 0, editable: true },
      { type: "concepts", label: "Core Concepts", items: [
        "Classification (alkyl, allyl, benzyl, vinyl, aryl)",
        "Nomenclature (IUPAC)",
        "Nature of C–X bond",
        "Methods of preparation – from alcohols, hydrocarbons, alkenes",
        "Finkelstein & Swarts reactions",
        "Physical properties",
        "SN1 reactions – mechanism, kinetics, stereochemistry",
        "SN2 reactions – mechanism, kinetics, stereochemistry",
        "SN1 vs SN2 comparison",
        "Factors affecting SN reactions (substrate, solvent, nucleophile)",
        "Elimination reactions (E1, E2) – Saytzeff rule",
        "Reactions with metals (Wurtz, Grignard)",
        "Haloarenes – preparation & properties",
        "Electrophilic substitution in haloarenes",
        "Polyhalogen compounds (CHCl₃, CCl₄, DDT, freons)",
        "Environmental effects"
      ]},
      { type: "formulas", label: "Named Reactions", items: [
        "Finkelstein reaction",
        "Swarts reaction",
        "Wurtz reaction",
        "Wurtz-Fittig reaction",
        "Fittig reaction",
        "Sandmeyer reaction",
        "Gattermann reaction"
      ]},
      { type: "theory",   label: "Theory Revised", items: [
        "Why haloarenes are less reactive than haloalkanes",
        "Why SN1 gives racemization",
        "Why SN2 gives inversion",
        "Chirality & optical activity basics"
      ]},
      { type: "ptype",    label: "Problem Types", items: [
        "Predicting SN1/SN2 product",
        "Mechanism diagrams",
        "Order of reactivity comparisons",
        "Conversion problems (A → B in steps)"
      ]}
    ]},
    { name: "Alcohols, Phenols and Ethers", sections: [
      { type: "intext",   label: "Intext Questions",   count: 12 },
      { type: "example",  label: "Example Questions",  count: 7 },
      { type: "exercise", label: "Exercise Questions", count: 33 },
      { type: "lectures", label: "PW Lectures (Lakshya)", count: 0, editable: true },
      { type: "concepts", label: "Core Concepts", items: [
        "Classification & nomenclature",
        "Structure of functional groups",
        "Preparation of alcohols (from alkenes, carbonyl, Grignard)",
        "Properties – acidity of alcohols",
        "Reactions of alcohols (with HX, PCl₃, dehydration, oxidation)",
        "Mechanism of dehydration",
        "Preparation of phenols (cumene, diazonium, chlorobenzene)",
        "Acidity of phenols – effect of substituents",
        "Reactions of phenols (Kolbe, Reimer-Tiemann, electrophilic substitution)",
        "Preparation of ethers (Williamson synthesis)",
        "Properties of ethers",
        "Reactions of ethers (with HI, electrophilic substitution in aromatic ethers)"
      ]},
      { type: "formulas", label: "Named Reactions", items: [
        "Kolbe's reaction",
        "Reimer-Tiemann reaction",
        "Williamson ether synthesis",
        "Lucas test",
        "Victor Meyer test"
      ]},
      { type: "theory",   label: "Theory Revised", items: [
        "Why phenol is more acidic than alcohol",
        "Why o & p nitrophenols are stronger acids",
        "Why ethers have low boiling points compared to alcohols",
        "Lucas test for 1°, 2°, 3° alcohols"
      ]},
      { type: "ptype",    label: "Problem Types", items: [
        "Distinguishing tests (1°/2°/3° alcohols, phenol vs alcohol)",
        "Conversion problems",
        "Mechanism of acid-catalysed dehydration",
        "Identification of unknown compound"
      ]}
    ]},
    { name: "Aldehydes, Ketones and Carboxylic Acids", sections: [
      { type: "intext",   label: "Intext Questions",   count: 10 },
      { type: "example",  label: "Example Questions",  count: 10 },
      { type: "exercise", label: "Exercise Questions", count: 38 },
      { type: "lectures", label: "PW Lectures (Lakshya)", count: 0, editable: true },
      { type: "concepts", label: "Core Concepts", items: [
        "Nomenclature of aldehydes & ketones",
        "Structure of carbonyl group",
        "Preparation – from alcohols, hydrocarbons, acyl chlorides",
        "Rosenmund reduction, Stephen reaction",
        "Etard reaction, Gattermann-Koch",
        "Physical properties",
        "Nucleophilic addition reactions",
        "Mechanism of NA – HCN, NaHSO₃, alcohols",
        "Reactions with ammonia derivatives",
        "Oxidation of aldehydes (Tollens, Fehling)",
        "Reduction reactions (Clemmensen, Wolff-Kishner)",
        "Acidity of α-H (Aldol & Cannizzaro)",
        "Carboxylic acids – nomenclature & preparation",
        "Acidic strength – effect of substituents",
        "Reactions of carboxylic acids (with metals, bases, alcohols, PCl₅)",
        "HVZ reaction, decarboxylation",
        "Substitution at α-carbon"
      ]},
      { type: "formulas", label: "Named Reactions", items: [
        "Rosenmund reduction",
        "Stephen reaction",
        "Etard reaction",
        "Gattermann-Koch",
        "Aldol condensation",
        "Cross aldol",
        "Cannizzaro reaction",
        "Clemmensen reduction",
        "Wolff-Kishner reduction",
        "HVZ reaction",
        "Tollens & Fehling tests"
      ]},
      { type: "theory",   label: "Theory Revised", items: [
        "Why carbonyl carbon is electrophilic",
        "Why α-H is acidic",
        "Why carboxylic acids are more acidic than alcohols/phenols",
        "Why HCOOH gives Tollens but CH₃COOH doesn't"
      ]},
      { type: "ptype",    label: "Problem Types", items: [
        "Distinguishing tests (aldehyde vs ketone, etc.)",
        "Mechanism of aldol / Cannizzaro",
        "Conversion chains (multistep)",
        "Predicting products of named reactions"
      ]}
    ]},
    { name: "Amines", sections: [
      { type: "intext",   label: "Intext Questions",   count: 9 },
      { type: "example",  label: "Example Questions",  count: 5 },
      { type: "exercise", label: "Exercise Questions", count: 14 },
      { type: "lectures", label: "PW Lectures (Lakshya)", count: 0, editable: true },
      { type: "concepts", label: "Core Concepts", items: [
        "Classification (1°, 2°, 3°, quaternary)",
        "Nomenclature (IUPAC & common)",
        "Structure of amines",
        "Methods of preparation (from nitro, nitrile, amide, Gabriel, Hofmann)",
        "Physical properties (H-bonding, solubility, b.p.)",
        "Basicity of amines (aliphatic vs aromatic, solvent effect)",
        "Reactions – alkylation, acylation, carbylamine test",
        "Reaction with HNO₂ (1°, 2°, 3° amines)",
        "Electrophilic substitution in aniline",
        "Diazonium salts – preparation",
        "Reactions of diazonium salts (Sandmeyer, Gattermann, etc.)",
        "Importance of diazonium salts in synthesis"
      ]},
      { type: "formulas", label: "Named Reactions", items: [
        "Hofmann bromamide degradation",
        "Gabriel phthalimide synthesis",
        "Carbylamine reaction",
        "Sandmeyer reaction",
        "Gattermann reaction",
        "Coupling reaction (azo dyes)"
      ]},
      { type: "theory",   label: "Theory Revised", items: [
        "Why aliphatic amines are stronger bases than aromatic",
        "Order of basicity in gas vs aqueous phase",
        "Why aniline doesn't undergo Friedel-Crafts",
        "Why diazonium salts are useful in synthesis"
      ]},
      { type: "ptype",    label: "Problem Types", items: [
        "Order of basicity comparison",
        "Distinguishing 1°/2°/3° amines (Hinsberg, carbylamine)",
        "Diazonium salt conversions",
        "Predicting major products"
      ]}
    ]}
  ]
};

const PHYSICS = {
  name: "Physics",
  chapters: [
    { name: "Electric Charges & Fields", sections: [
      { type: "lectures",  label: "PW Lectures (2025–26)", count: 29 },
      { type: "examples",  label: "NCERT Examples", count: 12 },
      { type: "exercise",  label: "NCERT Exercise", count: 23 },
      { type: "concepts",  label: "Core Concepts", items: [
        "Electric charge – properties, quantization, conservation",
        "Coulomb's law in vector form",
        "Forces between multiple charges (superposition)",
        "Electric field & field lines",
        "Electric dipole & dipole moment",
        "Field on axial & equatorial line of dipole",
        "Torque on dipole in uniform field",
        "Electric flux",
        "Gauss's law & its applications",
        "Field due to infinite wire, sheet, spherical shell"
      ]},
      { type: "formulas",  label: "Formulas", items: [
        "F = (1/4πε₀) · q₁q₂/r²",
        "E = F/q₀",
        "E_axial = (1/4πε₀)(2p/r³)",
        "E_equatorial = (1/4πε₀)(p/r³)",
        "τ = p × E",
        "φ = ∮E·dA = q_enc/ε₀"
      ]},
      { type: "notes",     label: "Teacher's Notes (TEST IMP)", items: [
        "Class notes – Coulomb's law derivation",
        "Class notes – Gauss's law applications",
        "Class notes – Field due to dipole",
        "Class notes – Solved examples from board pattern"
      ]},
      { type: "derivations", label: "Derivations (Board Important)", items: [
        "Coulomb's law in vector form",
        "Electric field on axial line of dipole",
        "Electric field on equatorial line of dipole",
        "Torque on dipole in uniform field",
        "Gauss's law – field due to infinite straight wire",
        "Gauss's law – field due to infinite plane sheet",
        "Gauss's law – field due to uniformly charged spherical shell"
      ]}
    ]},
    { name: "Electrostatic Potential & Capacitance", sections: [
      { type: "lectures",  label: "PW Lectures (2025–26)", count: 0, editable: true },
      { type: "examples",  label: "NCERT Examples", count: 10 },
      { type: "exercise",  label: "NCERT Exercise", count: 11 },
      { type: "concepts",  label: "Core Concepts", items: [
        "Electric potential & potential difference",
        "Potential due to point charge, dipole, system of charges",
        "Equipotential surfaces",
        "Relation between E and V",
        "Electrostatic potential energy of system",
        "Potential energy of dipole in external field",
        "Conductors & insulators (electrostatics)",
        "Dielectrics & polarization",
        "Capacitor & capacitance",
        "Parallel plate capacitor (with & without dielectric)",
        "Combination of capacitors (series, parallel)",
        "Energy stored in capacitor"
      ]},
      { type: "formulas",  label: "Formulas", items: [
        "V = (1/4πε₀)·q/r",
        "U = qV",
        "C = Q/V",
        "C = ε₀A/d (parallel plate)",
        "C_series = (1/C₁ + 1/C₂)⁻¹",
        "C_parallel = C₁ + C₂",
        "U = ½CV² = ½QV = Q²/2C"
      ]},
      { type: "notes",     label: "Teacher's Notes (TEST IMP)", items: [
        "Potential due to dipole – class derivation",
        "Capacitor combination tricks",
        "Dielectric numerical shortcuts"
      ]},
      { type: "derivations", label: "Derivations (Board Important)", items: [
        "Potential due to point charge",
        "Potential due to electric dipole",
        "Relation E = −dV/dr",
        "Capacitance of parallel plate capacitor",
        "Effect of dielectric on capacitance",
        "Energy stored in a capacitor",
        "Combination of capacitors (series + parallel)"
      ]}
    ]},
    { name: "Current Electricity", sections: [
      { type: "lectures",  label: "PW Lectures (2025–26)", count: 15 },
      { type: "examples",  label: "NCERT Examples", count: 7 },
      { type: "exercise",  label: "NCERT Exercise", count: 9 },
      { type: "concepts",  label: "Core Concepts", items: [
        "Electric current, drift velocity",
        "Ohm's law & resistivity",
        "Temperature dependence of resistivity",
        "Electrical energy & power",
        "Combination of resistors",
        "EMF, terminal voltage, internal resistance",
        "Cells in series & parallel",
        "Kirchhoff's laws",
        "Wheatstone bridge",
        "Meter bridge & potentiometer"
      ]},
      { type: "formulas",  label: "Formulas", items: [
        "I = nAev_d",
        "V = IR",
        "ρ = m/(ne²τ)",
        "R = ρL/A",
        "P = VI = I²R = V²/R",
        "ε = V + Ir",
        "Wheatstone: P/Q = R/S"
      ]},
      { type: "notes",     label: "Teacher's Notes (TEST IMP)", items: [
        "Drift velocity derivation",
        "Kirchhoff's law application class problems",
        "Potentiometer numericals"
      ]},
      { type: "derivations", label: "Derivations (Board Important)", items: [
        "Drift velocity & expression for current",
        "Ohm's law from drift velocity",
        "Resistors in series and parallel",
        "Wheatstone bridge balance condition",
        "Potentiometer – comparison of EMFs",
        "Potentiometer – internal resistance of cell"
      ]}
    ]},
    { name: "Moving Charges & Magnetism", sections: [
      { type: "lectures",  label: "PW Lectures (2025–26)", count: 0, editable: true },
      { type: "examples",  label: "NCERT Examples", count: 13 },
      { type: "exercise",  label: "NCERT Exercise", count: 13 },
      { type: "concepts",  label: "Core Concepts", items: [
        "Magnetic force on moving charge (Lorentz force)",
        "Motion in magnetic field (circular, helical)",
        "Cyclotron",
        "Force on current carrying conductor",
        "Force between two parallel current carrying wires",
        "Biot-Savart law",
        "Magnetic field due to circular loop (centre & axis)",
        "Ampere's circuital law",
        "Solenoid & toroid",
        "Torque on current loop in magnetic field",
        "Moving coil galvanometer – conversion to ammeter/voltmeter"
      ]},
      { type: "formulas",  label: "Formulas", items: [
        "F = qv × B",
        "F = IL × B",
        "Radius r = mv/qB",
        "Cyclotron frequency: f = qB/2πm",
        "Biot-Savart: dB = (μ₀/4π)(I dL × r̂)/r²",
        "B (centre of loop) = μ₀NI/2R",
        "B (solenoid) = μ₀nI",
        "τ = NIAB sinθ"
      ]},
      { type: "notes",     label: "Teacher's Notes (TEST IMP)", items: [
        "Cyclotron working & frequency derivation",
        "Galvanometer to ammeter/voltmeter conversion",
        "Magnetic field calculations – tricky cases"
      ]},
      { type: "derivations", label: "Derivations (Board Important)", items: [
        "Magnetic field at centre of circular loop (Biot-Savart)",
        "Magnetic field on axis of circular loop",
        "Force between two parallel current carrying conductors",
        "Magnetic field inside a solenoid (Ampere)",
        "Torque on a rectangular current loop",
        "Cyclotron – principle & frequency"
      ]}
    ]},
    { name: "Magnetism & Matter", sections: [
      { type: "lectures",  label: "PW Lectures (2025–26)", count: 0, editable: true },
      { type: "examples",  label: "NCERT Examples", count: 5 },
      { type: "exercise",  label: "NCERT Exercise", count: 9 },
      { type: "concepts",  label: "Core Concepts", items: [
        "Bar magnet & magnetic field lines",
        "Magnetic dipole moment",
        "Magnetic field on axial & equatorial line of bar magnet",
        "Magnetism & Gauss's law",
        "Earth's magnetism (declination, dip, horizontal component)",
        "Magnetisation & magnetic intensity",
        "Magnetic susceptibility & permeability",
        "Diamagnetic, paramagnetic & ferromagnetic substances",
        "Curie's law & temperature dependence",
        "Hysteresis loop"
      ]},
      { type: "formulas",  label: "Formulas", items: [
        "M = mL (magnetic moment)",
        "B_axial = (μ₀/4π)(2M/r³)",
        "B_eq = (μ₀/4π)(M/r³)",
        "μ_r = 1 + χ",
        "Curie's law: χ ∝ 1/T"
      ]},
      { type: "notes",     label: "Teacher's Notes (TEST IMP)", items: [
        "Comparison – dia/para/ferro",
        "Earth's magnetism numericals",
        "Hysteresis loop interpretation"
      ]},
      { type: "derivations", label: "Derivations (Board Important)", items: [
        "Field due to bar magnet on axial line",
        "Field due to bar magnet on equatorial line",
        "Torque on a magnetic dipole in uniform field"
      ]}
    ]},
    { name: "Electromagnetic Induction", sections: [
      { type: "lectures",  label: "PW Lectures (2025–26)", count: 0, editable: true },
      { type: "examples",  label: "NCERT Examples", count: 10 },
      { type: "exercise",  label: "NCERT Exercise", count: 8 },
      { type: "concepts",  label: "Core Concepts", items: [
        "Magnetic flux",
        "Faraday's laws of electromagnetic induction",
        "Lenz's law (conservation of energy)",
        "Motional EMF",
        "Self-induction & coefficient of self-induction",
        "Mutual induction & coefficient",
        "Energy stored in inductor",
        "Eddy currents – applications"
      ]},
      { type: "formulas",  label: "Formulas", items: [
        "Φ = B·A·cosθ",
        "ε = −dΦ/dt",
        "ε = BLv (motional EMF)",
        "L = NΦ/I",
        "M = N₂Φ₂/I₁",
        "U = ½LI²"
      ]},
      { type: "notes",     label: "Teacher's Notes (TEST IMP)", items: [
        "Motional EMF rod problems",
        "Mutual induction of two coaxial solenoids",
        "Lenz's law application examples"
      ]},
      { type: "derivations", label: "Derivations (Board Important)", items: [
        "Motional EMF (ε = BLv)",
        "Self-inductance of long solenoid",
        "Mutual inductance of two long coaxial solenoids",
        "Energy stored in an inductor"
      ]}
    ]},
    { name: "Alternating Current", sections: [
      { type: "lectures",  label: "PW Lectures (2025–26)", count: 0, editable: true },
      { type: "examples",  label: "NCERT Examples", count: 10 },
      { type: "exercise",  label: "NCERT Exercise", count: 8 },
      { type: "concepts",  label: "Core Concepts", items: [
        "AC voltage & current (sinusoidal)",
        "Mean & RMS values",
        "AC through resistor",
        "AC through inductor",
        "AC through capacitor",
        "Series LCR circuit – impedance, phasor",
        "Resonance in series LCR",
        "Quality factor (Q)",
        "Power in AC circuit (power factor)",
        "Wattless current",
        "LC oscillations",
        "Transformer (step-up/down, efficiency)"
      ]},
      { type: "formulas",  label: "Formulas", items: [
        "I_rms = I₀/√2",
        "X_L = ωL, X_C = 1/ωC",
        "Z = √(R² + (X_L − X_C)²)",
        "Resonance: ω₀ = 1/√(LC)",
        "Q = ω₀L/R = 1/(ω₀RC)",
        "P_avg = V_rms·I_rms·cosφ",
        "Transformer: V_s/V_p = N_s/N_p"
      ]},
      { type: "notes",     label: "Teacher's Notes (TEST IMP)", items: [
        "Phasor diagrams for LCR",
        "Resonance condition numericals",
        "Transformer construction & losses"
      ]},
      { type: "derivations", label: "Derivations (Board Important)", items: [
        "AC through pure inductor",
        "AC through pure capacitor",
        "Series LCR circuit – impedance using phasors",
        "Resonance condition & sharpness",
        "Power in AC circuit",
        "LC oscillations (analogy with SHM)",
        "Transformer – principle & EMF equation"
      ]}
    ]},
    { name: "Electromagnetic Waves", sections: [
      { type: "lectures",  label: "PW Lectures (2025–26)", count: 0, editable: true },
      { type: "examples",  label: "NCERT Examples", count: 2 },
      { type: "exercise",  label: "NCERT Exercise", count: 10 },
      { type: "concepts",  label: "Core Concepts", items: [
        "Displacement current (Maxwell's correction)",
        "Maxwell's equations (qualitative)",
        "Nature of EM waves – transverse",
        "Energy density & intensity of EM wave",
        "Speed of EM waves (c)",
        "Electromagnetic spectrum (radio → gamma)",
        "Uses of each EM region"
      ]},
      { type: "formulas",  label: "Formulas", items: [
        "I_d = ε₀(dΦ_E/dt)",
        "c = 1/√(μ₀ε₀)",
        "v = 1/√(με)",
        "Energy density u = ½ε₀E² + B²/2μ₀"
      ]},
      { type: "notes",     label: "Teacher's Notes (TEST IMP)", items: [
        "EM spectrum chart (memorize order & wavelengths)",
        "Uses & sources – tabular form"
      ]},
      { type: "derivations", label: "Derivations (Board Important)", items: [
        "Displacement current – Maxwell's modification of Ampere's law"
      ]}
    ]},
    { name: "Ray Optics & Optical Instruments", sections: [
      { type: "lectures",  label: "PW Lectures (2025–26)", count: 0, editable: true },
      { type: "examples",  label: "NCERT Examples", count: 8 },
      { type: "exercise",  label: "NCERT Exercise", count: 31 },
      { type: "concepts",  label: "Core Concepts", items: [
        "Reflection by spherical mirrors – sign convention",
        "Mirror formula & magnification",
        "Refraction & Snell's law",
        "Total internal reflection & applications (optical fiber, mirage)",
        "Refraction at spherical surfaces",
        "Lens maker's formula",
        "Thin lens formula & power",
        "Combination of lenses",
        "Refraction through prism",
        "Dispersion by prism",
        "Scattering of light (blue sky, red sunset)",
        "Microscope (simple & compound)",
        "Astronomical telescope",
        "Reflecting telescope (Cassegrain)"
      ]},
      { type: "formulas",  label: "Formulas", items: [
        "Mirror: 1/v + 1/u = 1/f",
        "Lens: 1/v − 1/u = 1/f",
        "Lensmaker: 1/f = (n−1)(1/R₁ − 1/R₂)",
        "Power P = 1/f (in m)",
        "Prism: A + δ = i + e; n = sin((A+δ_m)/2)/sin(A/2)",
        "Magnification of microscope/telescope"
      ]},
      { type: "notes",     label: "Teacher's Notes (TEST IMP)", items: [
        "Sign convention practice",
        "Ray diagrams for lens combinations",
        "Microscope/telescope diagrams"
      ]},
      { type: "derivations", label: "Derivations (Board Important)", items: [
        "Mirror formula (concave mirror)",
        "Refraction at single spherical surface",
        "Lens maker's formula",
        "Thin lens formula",
        "Refraction through prism (δ = (n−1)A for thin prism)",
        "Compound microscope – magnification",
        "Astronomical telescope – magnification"
      ]}
    ]},
    { name: "Wave Optics", sections: [
      { type: "lectures",  label: "PW Lectures (2025–26)", count: 0, editable: true },
      { type: "examples",  label: "NCERT Examples", count: 2 },
      { type: "exercise",  label: "NCERT Exercise", count: 6 },
      { type: "concepts",  label: "Core Concepts", items: [
        "Huygens' principle",
        "Reflection & refraction using wavefronts",
        "Interference of light (coherent sources)",
        "Young's double slit experiment",
        "Fringe width & intensity distribution",
        "Diffraction at single slit",
        "Width of central maxima",
        "Resolving power (microscope, telescope)",
        "Polarization of light",
        "Polarization by reflection – Brewster's law",
        "Malus' law"
      ]},
      { type: "formulas",  label: "Formulas", items: [
        "Fringe width β = λD/d",
        "Path difference = d sinθ",
        "Single slit: a sinθ = nλ",
        "Brewster's law: tan i_p = n",
        "Malus: I = I₀cos²θ"
      ]},
      { type: "notes",     label: "Teacher's Notes (TEST IMP)", items: [
        "YDSE numerical types",
        "Single slit diffraction pattern",
        "Polarization concepts"
      ]},
      { type: "derivations", label: "Derivations (Board Important)", items: [
        "Young's double slit – fringe width",
        "Diffraction at single slit – width of central maxima",
        "Brewster's law"
      ]}
    ]},
    { name: "Dual Nature of Radiation & Matter", sections: [
      { type: "lectures",  label: "PW Lectures (2025–26)", count: 0, editable: true },
      { type: "examples",  label: "NCERT Examples", count: 3 },
      { type: "exercise",  label: "NCERT Exercise", count: 11 },
      { type: "concepts",  label: "Core Concepts", items: [
        "Photoelectric effect – experimental observations",
        "Threshold frequency & work function",
        "Einstein's photoelectric equation",
        "Particle nature of light (photon)",
        "Wave nature of matter – de Broglie hypothesis",
        "Davisson-Germer experiment",
        "Heisenberg uncertainty principle (concept)"
      ]},
      { type: "formulas",  label: "Formulas", items: [
        "E = hν",
        "KE_max = hν − φ",
        "Stopping potential: eV₀ = KE_max",
        "λ = h/p = h/mv",
        "λ for electron: λ = 12.27/√V Å"
      ]},
      { type: "notes",     label: "Teacher's Notes (TEST IMP)", items: [
        "Graphs – KE vs ν, I vs V, V₀ vs ν",
        "Davisson-Germer experiment setup"
      ]},
      { type: "derivations", label: "Derivations (Board Important)", items: [
        "Einstein's photoelectric equation",
        "de Broglie wavelength expression",
        "λ for electron accelerated through potential V"
      ]}
    ]},
    { name: "Atoms", sections: [
      { type: "lectures",  label: "PW Lectures (2025–26)", count: 0, editable: true },
      { type: "examples",  label: "NCERT Examples", count: 4 },
      { type: "exercise",  label: "NCERT Exercise", count: 9 },
      { type: "concepts",  label: "Core Concepts", items: [
        "Thomson's model & Rutherford's α-scattering experiment",
        "Distance of closest approach & impact parameter",
        "Bohr's model of hydrogen atom",
        "Energy levels & line spectrum",
        "Hydrogen spectrum series (Lyman, Balmer, Paschen, Brackett, Pfund)",
        "Limitations of Bohr's model",
        "de Broglie explanation of Bohr's quantization"
      ]},
      { type: "formulas",  label: "Formulas", items: [
        "r_n = (n²h²)/(4π²mke²) ∝ n²",
        "v_n ∝ 1/n",
        "E_n = −13.6/n² eV (H atom)",
        "1/λ = R(1/n₁² − 1/n₂²)"
      ]},
      { type: "notes",     label: "Teacher's Notes (TEST IMP)", items: [
        "Energy level diagram of H",
        "Spectral series wavelengths"
      ]},
      { type: "derivations", label: "Derivations (Board Important)", items: [
        "Radius of nth Bohr orbit",
        "Velocity of electron in nth orbit",
        "Total energy of electron in nth orbit",
        "Wavelength of emitted radiation (Rydberg)"
      ]}
    ]},
    { name: "Nuclei", sections: [
      { type: "lectures",  label: "PW Lectures (2025–26)", count: 0, editable: true },
      { type: "examples",  label: "NCERT Examples", count: 4 },
      { type: "exercise",  label: "NCERT Exercise", count: 10 },
      { type: "concepts",  label: "Core Concepts", items: [
        "Composition & size of nucleus",
        "Atomic mass unit (amu)",
        "Mass-energy equivalence (E = mc²)",
        "Mass defect & binding energy",
        "Binding energy per nucleon curve",
        "Nuclear force (properties)",
        "Radioactivity – α, β, γ decay",
        "Radioactive decay law",
        "Half-life & mean life",
        "Nuclear fission & chain reaction",
        "Nuclear fusion & energy in stars"
      ]},
      { type: "formulas",  label: "Formulas", items: [
        "R = R₀A^(1/3)",
        "Δm = (Zm_p + Nm_n) − M",
        "BE = Δm·c²",
        "N = N₀e^(−λt)",
        "t½ = 0.693/λ",
        "τ_mean = 1/λ"
      ]},
      { type: "notes",     label: "Teacher's Notes (TEST IMP)", items: [
        "Binding energy curve interpretation",
        "Decay equations with examples",
        "Fission vs fusion comparison"
      ]},
      { type: "derivations", label: "Derivations (Board Important)", items: [
        "Radioactive decay law (N = N₀e^(−λt))",
        "Half-life expression",
        "Mean life expression",
        "Binding energy & mass defect relation"
      ]}
    ]},
    { name: "Semiconductor Electronics", sections: [
      { type: "lectures",  label: "PW Lectures (2025–26)", count: 0, editable: true },
      { type: "examples",  label: "NCERT Examples", count: 4 },
      { type: "exercise",  label: "NCERT Exercise", count: 6 },
      { type: "concepts",  label: "Core Concepts", items: [
        "Energy bands in solids (conductor/insulator/semiconductor)",
        "Intrinsic & extrinsic semiconductors",
        "n-type & p-type semiconductors",
        "p-n junction formation",
        "Depletion region & barrier potential",
        "Forward & reverse bias of p-n junction",
        "Junction diode as rectifier (half wave & full wave)",
        "Zener diode – voltage regulator",
        "Special purpose diodes – LED, photodiode, solar cell",
        "Logic gates (AND, OR, NOT, NAND, NOR) – truth tables"
      ]},
      { type: "formulas",  label: "Key Relations", items: [
        "Ripple frequency – HW: f, FW: 2f",
        "Efficiency of HW rectifier ≈ 40.6%",
        "Efficiency of FW rectifier ≈ 81.2%",
        "Zener as regulator – condition"
      ]},
      { type: "notes",     label: "Teacher's Notes (TEST IMP)", items: [
        "Logic gate truth tables",
        "Circuit diagrams of HW/FW rectifier",
        "LED & solar cell working"
      ]},
      { type: "derivations", label: "Derivations (Board Important)", items: [
        "Working of p-n junction (forward & reverse bias)",
        "Half wave rectifier – circuit + waveform",
        "Full wave rectifier – circuit + waveform",
        "Zener diode as voltage regulator"
      ]}
    ]}
  ]
};

const MATHS = {
  name: "Maths",
  chapters: [
    { name: "Relations and Functions", sections: [
      { type: "ex1",      label: "Ex 1.1",         count: 16 },
      { type: "ex2",      label: "Ex 1.2",         count: 12 },
      { type: "examples", label: "Solved Examples", count: 26 },
      { type: "misc",     label: "Miscellaneous",  count: 7 },
      { type: "concepts", label: "Core Concepts", items: [
        "Types of relations (reflexive, symmetric, transitive)",
        "Equivalence relations",
        "Equivalence classes",
        "Types of functions (one-one, onto, bijective)",
        "Composition of functions",
        "Invertible functions"
      ]},
      { type: "ptype", label: "Question Types", items: [
        "Prove relation is equivalence",
        "Show function is one-one / onto",
        "Find equivalence class",
        "Composition & inverse problems"
      ]}
    ]},
    { name: "Inverse Trigonometric Functions", sections: [
      { type: "ex1",      label: "Ex 2.1",         count: 14 },
      { type: "ex2",      label: "Ex 2.2",         count: 15 },
      { type: "examples", label: "Solved Examples", count: 6 },
      { type: "misc",     label: "Miscellaneous",  count: 14 },
      { type: "concepts", label: "Core Concepts", items: [
        "Domain & range of inverse trig functions",
        "Principal value branches",
        "Properties of inverse trig functions",
        "sin⁻¹(x) ± sin⁻¹(y) formulas",
        "tan⁻¹(x) ± tan⁻¹(y) formulas",
        "Conversions between inverse trig functions"
      ]},
      { type: "ptype", label: "Question Types", items: [
        "Find principal value",
        "Simplify using properties",
        "Prove identities",
        "Solve equations involving inverse trig"
      ]}
    ]},
    { name: "Matrices", sections: [
      { type: "ex1",      label: "Ex 3.1",         count: 10 },
      { type: "ex2",      label: "Ex 3.2",         count: 22 },
      { type: "ex3",      label: "Ex 3.3",         count: 12 },
      { type: "ex4",      label: "Ex 3.4",         count: 1 },
      { type: "examples", label: "Solved Examples", count: 25 },
      { type: "misc",     label: "Miscellaneous",  count: 11 },
      { type: "concepts", label: "Core Concepts", items: [
        "Types of matrices (row, column, square, diagonal, scalar, identity, zero)",
        "Equality of matrices",
        "Addition, subtraction, scalar multiplication",
        "Matrix multiplication (non-commutative)",
        "Transpose of a matrix",
        "Symmetric & skew-symmetric matrices",
        "Elementary row/column operations",
        "Inverse using elementary operations"
      ]},
      { type: "ptype", label: "Question Types", items: [
        "Find unknown element (equality)",
        "Matrix algebra problems",
        "Prove A·A^T = I etc.",
        "Express matrix as symmetric + skew-symmetric",
        "Find inverse by elementary operations"
      ]}
    ]},
    { name: "Determinants", sections: [
      { type: "ex1",      label: "Ex 4.1",         count: 8 },
      { type: "ex2",      label: "Ex 4.2",         count: 5 },
      { type: "ex3",      label: "Ex 4.3",         count: 5 },
      { type: "ex4",      label: "Ex 4.4",         count: 18 },
      { type: "ex5",      label: "Ex 4.5",         count: 14 },
      { type: "examples", label: "Solved Examples", count: 19 },
      { type: "misc",     label: "Miscellaneous",  count: 9 },
      { type: "concepts", label: "Core Concepts", items: [
        "Determinant of 2×2 and 3×3 matrices",
        "Properties of determinants",
        "Area of triangle using determinants",
        "Minors and cofactors",
        "Adjoint of a matrix",
        "Inverse of a matrix (A⁻¹ = adj(A)/|A|)",
        "Consistency of system of linear equations",
        "Solving system using matrix method (Cramer / Inverse)"
      ]},
      { type: "ptype", label: "Question Types", items: [
        "Evaluate determinant using properties",
        "Prove identity (Δ = 0 or Δ = constant)",
        "Find inverse using adjoint",
        "Solve 3-variable system (matrix method)",
        "Consistency problems"
      ]}
    ]},
    { name: "Continuity and Differentiability", sections: [
      { type: "ex1",      label: "Ex 5.1",         count: 34 },
      { type: "ex2",      label: "Ex 5.2",         count: 10 },
      { type: "ex3",      label: "Ex 5.3",         count: 15 },
      { type: "ex4",      label: "Ex 5.4",         count: 10 },
      { type: "ex5",      label: "Ex 5.5",         count: 18 },
      { type: "ex6",      label: "Ex 5.6",         count: 11 },
      { type: "ex7",      label: "Ex 5.7",         count: 15 },
      { type: "examples", label: "Solved Examples", count: 43 },
      { type: "misc",     label: "Miscellaneous",  count: 22 },
      { type: "concepts", label: "Core Concepts", items: [
        "Continuity at a point & on interval",
        "Algebra of continuous functions",
        "Differentiability & relation with continuity",
        "Chain rule",
        "Derivatives of implicit functions",
        "Derivatives of inverse trig functions",
        "Logarithmic differentiation",
        "Derivatives of functions in parametric form",
        "Second order derivatives",
        "Rolle's theorem & Mean Value Theorem"
      ]},
      { type: "ptype", label: "Question Types", items: [
        "Check continuity at given point",
        "Find k for continuity",
        "Differentiate implicit functions",
        "Logarithmic differentiation (x^x type)",
        "Parametric differentiation",
        "Verify Rolle's / MVT"
      ]}
    ]},
    { name: "Application of Derivatives", sections: [
      { type: "ex1",      label: "Ex 6.1",         count: 18 },
      { type: "ex2",      label: "Ex 6.2",         count: 19 },
      { type: "ex3",      label: "Ex 6.3",         count: 10 },
      { type: "examples", label: "Solved Examples", count: 37 },
      { type: "misc",     label: "Miscellaneous",  count: 16 },
      { type: "concepts", label: "Core Concepts", items: [
        "Rate of change of quantities",
        "Increasing & decreasing functions",
        "Tangent & normal to a curve",
        "Maxima & minima – first derivative test",
        "Maxima & minima – second derivative test",
        "Absolute maxima & minima in closed interval",
        "Optimization problems (real life)"
      ]},
      { type: "ptype", label: "Question Types", items: [
        "Rate of change problems",
        "Find intervals of increase/decrease",
        "Equations of tangent & normal",
        "Local max/min problems",
        "Word problems (max area, min cost, etc.)"
      ]}
    ]},
    { name: "Integrals", sections: [
      { type: "ex1",      label: "Ex 7.1",         count: 22 },
      { type: "ex2",      label: "Ex 7.2",         count: 39 },
      { type: "ex3",      label: "Ex 7.3",         count: 24 },
      { type: "ex4",      label: "Ex 7.4",         count: 25 },
      { type: "ex5",      label: "Ex 7.5",         count: 23 },
      { type: "ex6",      label: "Ex 7.6",         count: 24 },
      { type: "ex7",      label: "Ex 7.7",         count: 11 },
      { type: "ex8",      label: "Ex 7.8",         count: 22 },
      { type: "ex9",      label: "Ex 7.9",         count: 10 },
      { type: "ex10",     label: "Ex 7.10",        count: 21 },
      { type: "examples", label: "Solved Examples", count: 42 },
      { type: "misc",     label: "Miscellaneous",  count: 40 },
      { type: "concepts", label: "Core Concepts", items: [
        "Integration as anti-derivative",
        "Standard integrals",
        "Integration by substitution",
        "Integration using trigonometric identities",
        "Integration by partial fractions",
        "Integration by parts (ILATE rule)",
        "Integration of special types: ∫dx/(x²±a²), ∫dx/√(x²±a²)",
        "Integration of ∫√(a²−x²)dx etc.",
        "Definite integral as limit of sum",
        "Fundamental theorem of calculus",
        "Properties of definite integrals"
      ]},
      { type: "ptype", label: "Question Types", items: [
        "Standard formulas application",
        "Substitution sums (∫f'(x)/f(x) etc.)",
        "Partial fractions integration",
        "Integration by parts",
        "Definite integrals using properties",
        "Limit of sum problems"
      ]}
    ]},
    { name: "Application of Integrals", sections: [
      { type: "ex1",      label: "Ex 8.1",         count: 4 },
      { type: "examples", label: "Solved Examples", count: 4 },
      { type: "misc",     label: "Miscellaneous",  count: 5 },
      { type: "concepts", label: "Core Concepts", items: [
        "Area under simple curves",
        "Area bounded by line and parabola",
        "Area bounded by line and circle/ellipse",
        "Area between two curves"
      ]},
      { type: "ptype", label: "Question Types", items: [
        "Area enclosed by curve & x-axis",
        "Area between two curves",
        "Standard region problems (parabola, ellipse, circle)"
      ]}
    ]},
    { name: "Differential Equations", sections: [
      { type: "ex1",      label: "Ex 9.1",         count: 12 },
      { type: "ex2",      label: "Ex 9.2",         count: 12 },
      { type: "ex3",      label: "Ex 9.3",         count: 23 },
      { type: "ex4",      label: "Ex 9.4",         count: 17 },
      { type: "ex5",      label: "Ex 9.5",         count: 19 },
      { type: "examples", label: "Solved Examples", count: 22 },
      { type: "misc",     label: "Miscellaneous",  count: 15 },
      { type: "concepts", label: "Core Concepts", items: [
        "Order & degree of differential equation",
        "General & particular solutions",
        "Formation of DE from given solution",
        "Variable separable method",
        "Homogeneous differential equations",
        "Linear differential equations (I.F. method)"
      ]},
      { type: "ptype", label: "Question Types", items: [
        "Find order & degree",
        "Form DE from given family of curves",
        "Solve variable separable",
        "Solve homogeneous DE",
        "Solve linear DE using I.F."
      ]}
    ]},
    { name: "Vector Algebra", sections: [
      { type: "ex1",      label: "Ex 10.1",        count: 5 },
      { type: "ex2",      label: "Ex 10.2",        count: 19 },
      { type: "examples", label: "Solved Examples", count: 30 },
      { type: "misc",     label: "Miscellaneous",  count: 19 },
      { type: "concepts", label: "Core Concepts", items: [
        "Scalars & vectors",
        "Position vector & direction cosines",
        "Types of vectors (zero, unit, equal, parallel, etc.)",
        "Addition of vectors",
        "Multiplication of vector by scalar",
        "Section formula (internal & external)",
        "Dot product (scalar product) & projection",
        "Cross product (vector product)",
        "Geometrical meaning – area of triangle/parallelogram"
      ]},
      { type: "ptype", label: "Question Types", items: [
        "Find magnitude / unit vector",
        "Section formula problems",
        "Angle between two vectors",
        "Projection of vector",
        "Area using cross product",
        "Coplanarity check"
      ]}
    ]},
    { name: "Three Dimensional Geometry", sections: [
      { type: "ex1",      label: "Ex 11.1",        count: 5 },
      { type: "ex2",      label: "Ex 11.2",        count: 15 },
      { type: "examples", label: "Solved Examples", count: 10 },
      { type: "misc",     label: "Miscellaneous",  count: 5 },
      { type: "concepts", label: "Core Concepts", items: [
        "Direction cosines & direction ratios",
        "Equation of line in space (vector & cartesian)",
        "Equation of line through two points",
        "Angle between two lines",
        "Shortest distance between two skew lines",
        "Distance between parallel lines"
      ]},
      { type: "ptype", label: "Question Types", items: [
        "Find DCs & DRs",
        "Equation of line through point parallel to vector",
        "Angle between lines",
        "Shortest distance between skew lines",
        "Foot of perpendicular & image of point in line"
      ]}
    ]},
    { name: "Linear Programming", sections: [
      { type: "ex1",      label: "Ex 12.1",        count: 10 },
      { type: "examples", label: "Solved Examples", count: 5 },
      { type: "misc",     label: "Miscellaneous",  count: 0 },
      { type: "concepts", label: "Core Concepts", items: [
        "Linear inequalities & half-plane",
        "LPP formulation",
        "Feasible & infeasible region",
        "Bounded & unbounded feasible region",
        "Optimal solution – corner point method"
      ]},
      { type: "ptype", label: "Question Types", items: [
        "Formulate LPP from word problem",
        "Plot constraints & find feasible region",
        "Find max/min using corner points",
        "Diet / transportation / manufacturing problems"
      ]}
    ]},
    { name: "Probability", sections: [
      { type: "ex1",      label: "Ex 13.1",        count: 17 },
      { type: "ex2",      label: "Ex 13.2",        count: 18 },
      { type: "ex3",      label: "Ex 13.3",        count: 14 },
      { type: "examples", label: "Solved Examples", count: 24 },
      { type: "misc",     label: "Miscellaneous",  count: 13 },
      { type: "concepts", label: "Core Concepts", items: [
        "Conditional probability",
        "Multiplication theorem on probability",
        "Independent events",
        "Total probability theorem",
        "Bayes' theorem",
        "Random variable & probability distribution",
        "Mean (expectation) of random variable",
        "Variance & standard deviation",
        "Bernoulli trials & Binomial distribution"
      ]},
      { type: "ptype", label: "Question Types", items: [
        "Conditional probability problems",
        "Independent events check",
        "Bayes' theorem (most asked)",
        "Probability distribution table",
        "Find mean & variance",
        "Binomial distribution sums"
      ]}
    ]}
  ]
};

const ENGLISH = {
  name: "English",
  chapters: [
    { name: "Reading Comprehension", sections: [
      { type: "items", label: "Topics", items: [
        "Factual passage practice (5 passages min)",
        "Discursive / opinion passage practice",
        "Literary passage practice",
        "Note-making format & abbreviations",
        "Summary writing practice",
        "Vocabulary building from passages"
      ]}
    ]},
    { name: "Writing Skills", sections: [
      { type: "items", label: "Formats to Master", items: [
        "Notice writing (50 words)",
        "Formal invitation & reply",
        "Informal invitation & reply",
        "Letter to editor",
        "Letter of complaint",
        "Letter of inquiry / order",
        "Job application + biodata",
        "Article writing (120–150 words)",
        "Report writing – newspaper",
        "Report writing – school event"
      ]}
    ]},
    { name: "Grammar", sections: [
      { type: "items", label: "Topics", items: [
        "Tenses (all 12 forms)",
        "Modals (can, could, may, must, should, ought to)",
        "Subject-verb agreement",
        "Active & Passive voice",
        "Direct & Indirect speech (narration)",
        "Determiners",
        "Prepositions",
        "Connectors / Conjunctions",
        "Error correction / Editing",
        "Gap filling / Sentence completion"
      ]}
    ]},
    { name: "Literature – Flamingo (Prose)", sections: [
      { type: "items", label: "Chapters", items: [
        "The Last Lesson – Alphonse Daudet",
        "Lost Spring – Anees Jung",
        "Deep Water – William Douglas",
        "The Rattrap – Selma Lagerlöf",
        "Indigo – Louis Fischer",
        "Poets and Pancakes – Asokamitran",
        "The Interview – Christopher Silvester",
        "Going Places – A.R. Barton"
      ]}
    ]},
    { name: "Literature – Flamingo (Poems)", sections: [
      { type: "items", label: "Poems", items: [
        "My Mother at Sixty-six – Kamala Das",
        "An Elementary School Classroom in a Slum – Stephen Spender",
        "Keeping Quiet – Pablo Neruda",
        "A Thing of Beauty – John Keats",
        "A Roadside Stand – Robert Frost",
        "Aunt Jennifer's Tigers – Adrienne Rich"
      ]}
    ]},
    { name: "Literature – Vistas", sections: [
      { type: "items", label: "Chapters", items: [
        "The Third Level – Jack Finney",
        "The Tiger King – Kalki",
        "Journey to the End of the Earth – Tishani Doshi",
        "The Enemy – Pearl S. Buck",
        "On the Face of It – Susan Hill",
        "Memories of Childhood – Zitkala-Sa & Bama"
      ]}
    ]}
  ]
};

const HINDI = {
  name: "Hindi",
  chapters: [
    { name: "आरोह भाग 2 – काव्य खंड", sections: [
      { type: "items", label: "कविताएँ", items: [
        "आत्मपरिचय – हरिवंशराय बच्चन",
        "एक गीत – हरिवंशराय बच्चन",
        "पतंग – आलोक धन्वा",
        "कविता के बहाने – कुँवर नारायण",
        "बात सीधी थी पर – कुँवर नारायण",
        "कैमरे में बंद अपाहिज – रघुवीर सहाय",
        "सहर्ष स्वीकारा है – मुक्तिबोध",
        "उषा – शमशेर बहादुर सिंह",
        "बादल राग – सूर्यकांत त्रिपाठी निराला",
        "कवितावली / लक्ष्मण-मूर्छा – तुलसीदास",
        "रुबाइयाँ / गज़ल – फ़िराक़ गोरखपुरी",
        "छोटा मेरा खेत / बगुलों के पंख – उमाशंकर जोशी"
      ]}
    ]},
    { name: "आरोह भाग 2 – गद्य खंड", sections: [
      { type: "items", label: "पाठ", items: [
        "भक्तिन – महादेवी वर्मा",
        "बाज़ार दर्शन – जैनेन्द्र कुमार",
        "काले मेघा पानी दे – धर्मवीर भारती",
        "पहलवान की ढोलक – फणीश्वरनाथ रेणु",
        "चार्ली चैप्लिन यानी हम सब – विष्णु खरे",
        "नमक – रजिया सज्जाद ज़हीर",
        "शिरीष के फूल – हजारी प्रसाद द्विवेदी",
        "श्रम विभाजन और जाति प्रथा – भीमराव अंबेडकर"
      ]}
    ]},
    { name: "वितान भाग 2", sections: [
      { type: "items", label: "पाठ", items: [
        "सिल्वर वैडिंग – मनोहर श्याम जोशी",
        "जूझ – आनंद यादव",
        "अतीत में दबे पाँव – ओम थानवी",
        "डायरी के पन्ने – ऐन फ्रैंक"
      ]}
    ]},
    { name: "व्याकरण", sections: [
      { type: "items", label: "विषय", items: [
        "अपठित गद्यांश",
        "अपठित काव्यांश",
        "जनसंचार माध्यम",
        "पत्रकारीय लेखन",
        "विशेष लेखन",
        "रचनात्मक लेखन (फीचर, रिपोर्ट)",
        "निबंध लेखन",
        "औपचारिक पत्र",
        "अनौपचारिक पत्र",
        "विज्ञापन लेखन"
      ]}
    ]}
  ]
};

/* ---------- STATE ---------- */
const DEFAULT_STATE = {
  dailyTargetHours: 7,
  mainGoalDate: "2026-08-31",
  exams: { 1: "2026-07-20", 2: "2026-09-15", 3: "2026-12-14", 4: "2027-01-11", 5: "" },
  schoolStart: "08:00", schoolEnd: "14:30",
  coachingStart: "16:30", coachingEnd: "19:00",
  coachingSubject: "Maths",
  holidays: [],
  // Manual daily hours log: { 'YYYY-MM-DD': hours }
  hoursLog: {},
  custom: {},
  checks: {},
  streak: 0,
  bestStreak: 0,
  lastGoalDate: null
};

/* ==========================================================
   PERSISTENCE LAYER — Triple-redundant local "backend"
   ----------------------------------------------------------
   1. IndexedDB   → primary store, survives even when
                    localStorage is wiped by browser cleanup.
   2. localStorage → mirror for instant sync access.
   3. SessionStorage → in-tab snapshot for crash recovery.

   Every save writes to all three. On load, we read from
   the freshest available source. This is our "backend".
   ========================================================== */

const STORE_KEY = "suhani_study_state_v3";
const DB_NAME = "SuhaniStudyDB";
const DB_VERSION = 1;
const DB_STORE = "state";

let _db = null;
let _saveTimer = null;
let _saveQueue = false;
let _lastSavedAt = 0;

/* ---- IndexedDB helpers ---- */
function openDB() {
  return new Promise((resolve) => {
    if (_db) return resolve(_db);
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(DB_STORE)) {
          db.createObjectStore(DB_STORE);
        }
      };
      req.onsuccess = (e) => { _db = e.target.result; resolve(_db); };
      req.onerror = () => { console.warn("IndexedDB unavailable"); resolve(null); };
    } catch (e) {
      console.warn("IndexedDB error:", e);
      resolve(null);
    }
  });
}

async function idbGet() {
  const db = await openDB();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(DB_STORE, "readonly");
      const req = tx.objectStore(DB_STORE).get(STORE_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    } catch (e) { resolve(null); }
  });
}

async function idbSet(value) {
  const db = await openDB();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).put(value, STORE_KEY);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch (e) { resolve(false); }
  });
}

/* ---- Sync load (called before async IDB resolves) ---- */
function loadStateSync() {
  // Priority: sessionStorage > localStorage v3 > v2 > v1
  const tryParse = (raw) => { try { return raw ? JSON.parse(raw) : null; } catch { return null; } };
  const session = tryParse(sessionStorage.getItem(STORE_KEY));
  const v3 = tryParse(localStorage.getItem(STORE_KEY));
  const v2 = tryParse(localStorage.getItem("suhani_study_state_v2"));
  const v1 = tryParse(localStorage.getItem("suhani_study_state_v1"));
  const found = session || v3 || v2 || v1;
  if (!found) return JSON.parse(JSON.stringify(DEFAULT_STATE));
  return Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), found);
}

/* ---- Async IDB hydration (runs after sync load) ---- */
async function hydrateFromIDB() {
  try {
    const idbVal = await idbGet();
    if (!idbVal) {
      // First time using IDB — push current state into it
      await idbSet(state);
      return false;
    }
    // If IDB has newer or richer data, prefer it
    const idbChecksum = Object.keys(idbVal.checks || {}).length + Object.keys(idbVal.hoursLog || {}).length;
    const localChecksum = Object.keys(state.checks || {}).length + Object.keys(state.hoursLog || {}).length;
    if (idbChecksum > localChecksum) {
      state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), idbVal);
      // re-render everything since data changed
      try { renderTopBar(); renderHome(); } catch {}
      console.info("State hydrated from IndexedDB (fresher than local).");
      return true;
    }
  } catch (e) { console.warn("Hydration failed:", e); }
  return false;
}

/* ---- Save (debounced, writes to all 3 layers) ---- */
function saveState(immediate = false) {
  _saveQueue = true;
  if (immediate) return doSave();
  if (_saveTimer) return;
  _saveTimer = setTimeout(doSave, 200);
}

function doSave() {
  _saveTimer = null;
  if (!_saveQueue) return;
  _saveQueue = false;
  const snapshot = JSON.stringify(state);
  try { localStorage.setItem(STORE_KEY, snapshot); } catch (e) { console.warn("localStorage full:", e); }
  try { sessionStorage.setItem(STORE_KEY, snapshot); } catch {}
  // Async IDB write (fire and forget)
  idbSet(state).then(ok => { if (ok) _lastSavedAt = Date.now(); });
  // Update save indicator
  updateSaveIndicator();
}

function updateSaveIndicator() {
  const el = document.getElementById("saveStatus");
  if (!el) return;
  el.textContent = "✓ Saved";
  el.classList.add("saved");
  clearTimeout(updateSaveIndicator._t);
  updateSaveIndicator._t = setTimeout(() => {
    el.classList.remove("saved");
  }, 1500);
}

/* ---- Save on every page-leave event for max safety ---- */
function setupSaveGuards() {
  window.addEventListener("beforeunload", () => doSave());
  window.addEventListener("pagehide",     () => doSave());
  window.addEventListener("visibilitychange", () => { if (document.hidden) doSave(); });
  window.addEventListener("blur",         () => doSave());
}

let state = loadStateSync();

/* ---------- HELPERS ---------- */
function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function daysBetween(dateStr) {
  if (!dateStr) return null;
  const target = new Date(dateStr + "T00:00:00");
  const now = new Date();
  now.setHours(0,0,0,0);
  return Math.ceil((target - now) / (1000*60*60*24));
}
function todayHours() {
  return state.hoursLog[todayStr()] || 0;
}
function fmtHours(h) {
  const hours = Math.floor(h);
  const mins = Math.round((h - hours) * 60);
  return `${hours}h ${mins}m`;
}
function uid(subjectIdx, chapterIdx, sectionKey, itemIdx) {
  return `${subjectIdx}_${chapterIdx}_${sectionKey}_${itemIdx}`;
}
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { t.hidden = true; }, 2400);
}

/* ---------- NAVIGATION ---------- */
function setupNav() {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.view;
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === `view-${view}`));
      document.getElementById("sidebar").classList.remove("open");
      if (view === "home") renderHome();
      if (view === "planner") renderPlanner();
      if (view === "analysis") renderAnalysis();
      if (view === "settings") renderSettings();
    });
  });
  document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });
}

/* ---------- TOP BAR ---------- */
function renderTopBar() {
  const now = new Date();
  const opts = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
  document.getElementById("dateText").textContent = now.toLocaleDateString("en-IN", opts);
  const hour = now.getHours();
  let greet = "Hi";
  if (hour < 12) greet = "Good morning";
  else if (hour < 17) greet = "Good afternoon";
  else greet = "Good evening";
  document.getElementById("greetingText").textContent = `${greet}, Suhani`;

  const todayH = todayHours();
  const targetH = state.dailyTargetHours;
  const pct = Math.min(1, todayH / targetH);
  document.getElementById("hoursText").textContent = `${todayH.toFixed(1)}h`;
  document.getElementById("hoursTargetText").textContent = `/ ${targetH}h`;
  const ring = document.getElementById("hoursRing");
  const circ = 2 * Math.PI * 26;
  ring.style.strokeDasharray = circ;
  ring.style.strokeDashoffset = circ * (1 - pct);
  if (pct >= 1) ring.style.stroke = "var(--neon-green)";
  else if (pct >= 0.5) ring.style.stroke = "var(--neon-purple)";
  else ring.style.stroke = "var(--neon-pink)";
}

/* ---------- HOURS LOGGER ---------- */
function setupHoursLogger() {
  document.getElementById("logAddHours").addEventListener("click", () => {
    const inp = document.getElementById("logHoursInput");
    const val = parseFloat(inp.value);
    if (isNaN(val) || val <= 0) return showToast("Enter valid hours");
    const today = todayStr();
    state.hoursLog[today] = Math.min(24, (state.hoursLog[today] || 0) + val);
    saveState();
    inp.value = "";
    renderHome();
    renderTopBar();
    showToast(`+${val}h logged. Total today: ${state.hoursLog[today].toFixed(1)}h`);
    checkDailyTarget();
  });
  document.getElementById("logResetToday").addEventListener("click", () => {
    if (!confirm("Reset today's logged hours to 0?")) return;
    state.hoursLog[todayStr()] = 0;
    saveState();
    renderHome();
    renderTopBar();
    showToast("Today's hours reset");
  });
  document.getElementById("logSetHours").addEventListener("click", () => {
    const inp = document.getElementById("logHoursInput");
    const val = parseFloat(inp.value);
    if (isNaN(val) || val < 0) return showToast("Enter valid hours");
    state.hoursLog[todayStr()] = Math.min(24, val);
    saveState();
    inp.value = "";
    renderHome();
    renderTopBar();
    showToast(`Set today to ${val}h`);
  });

  // Quick add buttons
  document.querySelectorAll(".quick-add-btn").forEach(b => {
    b.addEventListener("click", () => {
      const add = parseFloat(b.dataset.add);
      const today = todayStr();
      state.hoursLog[today] = Math.min(24, (state.hoursLog[today] || 0) + add);
      saveState();
      renderHome();
      renderTopBar();
      showToast(`+${add}h logged`);
      checkDailyTarget();
    });
  });
}

function checkDailyTarget() {
  const targetH = state.dailyTargetHours;
  const todayH = todayHours();
  const overlay = document.getElementById("strictOverlay");
  const shell = document.querySelector(".app-shell");
  const hour = new Date().getHours();
  // Show overlay only in evening (≥18) if target not met
  if (todayH < targetH && hour >= 18) {
    overlay.hidden = false;
    shell.classList.add("dim");
    const pct = Math.min(100, (todayH / targetH) * 100);
    document.getElementById("opFill").style.width = pct + "%";
    document.getElementById("opProgressText").textContent = `${todayH.toFixed(1)}h / ${targetH}h`;
    const remaining = targetH - todayH;
    document.getElementById("overlayMsg").textContent =
      remaining > 1
        ? `You haven't completed today's training. ${remaining.toFixed(1)} more hours needed. Put the phone down and finish.`
        : `Almost there! Just ${Math.round(remaining*60)} minutes left. Finish strong.`;
  } else {
    overlay.hidden = true;
    shell.classList.remove("dim");
  }
}

document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "overlayDismiss") {
    document.getElementById("strictOverlay").hidden = true;
    document.querySelector(".app-shell").classList.remove("dim");
  }
  if (e.target && e.target.id === "overlayLogNow") {
    document.getElementById("strictOverlay").hidden = true;
    document.querySelector(".app-shell").classList.remove("dim");
    // jump to home & focus input
    document.querySelector('.nav-btn[data-view="home"]').click();
    setTimeout(() => document.getElementById("logHoursInput")?.focus(), 200);
  }
});

/* ---------- MOTIVATION ---------- */
function showMotivation() {
  const msg = COACH_MESSAGES[Math.floor(Math.random() * COACH_MESSAGES.length)];
  document.getElementById("motivationText").textContent = `"${msg}"`;
  document.getElementById("sidebarQuote").textContent = msg.length > 60 ? msg.slice(0,57) + "..." : msg;
}
function setupMotivation() {
  document.getElementById("newMessage").addEventListener("click", showMotivation);
}

/* ---------- HOME ---------- */
function renderHome() {
  renderTopBar();
  document.getElementById("mainGoalLabel").textContent = "Complete PCM Syllabus";
  document.getElementById("mainGoalDate").textContent = `by ${new Date(state.mainGoalDate + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}`;
  const goalDays = daysBetween(state.mainGoalDate);
  document.getElementById("mainGoalCountdown").textContent = goalDays !== null ? `${goalDays} days` : "—";
  for (let i = 1; i <= 5; i++) {
    const d = state.exams[i];
    document.getElementById(`exam${i}Date`).textContent = d ? new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "—";
    const days = daysBetween(d);
    document.getElementById(`exam${i}Countdown`).textContent = days !== null ? (days >= 0 ? `${days}d` : "Past") : "—";
  }

  // Today's hours display
  const todayH = todayHours();
  document.getElementById("todayHoursDisplay").textContent = todayH.toFixed(1) + "h";
  document.getElementById("todayHoursTarget").textContent = `Target: ${state.dailyTargetHours}h`;
  const pct = Math.min(100, (todayH / state.dailyTargetHours) * 100);
  document.getElementById("todayHoursBar").style.width = pct + "%";

  // Weekly mini stats
  renderWeekStats();

  // Streak bar
  renderStreakBar();

  // Subject snapshots
  const snap = document.getElementById("homeSubjectSnapshots");
  const subjects = [
    { key: "physics", icon: "⚛️", label: "Physics" },
    { key: "chemistry", icon: "🧪", label: "Chemistry" },
    { key: "maths", icon: "📐", label: "Maths" }
  ];
  snap.innerHTML = subjects.map(s => {
    const data = computeSubjectPct(s.key);
    return `<div class="snap">
      <div class="snap-icon">${s.icon}</div>
      <div class="snap-info">
        <h4>${s.label}</h4>
        <div class="snap-pct">${data.pct}%</div>
        <div class="snap-bar"><div class="snap-bar-fill" style="width:${data.pct}%"></div></div>
      </div>
    </div>`;
  }).join("");
}

function renderWeekStats() {
  const wrap = document.getElementById("weekStats");
  if (!wrap) return;
  const days = ["M","T","W","T","F","S","S"];
  const today = new Date();
  const dow = (today.getDay() + 6) % 7; // 0=Mon
  let html = "";
  let weekTotal = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - dow + i);
    const key = dateKey(d);
    const h = state.hoursLog[key] || 0;
    weekTotal += h;
    const pct = Math.min(100, (h / state.dailyTargetHours) * 100);
    const isToday = key === todayStr();
    const future = d > today && !isToday;
    html += `<div class="day-stat ${isToday ? 'today' : ''} ${future ? 'future' : ''}">
      <div class="day-bar-wrap"><div class="day-bar" style="height:${pct}%"></div></div>
      <span class="day-label">${days[i]}</span>
      <span class="day-hours">${h > 0 ? h.toFixed(1) : '·'}</span>
    </div>`;
  }
  wrap.innerHTML = html;
  const wt = document.getElementById("weekTotal");
  if (wt) wt.textContent = `${weekTotal.toFixed(1)}h`;
}

/* ---------- STREAK BAR ----------
   Computes a daily streak based on hours logged ≥ target.
   Renders 30-day calendar dots + current/best streak counter. */
function computeStreak() {
  const target = state.dailyTargetHours;
  let current = 0, best = 0, running = 0;
  // sort dates ascending
  const keys = Object.keys(state.hoursLog).sort();
  if (keys.length === 0) return { current: 0, best: 0 };

  // Build a Set of "hit days"
  const hitDays = new Set(keys.filter(k => state.hoursLog[k] >= target));

  // Walk backwards from today to find current streak
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const k = dateKey(d);
    if (hitDays.has(k)) current++;
    else if (i === 0) {
      // today not yet completed — don't break streak yet, but don't count it
      continue;
    } else break;
  }

  // Best streak: walk all hit days chronologically
  const sortedHits = [...hitDays].sort();
  let prev = null;
  for (const k of sortedHits) {
    if (prev) {
      const diff = (new Date(k) - new Date(prev)) / 86400000;
      if (diff === 1) running++;
      else running = 1;
    } else running = 1;
    if (running > best) best = running;
    prev = k;
  }
  return { current, best };
}

function renderStreakBar() {
  const wrap = document.getElementById("streakBar");
  if (!wrap) return;
  const target = state.dailyTargetHours;
  const today = new Date();
  const DAYS_SHOWN = 30;
  let html = "";
  for (let i = DAYS_SHOWN - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const k = dateKey(d);
    const h = state.hoursLog[k] || 0;
    const isToday = k === todayStr();
    let level = "miss";
    if (h >= target) level = "hit";
    else if (h >= target * 0.7) level = "near";
    else if (h > 0) level = "low";
    else level = "miss";
    const dayLabel = d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
    html += `<div class="streak-cell streak-${level} ${isToday ? 'streak-today' : ''}"
      title="${dayLabel} — ${h.toFixed(1)}h / ${target}h"></div>`;
  }
  wrap.innerHTML = html;

  const s = computeStreak();
  state.streak = s.current;
  state.bestStreak = Math.max(state.bestStreak || 0, s.best, s.current);

  const cur = document.getElementById("streakCurrent");
  const best = document.getElementById("streakBest");
  if (cur) cur.textContent = s.current;
  if (best) best.textContent = state.bestStreak;

  // Flame intensity
  const flame = document.getElementById("streakFlame");
  if (flame) {
    if (s.current >= 14) flame.textContent = "🔥🔥🔥";
    else if (s.current >= 7) flame.textContent = "🔥🔥";
    else if (s.current >= 3) flame.textContent = "🔥";
    else if (s.current >= 1) flame.textContent = "✨";
    else flame.textContent = "💤";
  }
}

function dateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/* ---------- COMPUTE PROGRESS ---------- */
const SUBJECTS = { chemistry: CHEMISTRY, physics: PHYSICS, maths: MATHS, english: ENGLISH, hindi: HINDI };
const SUB_KEYS = ["chemistry", "physics", "maths", "english", "hindi"];

function subjectIndex(key) { return SUB_KEYS.indexOf(key); }

function computeSubjectPct(key) {
  const data = SUBJECTS[key];
  if (!data) return { pct: 0, total: 0, done: 0, qsTotal: 0, qsDone: 0 };
  let total = 0, done = 0, qsTotal = 0, qsDone = 0;
  const subIdx = subjectIndex(key);
  data.chapters.forEach((ch, ci) => {
    ch.sections.forEach((sec) => {
      const sectionKey = sec.type;
      if (sec.count !== undefined && sec.count > 0) {
        total += sec.count; qsTotal += sec.count;
        for (let i = 0; i < sec.count; i++) {
          if (state.checks[uid(subIdx, ci, sectionKey, i)]) { done++; qsDone++; }
        }
      } else if (sec.items) {
        total += sec.items.length;
        sec.items.forEach((it, ii) => {
          if (state.checks[uid(subIdx, ci, sectionKey + "_custom", ii)]) done++;
        });
        const customKey = `${key}_${ci}_${sectionKey}_custom`;
        const customs = state.custom[customKey] || [];
        total += customs.length;
        customs.forEach(c => { if (c.done) done++; });
      }
      // editable lectures (count:0 + editable:true) – use custom items
      if (sec.editable && sec.count === 0) {
        const customKey = `${key}_${ci}_${sectionKey}_custom`;
        const customs = state.custom[customKey] || [];
        // already counted via items above? No - this branch is for count===0 with no items.
        // Add only if not already added:
        if (!sec.items) {
          total += customs.length;
          customs.forEach(c => { if (c.done) done++; });
        }
      }
    });
  });
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return { pct, total, done, qsTotal, qsDone };
}

function computeChapterPct(subjectKey, chapterIdx) {
  const data = SUBJECTS[subjectKey];
  const ch = data.chapters[chapterIdx];
  let total = 0, done = 0;
  const subIdx = subjectIndex(subjectKey);
  ch.sections.forEach((sec) => {
    const sectionKey = sec.type;
    if (sec.count !== undefined && sec.count > 0) {
      total += sec.count;
      for (let i = 0; i < sec.count; i++) {
        if (state.checks[uid(subIdx, chapterIdx, sectionKey, i)]) done++;
      }
    } else if (sec.items) {
      total += sec.items.length;
      sec.items.forEach((it, ii) => {
        if (state.checks[uid(subIdx, chapterIdx, sectionKey + "_custom", ii)]) done++;
      });
      const customKey = `${subjectKey}_${chapterIdx}_${sectionKey}_custom`;
      const customs = state.custom[customKey] || [];
      total += customs.length;
      customs.forEach(c => { if (c.done) done++; });
    }
    if (sec.editable && sec.count === 0 && !sec.items) {
      const customKey = `${subjectKey}_${chapterIdx}_${sectionKey}_custom`;
      const customs = state.custom[customKey] || [];
      total += customs.length;
      customs.forEach(c => { if (c.done) done++; });
    }
  });
  return { total, done, pct: total > 0 ? Math.round((done/total)*100) : 0 };
}

/* ---------- PLANNER ---------- */
let activeSubject = "chemistry";

function setupPlannerTabs() {
  document.querySelectorAll(".stab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".stab").forEach(b => b.classList.toggle("active", b === btn));
      activeSubject = btn.dataset.subject;
      renderPlanner();
    });
  });
}

function renderPlanner() {
  const subPct = computeSubjectPct(activeSubject);
  document.getElementById("spFill").style.width = subPct.pct + "%";
  document.getElementById("spText").textContent = `${subPct.pct}% Complete · ${subPct.done}/${subPct.total} items`;

  const list = document.getElementById("chaptersList");
  const data = SUBJECTS[activeSubject];
  list.innerHTML = data.chapters.map((ch, ci) => {
    const cp = computeChapterPct(activeSubject, ci);
    const circ = 2 * Math.PI * 18;
    const collapsed = cp.pct === 100 ? "" : ""; // all expanded by default
    return `<details class="chapter" ${cp.pct < 100 ? 'open' : ''}>
      <summary class="chapter-head">
        <div class="chapter-title">
          <div class="chapter-num">${ci+1}</div>
          <div>
            <h4>${ch.name}</h4>
            <p>${cp.done} / ${cp.total} items completed</p>
          </div>
        </div>
        <div class="chapter-stat">
          <div class="ring-wrap">
            <svg viewBox="0 0 44 44">
              <circle class="ring-bg" cx="22" cy="22" r="18"/>
              <circle class="ring-fg" cx="22" cy="22" r="18"
                style="stroke-dasharray:${circ}; stroke-dashoffset:${circ * (1 - cp.pct/100)}"/>
            </svg>
            <div class="ring-text">${cp.pct}%</div>
          </div>
          <span class="chevron">▾</span>
        </div>
      </summary>
      <div class="chapter-body">
        ${ch.sections.map((sec) => renderSection(activeSubject, ci, sec)).join("")}
      </div>
    </details>`;
  }).join("");

  // Use single delegated listener for performance (no full re-render on every tick)
  if (!list._delegated) {
    list._delegated = true;
    list.addEventListener("change", (e) => {
      if (e.target.matches('input[type="checkbox"]')) {
        const id = e.target.dataset.id;
        const customMarker = e.target.dataset.custom;
        if (customMarker) {
          const [customKey, idx] = customMarker.split("|");
          if (state.custom[customKey] && state.custom[customKey][+idx]) {
            state.custom[customKey][+idx].done = e.target.checked;
          }
        } else if (id) {
          state.checks[id] = e.target.checked;
        }
        // Update only the visual class + chapter % (no full re-render)
        const label = e.target.closest('.check-item');
        if (label) label.classList.toggle('checked', e.target.checked);
        const chapter = e.target.closest('.chapter');
        if (chapter) updateChapterRing(chapter);
        updateSubjectBar();
        saveState();
      }
    });
  }

  list.querySelectorAll(".custom-add-form").forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const ci = +form.dataset.ci;
      const sectionKey = form.dataset.sec;
      const input = form.querySelector("input[type=text]");
      const label = input.value.trim();
      if (!label) return;
      const key = `${activeSubject}_${ci}_${sectionKey}_custom`;
      if (!state.custom[key]) state.custom[key] = [];
      state.custom[key].push({ label, done: false });
      saveState();
      input.value = "";
      renderPlanner();
      showToast("Custom task added!");
    });
  });

  list.querySelectorAll(".lectures-edit-form").forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const ci = +form.dataset.ci;
      const sectionKey = form.dataset.sec;
      const newCount = +form.querySelector("input[type=number]").value;
      const customKey = `${activeSubject}_${ci}_${sectionKey}_custom`;
      const existing = state.custom[customKey] || [];
      if (newCount > existing.length) {
        for (let i = existing.length; i < newCount; i++) existing.push({ label: `Lecture ${i+1}`, done: false });
      } else if (newCount < existing.length) {
        existing.length = newCount;
      }
      state.custom[customKey] = existing;
      saveState();
      renderPlanner();
      showToast(`Set to ${newCount} lectures`);
    });
  });
}

/* ---- Lightweight updaters (no full re-render) ---- */
function updateChapterRing(chapterEl) {
  const chapters = Array.from(document.querySelectorAll('.chapter'));
  const ci = chapters.indexOf(chapterEl);
  if (ci < 0) return;
  const cp = computeChapterPct(activeSubject, ci);
  const ringFg = chapterEl.querySelector('.chapter-stat .ring-fg');
  const ringText = chapterEl.querySelector('.chapter-stat .ring-text');
  const subtitle = chapterEl.querySelector('.chapter-title p');
  if (ringFg) {
    const circ = 2 * Math.PI * 18;
    ringFg.style.strokeDasharray = circ;
    ringFg.style.strokeDashoffset = circ * (1 - cp.pct/100);
  }
  if (ringText) ringText.textContent = cp.pct + '%';
  if (subtitle) subtitle.textContent = `${cp.done} / ${cp.total} items completed`;
}
function updateSubjectBar() {
  const subPct = computeSubjectPct(activeSubject);
  const fill = document.getElementById('spFill');
  const text = document.getElementById('spText');
  if (fill) fill.style.width = subPct.pct + '%';
  if (text) text.textContent = `${subPct.pct}% Complete · ${subPct.done}/${subPct.total} items`;
}

function renderSection(subjectKey, chapterIdx, sec) {
  const subIdx = subjectIndex(subjectKey);
  const sectionKey = sec.type;
  let html = `<div class="chapter-section">
    <h5>${sec.label} <span class="cs-count">${sec.count !== undefined ? sec.count : (sec.items ? sec.items.length : 0)} items</span></h5>`;

  // Numbered counted items
  if (sec.count !== undefined && sec.count > 0) {
    const items = [];
    for (let i = 0; i < sec.count; i++) {
      const id = uid(subIdx, chapterIdx, sectionKey, i);
      const checked = !!state.checks[id];
      items.push(`<label class="check-item ${checked ? "checked" : ""}">
        <input type="checkbox" data-id="${id}" ${checked ? "checked" : ""}/>
        <span>Q${i+1}</span>
      </label>`);
    }
    if (sec.count > 20) {
      for (let start = 0; start < sec.count; start += 10) {
        const end = Math.min(start + 10, sec.count);
        html += `<p class="qgroup-label">Q${start+1}–Q${end}</p>`;
        html += `<div class="checkgrid">${items.slice(start, end).join("")}</div>`;
      }
    } else {
      html += `<div class="checkgrid">${items.join("")}</div>`;
    }
  }

  // Named items
  if (sec.items) {
    html += `<div class="checkgrid wide">`;
    sec.items.forEach((it, ii) => {
      const id = uid(subIdx, chapterIdx, sectionKey + "_custom", ii);
      const checked = !!state.checks[id];
      html += `<label class="check-item wide ${checked ? "checked" : ""}">
        <input type="checkbox" data-id="${id}" ${checked ? "checked" : ""}/>
        <span>${it}</span>
      </label>`;
    });
    html += `</div>`;
  }

  // Custom additions
  const customKey = `${subjectKey}_${chapterIdx}_${sectionKey}_custom`;
  const customs = state.custom[customKey] || [];
  if (customs.length > 0) {
    html += `<div class="checkgrid wide" style="margin-top:8px">`;
    customs.forEach((c, idx) => {
      html += `<label class="check-item wide ${c.done ? "checked" : ""}">
        <input type="checkbox" data-custom="${customKey}|${idx}" ${c.done ? "checked" : ""}/>
        <span>${c.label}</span>
      </label>`;
    });
    html += `</div>`;
  }

  // Special: editable lectures count
  if (sec.editable && sec.count === 0) {
    html += `<form class="lectures-edit-form custom-add" data-ci="${chapterIdx}" data-sec="${sectionKey}" style="margin-top:8px">
      <input type="number" min="0" max="200" value="${customs.length}" placeholder="Total lectures"/>
      <button type="submit">Set Total</button>
    </form>`;
  }

  // Add-item input
  html += `<form class="custom-add-form custom-add" data-ci="${chapterIdx}" data-sec="${sectionKey}">
    <input type="text" placeholder="+ Add custom item" required/>
    <button type="submit">Add</button>
  </form>`;

  html += `</div>`;
  return html;
}

/* ---------- SCHEDULE ---------- */
function renderSchedule() {
  const grid = document.getElementById("scheduleGrid");
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const slots = [
    { time: "06–08", start: 6,  end: 8  },
    { time: "08–14", start: 8,  end: 14 },
    { time: "14–16", start: 14, end: 16 },
    { time: "16–19", start: 16, end: 19 },
    { time: "19–21", start: 19, end: 21 },
    { time: "21–23", start: 21, end: 23 }
  ];
  const todayDow = (new Date().getDay() + 6) % 7;

  let html = `<div class="sg-head">Time</div>`;
  days.forEach((d, i) => {
    html += `<div class="sg-head${i===todayDow ? " sg-today" : ""}">${d}</div>`;
  });

  slots.forEach(slot => {
    html += `<div class="sg-time">${slot.time}</div>`;
    days.forEach((_, di) => {
      const isSunday = di === 6;
      let cls = "rest", label = "🌙 Rest";
      if (isSunday) {
        if (slot.start >= 9 && slot.end <= 21) { cls = "study"; label = "📖 Deep Study"; }
        else { cls = "rest"; label = "🌙 Rest"; }
      } else {
        const schoolStart = parseHour(state.schoolStart);
        const schoolEnd = parseHour(state.schoolEnd);
        const coachingStart = parseHour(state.coachingStart);
        const coachingEnd = parseHour(state.coachingEnd);
        if (slot.end <= schoolStart) { cls = "study"; label = "📖 Self Study"; }
        else if (slot.start >= schoolStart && slot.end <= schoolEnd) { cls = "school"; label = "🏫 School"; }
        else if (slot.start >= coachingStart && slot.end <= coachingEnd) { cls = "coaching"; label = "📚 Coaching"; }
        else if (slot.start >= schoolEnd && slot.end <= coachingStart) { cls = "study"; label = "📖 Self Study"; }
        else if (slot.start >= coachingEnd) { cls = "study"; label = "📖 Self Study"; }
        else { cls = "rest"; label = "🌙 Rest"; }
      }
      html += `<div class="sg-cell ${cls}">${label}</div>`;
    });
  });
  grid.innerHTML = html;
}
function parseHour(t) {
  const [h, m] = t.split(":").map(Number);
  return h + m/60;
}

/* ---------- ANALYSIS ---------- */
function renderAnalysis() {
  const physP = computeSubjectPct("physics");
  const chemP = computeSubjectPct("chemistry");
  const mathP = computeSubjectPct("maths");
  const overallPct = Math.round((physP.pct + chemP.pct + mathP.pct) / 3);

  document.getElementById("overallPct").textContent = overallPct + "%";
  const circ = 2 * Math.PI * 52;
  document.getElementById("overallRing").style.strokeDasharray = circ;
  document.getElementById("overallRing").style.strokeDashoffset = circ * (1 - overallPct/100);

  // Trend
  const goalDays = daysBetween(state.mainGoalDate);
  const totalDays = 180; // default training window
  const expectedPct = goalDays !== null && goalDays > 0
    ? Math.max(0, Math.min(100, Math.round(((totalDays - goalDays) / totalDays) * 100)))
    : 100;
  const trendEl = document.getElementById("trendText");
  if (overallPct >= expectedPct + 5) {
    trendEl.textContent = `🚀 AHEAD of schedule — keep this momentum!`;
    trendEl.className = "trend-text on-track";
  } else if (overallPct >= expectedPct - 5) {
    trendEl.textContent = `✅ ON TRACK. Stay consistent, no complacency.`;
    trendEl.className = "trend-text on-track";
  } else if (overallPct >= expectedPct - 15) {
    trendEl.textContent = `⚠️ Slightly behind. Push 1 extra hour daily to recover.`;
    trendEl.className = "trend-text slightly";
  } else {
    trendEl.textContent = `🔥 Behind schedule. Discipline starts now.`;
    trendEl.className = "trend-text behind";
  }

  ["physics","chemistry","maths"].forEach(key => {
    const sp = computeSubjectPct(key);
    document.getElementById(`pct${cap(key)}`).textContent = sp.pct + "%";
    const c = 2 * Math.PI * 52;
    document.getElementById(`ring${cap(key)}`).style.strokeDasharray = c;
    document.getElementById(`ring${cap(key)}`).style.strokeDashoffset = c * (1 - sp.pct/100);
    document.getElementById(`qs${cap(key)}`).textContent = `${sp.qsDone}/${sp.qsTotal}`;
  });

  // Chapter rings
  const grid = document.getElementById("chapterRingsGrid");
  let html = "";
  ["physics","chemistry","maths"].forEach(key => {
    const data = SUBJECTS[key];
    data.chapters.forEach((ch, ci) => {
      const cp = computeChapterPct(key, ci);
      const c = 2 * Math.PI * 38;
      const shortName = ch.name.length > 22 ? ch.name.slice(0,20)+"…" : ch.name;
      html += `<div class="cr-card">
        <div class="cr-subject ${key}">${key.toUpperCase()}</div>
        <h5>${ci+1}. ${shortName}</h5>
        <div class="ring-wrap">
          <svg viewBox="0 0 90 90">
            <circle class="ring-bg" cx="45" cy="45" r="38"/>
            <circle class="ring-fg ring-${key}" cx="45" cy="45" r="38"
              style="stroke-dasharray:${c}; stroke-dashoffset:${c * (1 - cp.pct/100)}"/>
          </svg>
          <div class="ring-text">${cp.pct}%</div>
        </div>
        <p class="muted" style="font-size:11px;margin-top:6px">${cp.done}/${cp.total}</p>
      </div>`;
    });
  });
  grid.innerHTML = html;

  // Stats
  const totalQs = physP.qsTotal + chemP.qsTotal + mathP.qsTotal;
  const doneQs = physP.qsDone + chemP.qsDone + mathP.qsDone;
  document.getElementById("statQs").textContent = `${doneQs} / ${totalQs}`;

  const totalItems = physP.total + chemP.total + mathP.total;
  const doneItems = physP.done + chemP.done + mathP.done;
  document.getElementById("statItems").textContent = `${doneItems} / ${totalItems}`;

  // Total hours logged (all-time)
  const totalLogged = Object.values(state.hoursLog).reduce((a,b)=>a+b, 0);
  document.getElementById("statHours").textContent = `${totalLogged.toFixed(1)}h`;

  // Streak
  document.getElementById("statStreak").textContent = `${state.streak || 0} days`;
}

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

/* ---------- SETTINGS ---------- */
function setupSettings() {
  const map = {
    setMainGoalDate: "mainGoalDate",
    setDailyTarget: "dailyTargetHours",
    setExam1: "exams.1", setExam2: "exams.2", setExam3: "exams.3", setExam4: "exams.4", setExam5: "exams.5",
    setSchoolStart: "schoolStart", setSchoolEnd: "schoolEnd",
    setCoachingStart: "coachingStart", setCoachingEnd: "coachingEnd", setCoachingSubject: "coachingSubject"
  };
  Object.entries(map).forEach(([id, path]) => {
    const el = document.getElementById(id);
    el.addEventListener("change", () => {
      const val = id === "setDailyTarget" ? +el.value : el.value;
      setByPath(state, path, val);
      saveState();
      showToast("Saved!");
      renderTopBar();
      renderSchedule();
    });
  });

  document.getElementById("addHoliday").addEventListener("click", () => {
    const date = document.getElementById("setHolidayDate").value;
    const label = document.getElementById("setHolidayLabel").value.trim() || "Holiday";
    if (!date) return showToast("Pick a date first");
    state.holidays.push({ date, label });
    saveState();
    document.getElementById("setHolidayDate").value = "";
    document.getElementById("setHolidayLabel").value = "";
    renderHolidayList();
    showToast("Holiday added!");
  });

  document.getElementById("resetAll").addEventListener("click", async () => {
    if (!confirm("Reset ALL progress? This cannot be undone.")) return;
    localStorage.removeItem(STORE_KEY);
    localStorage.removeItem("suhani_study_state_v2");
    localStorage.removeItem("suhani_study_state_v1");
    sessionStorage.removeItem(STORE_KEY);
    try {
      const db = await openDB();
      if (db) {
        const tx = db.transaction(DB_STORE, "readwrite");
        tx.objectStore(DB_STORE).delete(STORE_KEY);
      }
    } catch {}
    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    saveState(true);
    renderSettings();
    renderHome();
    renderSchedule();
    showToast("All data reset.");
  });
}

function setByPath(obj, path, val) {
  const parts = path.split(".");
  let o = obj;
  for (let i = 0; i < parts.length - 1; i++) o = o[parts[i]];
  o[parts[parts.length - 1]] = val;
}

function renderSettings() {
  document.getElementById("setMainGoalDate").value = state.mainGoalDate;
  document.getElementById("setDailyTarget").value = state.dailyTargetHours;
  for (let i = 1; i <= 5; i++) document.getElementById(`setExam${i}`).value = state.exams[i] || "";
  document.getElementById("setSchoolStart").value = state.schoolStart;
  document.getElementById("setSchoolEnd").value = state.schoolEnd;
  document.getElementById("setCoachingStart").value = state.coachingStart;
  document.getElementById("setCoachingEnd").value = state.coachingEnd;
  document.getElementById("setCoachingSubject").value = state.coachingSubject;
  renderHolidayList();
}

function renderHolidayList() {
  const ul = document.getElementById("holidayList");
  if (!state.holidays.length) {
    ul.innerHTML = `<li class="empty-list">No holidays added yet.</li>`;
    return;
  }
  ul.innerHTML = state.holidays.map((h, i) => `
    <li>
      <span>📅 ${new Date(h.date + "T00:00:00").toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" })} — ${h.label}</span>
      <button data-i="${i}">Remove</button>
    </li>
  `).join("");
  ul.querySelectorAll("button").forEach(b => {
    b.addEventListener("click", () => {
      state.holidays.splice(+b.dataset.i, 1);
      saveState();
      renderHolidayList();
    });
  });
}

/* ---------- INIT ---------- */
async function init() {
  setupSaveGuards();
  setupNav();
  setupHoursLogger();
  setupMotivation();
  setupPlannerTabs();
  setupSettings();
  renderHome();
  renderSchedule();
  showMotivation();

  // Periodic checks
  setInterval(() => {
    checkDailyTarget();
    renderTopBar();
    renderStreakBar();
  }, 60000);

  renderTopBar();

  // Hydrate from IndexedDB (may overwrite if richer data)
  const updated = await hydrateFromIDB();
  if (updated) {
    renderHome();
    renderSchedule();
  }
}

document.addEventListener("DOMContentLoaded", init);