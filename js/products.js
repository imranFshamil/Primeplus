/*
 * The home and imports pages use the same catalogue. Keep each id stable so
 * customers can bookmark products. The final field supplies the email prompts.
 */
const importCategories = {
  materials: 'Construction materials',
  tools: 'Tools & safety',
  industry: 'Hardware & industrial supplies',
  farm: 'Agricultural machinery'
};

const importedProducts = [
  {
    id: 'mdf', category: 'materials', image: 0, name: 'MDF & UV boards',
    summary: 'Cabinet doors, shelving and interior panels',
    description: 'Choose raw MDF for painting or laminating, or ask for a UV-finished face for cabinet fronts and decorative panels.',
    details: {
      'Finishes': 'Raw, woodgrain, solid colour or high gloss. Specify whether one or both sides need a finish.',
      'Dimensions': 'Give the sheet length and width and the board thickness in millimetres. Shelf panels and drawer backs often need different thicknesses.',
      'For a colour match': 'Attach a finish code or a photo of the panel you want to match.'
    },
    ask: ['Sheet size and thickness', 'Finish and colour', 'Number of sheets']
  },
  {
    id: 'drills', category: 'tools', image: 0, name: 'Power drills & drivers',
    summary: 'Drilling and fastening on site or in the workshop',
    description: 'A cordless drill-driver is useful for assembling cabinets and fitting hardware. For a fixed workstation, you can also request a corded drill.',
    details: {
      'Tool type': 'Drill-driver, impact driver or hammer drill. Tell us if you work with timber, metal or masonry.',
      'Specifications': 'Include chuck size, torque or speed range and the voltage of your existing battery system.',
      'Kit contents': 'Specify the bare tool or a set with batteries, charger, bits and carrying case.'
    },
    ask: ['Tool type and material', 'Power or battery voltage', 'Kit contents and quantity']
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
    id: 'tractors', category: 'farm', image: 0, name: 'Tractors & tillers',
    summary: 'Land preparation and field cultivation',
    description: 'Compare a walk-behind tiller for smaller plots with a tractor for pulling implements, cultivating and moving loads.',
    details: {
      'Power': 'Ask about tractors from 20 to 80 HP. State your preferred engine power and drive type.',
      'Field conditions': 'Tell us the crop, land area, soil type and slope so we can check the machine against the work.',
      'Attachments': 'List implements you own or need, including hitch, working width and power take-off requirements.'
    },
    ask: ['Farm size, crop and terrain', 'Power and attachments', 'Number of machines']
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
      'Water supply': 'Include the available flow, operating pressure and pump model if known.',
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
    id: 'grinders', category: 'tools', image: 1, name: 'Angle grinders',
    summary: 'Cutting, grinding and surface preparation',
    description: 'Compare compact grinders for workshop finishing with larger models for cutting and fabrication.',
    details: {
      'Disc size': 'Tell us whether you need a 115, 125, 180 or 230 mm tool, or specify another diameter.',
      'Motor': 'Include the wattage or battery platform, supply voltage and whether you need variable speed.',
      'Accessories': 'List required guards, handles and accessories by model or part number.'
    },
    ask: ['Disc diameter and power', 'Model or speed requirements', 'Quantity and accessories']
  },
  {
    id: 'saws', category: 'tools', image: 2, name: 'Saws & cutting machines',
    summary: 'Circular saws, mitre saws and cut-off machines',
    description: 'Find a portable saw for sheet material, a mitre saw for repeat angle cuts, or a cut-off machine for a fabrication shop.',
    details: {
      'Material': 'Describe the timber, sheet or metal section and the maximum dimensions you need to cut.',
      'Machine': 'Specify handheld, bench, fixed or sliding configuration and the required cutting capacity.',
      'Accessories': 'Include motor power, blade diameter and bore, and any replacement blades on the order.'
    },
    ask: ['Machine type and application', 'Cut capacity and blade size', 'Quantity']
  },
  {
    id: 'hand-tools', category: 'tools', image: 3, name: 'Construction hand tools',
    summary: 'Hammers, wrenches, levels and measuring tools',
    description: 'Purchase individual tools for replacement or put together a repeatable kit for each member of your crew.',
    details: {
      'Assembly': 'List wrench sizes, hammer weights and preferred handle materials.',
      'Measuring': 'Specify tape lengths, spirit level sizes and metric or dual markings.',
      'Sets': 'Provide the contents of one complete kit, the number of kits and any case requirements.'
    },
    ask: ['Tool list and sizes', 'Individual pieces or sets', 'Quantity per item']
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
    id: 'adhesives', category: 'industry', image: 3, name: 'Resins & adhesives',
    summary: 'Wood bonding, panel lamination and assembly',
    description: 'Request industrial adhesives for MDF bonding, plywood lamination, joinery and composite production.',
    details: {
      'Application': 'Identify both surfaces and whether the product is for a press line or manual assembly.',
      'Product requirements': 'Supply the existing grade, brand reference or manufacturer specification you need to match.',
      'Packaging': 'Include pack weight, monthly volume and requirements for technical and safety data sheets.'
    },
    ask: ['Materials and application', 'Product grade or reference', 'Pack size and quantity']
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
  },
  {
    id: 'planters', category: 'farm', image: 1, name: 'Seed planters',
    summary: 'Row planting and seed placement',
    description: 'Compare planting equipment by crop, desired row spacing and compatibility with the tractor already on your farm.',
    details: {
      'Seed': 'List crops and seed sizes, including maize or small grains, so metering options can be checked.',
      'Rows': 'Include the number of rows, spacing and desired planting depth range.',
      'Connection': 'Provide tractor model, horsepower, hitch type and any fertilizer attachment requirements.'
    },
    ask: ['Crop and spacing', 'Tractor model and power', 'Rows and unit count']
  },
  {
    id: 'harvesters', category: 'farm', image: 2, name: 'Harvesters',
    summary: 'Crop collection and grain harvesting',
    description: 'Identify a harvesting machine or attachment by crop type, field conditions and the area to cover each day.',
    details: {
      'Crop': 'Specify the crop and intended collection method. Coffee, teff and maize each need different equipment.',
      'Capacity': 'Include hectares, target daily output and the available harvest window.',
      'Configuration': 'Give the cutting or collection width, terrain and whether the equipment needs its own engine.'
    },
    ask: ['Crop, area and terrain', 'Daily capacity and configuration', 'Number of machines']
  },
  {
    id: 'grain-equipment', category: 'farm', image: 4, name: 'Grain dryers & cleaners',
    summary: 'Post-harvest drying, screening and sorting',
    description: 'Select individual machines or a processing line to prepare harvested grain for storage or sale.',
    details: {
      'Capacity': 'State grain type and the required throughput in kilograms or tonnes per hour.',
      'Drying': 'For a dryer, include the incoming and target moisture levels and available heat source.',
      'Cleaning': 'For a cleaner, describe the material to remove, the required screen sizes and available power.'
    },
    ask: ['Crop and processing task', 'Throughput and power supply', 'Target moisture or grade']
  },
  {
    id: 'generators-pumps', category: 'farm', image: 5, name: 'Generators & pumps',
    summary: 'Water transfer, irrigation and backup power',
    description: 'Request a water pump or a power unit for irrigation, farm buildings and off-grid operations.',
    details: {
      'Generators': 'Provide the running and starting loads, voltage, number of phases and expected daily run time.',
      'Pumps': 'Give the required flow, total head, water source and pipe size.',
      'Power source': 'Specify existing electrical supply or request diesel or solar options for your application.'
    },
    ask: ['Generator or pump and use', 'Load or flow and head', 'Energy source and quantity']
  }
];
