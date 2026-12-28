/*
 * The home and imports pages use the same catalogue. Keep each id stable so
 * customers can bookmark products. The final field supplies the email prompts.
 */
const importCategories = {
  materials: 'Construction materials',
  finishes: 'Paint & adhesives',
  tools: 'Tools & safety',
  industry: 'Hardware & industrial supplies',
  farm: 'Irrigation'
};

const importedProducts = [
  {
    id: 'mdf', category: 'materials', image: 'prime-mdf', name: 'PRIME+ MDF & UV Boards',
    summary: 'Four finishes for cabinetry and interior panels',
    description: 'We import MDF boards under our Prime Plus brand. Look for the PRIME+ logo on the protective film. Select a photo to compare finishes.',
    finishes: [
      { id: 'marble', name: 'White marble effect' },
      { id: 'linen', name: 'Light linen texture' },
      { id: 'stone', name: 'Mixed stone pattern' },
      { id: 'white', name: 'Solid white' }
    ],
    details: {
      'Panel options': 'Ask about raw MDF for painting or laminating, or UV-finished panels for cabinet doors, wardrobes and shelving.',
      'Dimensions': 'Include sheet length, width and thickness in millimetres, and the number of sheets.',
      'Matching a finish': 'Select a sample photo for your quote or send a colour code. Tell us if you need one or both faces finished.'
    },
    ask: ['Sheet size and thickness', 'Finish, colour and sides', 'Number of sheets']
  },
  {
    id: 'drills', category: 'tools', image: 'makute-drills', name: 'MAKUTE Drills & Drivers',
    summary: 'Corded and cordless power drills for site and workshop use',
    description: 'Our MAKUTE power tools include drills and drivers for building cabinets, fitting hardware and drilling on site.',
    details: {
      'Tool type': 'Drill-driver, impact driver or hammer drill. Tell us if you work with timber, metal or masonry.',
      'Specifications': 'Include chuck size, torque or speed range and the voltage of your existing battery system.',
      'Kit contents': 'Specify the bare tool or a set with batteries, charger, bits and carrying case.'
    },
    ask: ['MAKUTE model or drill type', 'Power or battery voltage', 'Kit contents and quantity']
  },
  {
    id: 'hand-tools', category: 'tools', image: 'kaku-hand-tools', name: 'KAKU Hand Tools',
    summary: 'Pliers, cutters, socket sets and caulking guns',
    description: 'We import KAKU hand tools for construction, installation and workshop repairs. Request individual pieces or a set in the sizes you use.',
    details: {
      'Cutting and gripping': 'Choose from combination pliers, long-nose pliers, bolt cutters, wire strippers and glass cutters.',
      'Assembly and measuring': 'Ask about socket sets, hex keys, wrenches, hammers, spirit levels and measuring tapes.',
      'Sealing and surface preparation': 'Caulking guns apply sealant. Scrapers, wire brushes and cup brushes help remove old coatings.'
    },
    ask: ['KAKU tool or set', 'Size or model', 'Quantity per item']
  },
  {
    id: 'asmaco-spray-paint', category: 'finishes', image: 'asmaco-spray-paint', name: 'ASMACO Spray Paint',
    summary: 'All-purpose aerosol for indoor and outdoor use',
    description: 'ASMACO spray paint gives furniture, trim and small metal fittings a fresh coat of colour. Ask about shades and finishes for your surface.',
    details: {
      'Application': 'Tell us what you plan to paint and whether it will be indoors or outdoors.',
      'Colour match': 'Send the shade name or colour code from the cap of a previous can.',
      'Wholesale orders': 'List the number of cans or cartons for each colour and finish.'
    },
    ask: ['Colour code and finish', 'Surface and intended use', 'Cans or cartons per colour']
  },
  {
    id: 'yalida-gypsum-screws', category: 'industry', image: 'yalida-screws', name: 'YALIDA Gypsum Screws',
    summary: 'Black coarse-thread screws for drywall',
    description: 'These black drywall screws fasten gypsum board to timber framing. The coarse thread grips the wood behind the board.',
    details: {
      'Size shown': '3.5 × 30 mm, measured by diameter and length.',
      'Project details': 'Include the board thickness, number of layers and frame material so we can check the screw specification.',
      'Carton shown': '20 boxes of 500 screws each, for a total of 10,000 screws in the 3.5 × 30 mm carton.'
    },
    ask: ['Diameter and length', 'Board thickness and frame material', 'Boxes or cartons per size']
  },
  {
    id: 'must-spray-paint', category: 'finishes', image: 'must-spray-paint', name: 'MUST Spray Paint',
    summary: 'Aerosol paint for touch-ups and decorative finishes',
    description: 'We import MUST spray paint for workshop and finishing jobs. For a repeat order, send a photo of the label so we can match the shade.',
    details: {
      'Colour and finish': 'Include the shade name or colour code from the can and the finish you need.',
      'Surface': 'Tell us what you’re painting so we can check which product suits the surface.',
      'Wholesale quantities': 'List the number of cans or cartons for each shade. We’ll confirm pack sizes and availability with your quote.'
    },
    ask: ['MUST colour code and finish', 'Surface to paint', 'Cans or cartons per shade']
  },
  {
    id: 'unitint-stainer', category: 'finishes', image: 'unitint-stainer', name: 'UNITINT Universal Stainer',
    comingSoon: true,
    summary: 'Concentrated colour for tinting paint',
    description: 'UNITINT Universal Stainer is a liquid colourant for tinting paint. Email us to ask when your shade will arrive.',
    details: {
      'Shade': 'Include the colour name or shade number from the bottle if you have it.',
      'Base paint': 'Include the type and brand of paint so we can check compatibility.',
      'Packaging': 'Let us know your preferred bottle size and quantity for each colour.'
    },
    ask: ['Shade name or code', 'Type of base paint', 'Preferred bottle size and quantity']
  },
  {
    id: 'adhesives', category: 'finishes', image: 'fevicol', name: 'Fevicol Wood Adhesives',
    comingSoon: true,
    summary: 'Wood glue for furniture and panel lamination',
    description: 'Fevicol wood adhesives are for furniture assembly, joinery and bonding decorative laminates to wood panels. Ask when your preferred grade will arrive.',
    details: {
      'Materials': 'Tell us which surfaces you’re joining, such as timber, plywood, MDF or laminate.',
      'Grade': 'Send the grade on your current pack or describe how you plan to use the adhesive.',
      'Packaging': 'Include your preferred pack weight and the quantity your workshop needs.'
    },
    ask: ['Surfaces and application', 'Fevicol grade, if known', 'Pack weight and quantity']
  },
  {
    id: 'hinges', category: 'industry', image: 0, name: 'Door & cabinet hinges',
    summary: 'Hardware for doors, wardrobes and cabinets',
    description: 'Match a visible door hinge to the leaf and frame, or choose concealed cup hinges for a flush cabinet front.',
    details: {
      'Door fittings': 'Butt, H and T hinges. Include open width, leaf length, thickness and the screw-hole pattern.',
      'Cabinet fittings': 'Specify full overlay, half overlay or inset, plus the opening angle and whether you need soft close.',
      'Matching a fitting': 'Send photos of the hinge open and closed beside a ruler, including the mounting plate.'
    },
    ask: ['Hinge type and dimensions', 'Finish and closing action', 'Quantity in pieces or pairs']
  },
  {
    id: 'asmaco-mdf-kit', category: 'finishes', image: 'asmaco-mdf-kit', name: 'ASMACO MDF Bond Kit',
    summary: 'Super glue and activator for wood joints',
    description: 'This two-part adhesive kit pairs super glue with a spray activator for quick assembly of MDF, wood and hardboard parts.',
    details: {
      'Kit contents': 'One squeeze bottle of adhesive and one aerosol can of activator.',
      'Typical uses': 'Mitred corners, cabinet trim, decorative mouldings and small furniture repairs.',
      'Ordering': 'For a repeat order, include the glue weight and activator volume printed on your kit.'
    },
    ask: ['Materials to join', 'Glue and activator sizes', 'Number of complete kits']
  },
  {
    id: 'asmaco-pu-foam', category: 'finishes', image: 'asmaco-pu-foam', name: 'ASMACO Gold PU Foam',
    summary: '750 ml expanding foam for gaps and insulation',
    description: 'ASMACO Gold is a polyurethane foam for filling gaps and insulating openings around door and window frames.',
    details: {
      'Pack size': '750 ml aerosol can with an applicator straw.',
      'Application': 'The foam expands into spaces between the frame and the surrounding wall.',
      'Project quantities': 'For several openings, send the number of frames and the approximate gap width and depth.'
    },
    ask: ['Application', 'Number of openings and gap dimensions', 'Number of 750 ml cans or cartons']
  },
  {
    id: 'asmaco-silicone', category: 'finishes', image: 'asmaco-silicone', name: 'ASMACO GP Silicone Sealant',
    summary: 'General-purpose sealant for glass and metal',
    description: 'This silicone sealant comes in a cartridge for sealing joints around glass panels, metal frames and fittings.',
    details: {
      'Surfaces': 'Include both materials in the joint, along with any coating on the metal.',
      'Colour': 'Tell us the sealant colour you need to match the frame or glazing.',
      'Packaging': 'Specify the cartridge size and number of cartridges or cartons required.'
    },
    ask: ['Joint surfaces', 'Colour and cartridge size', 'Number of cartridges or cartons']
  },
  {
    id: 'asmaco-masking-tape', category: 'finishes', image: 'asmaco-masking-tape', name: 'ASMACO Masking Tape',
    summary: 'General-purpose tape for clean paint edges',
    description: 'ASMACO General Purpose Masking Tape covers trim and nearby surfaces while you paint. It also marks straight edges between colours.',
    details: {
      'Typical uses': 'Masking window frames, cabinet edges, skirting boards and door trim.',
      'Roll dimensions': 'Specify the tape width in millimetres and roll length in metres.',
      'Mixed orders': 'List the number of rolls or cartons for each width you need.'
    },
    ask: ['Surface and application', 'Tape width and roll length', 'Rolls or cartons per width']
  },
  {
    id: 'aluminum', category: 'materials', image: 1, name: 'Aluminum profiles & cladding',
    summary: 'Window frames, doors and exterior façades',
    description: 'Specify hollow sections and shaped aluminum extrusions for frames, or choose cladding panels for a building exterior.',
    details: {
      'Sections': 'Include a profile drawing or system reference with wall thickness, outer dimensions and cut length.',
      'Surface': 'Ask about mill, anodized or powder-coated finishes. Include the colour code if one is specified.',
      'Cladding': 'Give panel width, length, core and skin thickness, and any required project documentation.'
    },
    ask: ['Section or panel dimensions', 'Finish and colour', 'Lengths, sheets or total area']
  },
  {
    id: 'ppe', category: 'tools', image: 4, name: 'Protective equipment',
    summary: 'Helmets, gloves, eyewear and workwear',
    description: 'Build a personal protective equipment (PPE) order by trade, work area or crew. Separate each item and size on your list.',
    details: {
      'Head and eye protection': 'Hard hats, safety glasses and goggles. Include the model or fit and lens requirements.',
      'Workwear': 'Protective gloves, high-visibility vests and respirators. List quantities by size and type.',
      'Documentation': 'Include the protection ratings, applicable standards and certificates specified for your site.'
    },
    ask: ['Equipment and size breakdown', 'Required ratings and documentation', 'Quantity of each item']
  },
  {
    id: 'fittings', category: 'industry', image: 1, name: 'Furniture fittings',
    summary: 'Drawer slides, handles and connectors',
    description: 'Coordinate drawer runners, pulls and connectors for kitchen units, wardrobes, desks and bed frames.',
    details: {
      'Drawer slides': 'Specify the closed length, extension, mounting position, load rating and closing action.',
      'Handles': 'For replacements, measure the centre-to-centre distance between screw holes and note the finish.',
      'Connectors': 'Include a drawing or photo of the joint, the material thickness and any matching fasteners.'
    },
    ask: ['Fitting type and part number', 'Dimensions and finish', 'Quantity per item']
  },
  {
    id: 'irrigation', category: 'farm', image: 3, name: 'Irrigation systems',
    summary: 'Drip lines, sprinklers and fittings',
    description: 'Request a complete irrigation kit or matching components for an existing drip or sprinkler system.',
    details: {
      'Layout': 'Share a sketch with the plot dimensions, crop rows and distance from the water source.',
      'Water supply': 'Include the available flow rate and operating pressure if known.',
      'Components': 'List pipe diameters, emitter spacing, filters, valves and connectors required for each zone.'
    },
    ask: ['Crop, area and row spacing', 'Water source and flow', 'System type and components']
  },
  {
    id: 'steel', category: 'materials', image: 2, name: 'Steel coils & frames',
    summary: 'Sheet fabrication and structural framing',
    description: 'Order coiled sheet for forming and fabrication, or request frame sections against a drawing or bill of quantities.',
    details: {
      'Coils': 'Provide steel grade, strip width, thickness, coating and acceptable coil weight.',
      'Frames': 'Specify the section shape, dimensions, lengths, cut list and surface treatment.',
      'Project records': 'List your required ASTM or other material standard and any mill test documentation.'
    },
    ask: ['Grade and section or coil size', 'Coating and standard', 'Weight or cut list']
  },
  {
    id: 'plywood', category: 'materials', image: 3, name: 'Plywood',
    summary: 'Layered panels for joinery and fit-outs',
    description: 'Layered wood sheets for cabinets, partitions, furniture components and project-specific construction uses.',
    details: {
      'Panel': 'Specify the face veneer, core species, ply count or grade required by your drawing.',
      'Application': 'Tell us whether the sheet will be visible, covered, painted or exposed to moisture.',
      'Ordering': 'Include sheet dimensions, thickness and any specified adhesive class or sustainability documentation.'
    },
    ask: ['Application and grade', 'Sheet dimensions and thickness', 'Number of sheets']
  },
  {
    id: 'hardwoods', category: 'materials', image: 4, name: 'Hardwood timber',
    summary: 'Solid wood for flooring, joinery and furniture',
    description: 'Source solid timber, including Australian hardwoods, for visible furniture components, flooring and architectural joinery.',
    details: {
      'Timber': 'List the species, appearance grade and preferred origin, or send a reference sample.',
      'Preparation': 'Specify rough-sawn or planed stock, moisture requirements and whether lengths can vary.',
      'Cut list': 'Give finished thickness, width and length, plus the number of pieces or volume in cubic metres.'
    },
    ask: ['Species and grade', 'Dimensions and preparation', 'Volume or piece count']
  },
  {
    id: 'mesh', category: 'materials', image: 5, name: 'Reinforcement mesh & fasteners',
    summary: 'Welded steel mesh, bolts, nuts and anchors',
    description: 'Request mesh for concrete work and fixing hardware from your project schedule.',
    details: {
      'Mesh specification': 'Include the wire diameter, spacing in both directions, sheet size and steel grade.',
      'Fasteners': 'List the anchor or bolt type, thread, length, finish and matching nuts or washers.',
      'Quantities': 'Send the mesh area or sheet count and separate quantities for each fastener size.'
    },
    ask: ['Mesh or fastener specification', 'Material grade and finish', 'Sheet and piece counts']
  },
  {
    id: 'grinders', category: 'tools', image: 'makute-grinders', name: 'MAKUTE Angle Grinders',
    summary: 'Cutting, grinding and surface preparation',
    description: 'Compare MAKUTE angle grinders for workshop finishing with larger models for cutting and fabrication. Match the disc size and power to your work.',
    details: {
      'Disc size': 'Tell us whether you need a 115, 125, 180 or 230 mm tool, or specify another diameter.',
      'Motor': 'Include the wattage or battery platform, supply voltage and whether you need variable speed.',
      'Accessories': 'List required guards, handles and accessories by model or part number.'
    },
    ask: ['Disc diameter and power', 'MAKUTE model or speed requirements', 'Quantity and accessories']
  },
  {
    id: 'saws', category: 'tools', image: 'makute-saws', name: 'MAKUTE Saws & Cutting Machines',
    summary: 'MS006 255 mm mitre saw, circular saws and cut-off machines',
    description: 'The MAKUTE MS006 mitre saw has a 255 mm blade and an 1800 W motor for angled cuts. We also import MAKUTE circular saws and cut-off machines.',
    sheet: { file: 'makute-ms006.webp', label: 'View MS006 specifications' },
    details: {
      'MS006 motor': '1800 W input power and 5,300 rpm no-load speed.',
      'Power supply': '220 to 240 V AC, 50/60 Hz, with a 3 m cable.',
      'Other models': 'For a different saw, include the material, maximum cut size and blade diameter in your request.'
    },
    ask: ['MAKUTE MS006 or other model', 'Material and cut dimensions', 'Quantity and accessories']
  },
  {
    id: 'barriers', category: 'tools', image: 5, name: 'Safety signage & barriers',
    summary: 'Signs, cones, barriers and temporary fencing',
    description: 'Specify site signs and temporary barriers for access points, work zones and pedestrian routes.',
    details: {
      'Signs': 'Send the approved wording or artwork, language, dimensions and mounting method.',
      'Barriers': 'Include cone height, barrier length, fence panel dimensions and base requirements.',
      'Visibility': 'State the reflective finish, colour and outdoor exposure requirements in the project specification.'
    },
    ask: ['Item type and dimensions', 'Colour, artwork and finish', 'Pieces or total length']
  },
  {
    id: 'veneers', category: 'industry', image: 2, name: 'Wood veneers & laminates',
    summary: 'Decorative faces for boards and furniture',
    description: 'Match a natural wood veneer or decorative laminate to furniture panels, doors and wall finishes.',
    details: {
      'Appearance': 'Specify the species or décor code, grain direction, surface texture and gloss level.',
      'Format': 'Provide sheet length, width, thickness and any backing requirements.',
      'Matching': 'For a repeat order, include the previous sample, batch reference or an image of the installed finish.'
    },
    ask: ['Veneer or laminate and finish', 'Size and thickness', 'Sheet count or area']
  },
  {
    id: 'sheets', category: 'industry', image: 4, name: 'Plastic & composite sheets',
    summary: 'Displays, partitions and exterior panels',
    description: 'Compare clear, frosted and coloured sheets for signs, dividers, displays and other fabrication work.',
    details: {
      'Material': 'Give the required plastic or composite type and the panel thickness.',
      'Environment': 'Describe interior or exterior use, including any UV stability and surface requirements.',
      'Finish': 'Send a colour code or sample, light transmission requirement and the number of sheets in each size.'
    },
    ask: ['Material and application', 'Size, colour and finish', 'Quantity']
  },
  {
    id: 'metals', category: 'industry', image: 5, name: 'Metals & alloys',
    summary: 'Aluminum ingots, copper wire and steel scrap',
    description: 'Specify raw metal inputs by grade and form for foundry, manufacturing and fabrication orders.',
    details: {
      'Form': 'List the ingot mass, wire gauge and coil size, or the required scrap classification.',
      'Material quality': 'Include the alloy designation, purity and any testing or material documentation required.',
      'Volume': 'Specify the order weight, packaging and whether it is a single purchase or a recurring requirement.'
    },
    ask: ['Metal, form and grade', 'Size and packaging', 'Weight and order frequency']
  }
];
