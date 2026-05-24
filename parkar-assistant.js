// Parkar Guide · Empathetic AI assistant with full answer database
// Warm, humble tone · Technical questions route to WhatsApp
(function(){
'use strict';

const BRAND = 'Parkar Guide';
const WA_NUMBER = '918859588858';
const WA_MESSAGE = encodeURIComponent('Hello Parkar & Associates, I have a question about the project brief form and would like to speak with the team.');
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

const TECHNICAL_CODES = new Set([
  'Q06.2','Q06.2d','Q06.2e','Q06.3','Q06.3b','Q06.4','Q06.4b','Q06.4c','Q06.4d',
  'Q06.5','Q06.5b','Q06.5c','Q06.5d','Q06.5e','Q06.5f','Q06.5g','Q06.5h',
  'Q06.6','Q06.7','Q06.8','Q06.9','Q06.9b','Q06.9c','Q06.9d','Q06.9e',
  'Q06.10','Q06.10b','Q06.10c','Q06.10d','Q06.10e','Q06.10f','Q06.10g',
  'Q02.7b','Q02.11','Q02.12'
]);

const SAFETY = 'All guidance here is general. Parkar & Associates will give you the right recommendation after reviewing your specific project.';

// ─── FULL ANSWER EXPLANATION DATABASE ───────────────────────────────────────
const ANSWER_DB = {
  // Q01.1 Project type
  'New residence': 'You are building a completely new home from the ground up on a plot. Parkar will design everything — architecture, layout, structure, and look — from scratch based on your needs.',
  'Renovation': 'You have an existing home or structure that needs to be upgraded, extended, or redesigned. Some walls, columns, or systems may be retained or rebuilt.',
  'Farmhouse': 'A farmhouse is typically a second home — usually on a larger plot outside the city, designed for relaxed living, nature connection, and weekend stays.',
  'Flat / apartment interiors': 'The building structure is already fixed by the builder. Parkar focuses on everything inside — layout of rooms, finishes, storage, lighting, and furniture direction.',
  'Landscape': 'The focus is entirely on outdoor spaces — garden design, terraces, courtyards, planting, water features, and hardscape. The building structure is already done.',
  'Full-scope residential project': 'Parkar handles everything together — architecture, interiors, landscape, and coordination. The most seamless experience as all decisions are integrated from the start.',

  // Q01.2 Services
  'Architecture': 'This covers building design — the layout of rooms, the structure, the facade, the external form, drawings for approval, and coordination with engineers.',
  'Interiors': 'This covers everything inside — finishes on walls and floors, lighting design, storage, furniture direction, bathroom and kitchen detailing, and the overall experience of living in each room.',
  'Landscape': 'This covers outdoor spaces — garden planning, terrace or balcony design, planting scheme, water features, pathways, and outdoor living areas.',
  'Project Management': 'Parkar coordinates contractors, tracks timelines, monitors quality on site, and manages the construction process so you don\'t have to deal with it directly.',

  // Q01.3 Stage
  'Just exploring': 'You are in the early thinking phase — no final decisions made yet. This is actually the best time to engage Parkar, as good early guidance saves time and money later.',
  'Site / property is finalised': 'You have a plot or property confirmed. The design process can begin properly once Parkar reviews the site.',
  'Drawings already exist': 'An earlier architect or consultant has produced drawings. Parkar can review them and advise on proceeding, modifying, or redesigning.',
  'Construction has not started': 'You have clarity on what you want, but the physical work has not begun. Parkar can still influence all key decisions.',
  'Construction has started': 'Work is underway. Parkar can review the current stage and advise on what is still possible to change or improve without major disruption.',
  'Renovation is planned': 'You have an existing space and a clear intention to renovate. The extent of work still needs to be defined.',
  'Need guidance before deciding': 'You are unsure how to proceed. Parkar can help you understand the right approach, scope, and cost before any commitment is made.',

  // Q01.5 Guidance level
  'We need full guidance from the beginning': 'You are coming in with an open mind and want Parkar to lead the process completely. This is a great approach — it gives the team full freedom to design the best solution.',
  'We have some clarity but need professional direction': 'You have some ideas or preferences but want an expert to shape them into a coherent design. Parkar will listen, guide, and refine.',
  'We already know most requirements': 'You have a detailed brief in mind. Parkar will translate your requirements into a design that works on the ground.',
  'We mainly need design refinement': 'The core decisions are made — you just want the design polished and made more refined. Parkar can elevate the detailing and finishes.',

  // Q01.9 Contact
  'Phone call': 'Parkar will call you directly. Best for quick clarifications or early conversations.',
  'WhatsApp': 'Parkar will send messages and images via WhatsApp. Good for sharing references, drawings, and updates at your own pace.',
  'Email': 'Best for formal communication, sending documents, and keeping a written record of decisions.',
  'In-person meeting': 'A face-to-face meeting at the Parkar office or your site. Best for the first detailed discussion or milestone reviews.',

  // Q01.10 Decision maker
  'Myself': 'You are the primary decision maker. All key approvals will be coordinated through you.',
  'Spouse': 'Decisions will be made jointly with your spouse. Parkar will aim to keep both informed and aligned.',
  'Parents / family elder': 'An elder in the family has final say. Parkar will factor in their preferences and comfort needs in the design.',
  'Joint family decision': 'Multiple family members are involved. Parkar will help structure decision-making so the process stays clear and efficient.',
  'Business / property partner': 'A partner or co-owner is involved. Both parties\' approvals will be needed at key stages.',

  // Q02.3 Property status
  'Plot / vacant land': 'An empty plot ready for construction. Parkar can start the design from the ground up with full freedom.',
  'Existing structure - to be demolished entirely': 'The current building will be completely removed and rebuilt. Everything starts fresh.',
  'Existing structure - partial demolition / renovation': 'Parts of the existing structure will be kept and other parts rebuilt or renovated. Careful assessment is needed.',
  'Existing structure - to be retained, new structure adjacent': 'A new structure is being added alongside the existing one. Integration of old and new is a key design consideration.',
  'Under construction': 'A building is already being built. Parkar will assess what stage it is at and what changes are still possible.',
  'Apartment / flat': 'You are working within an existing apartment. The building shell is fixed — Parkar focuses on the interiors.',
  'Landscape-only site': 'Only the outdoor areas are in scope. The building itself is complete or not part of the brief.',

  // Q02.5 Possession
  'Already owned / possessed': 'The property is in your possession. Work can begin as soon as approvals and design are ready.',
  'Booked but possession pending': 'You have committed to the property but don\'t have physical access yet. Design can be started based on drawings.',
  'Inherited / family property': 'The property has come through family. There may be sentimental or legal considerations Parkar should be aware of.',
  'Under purchase consideration': 'You haven\'t committed to this property yet. Parkar can advise on its potential before you finalise the purchase.',

  // Q02.6b Sides open
  '1 side (one road)': 'The plot faces one road. Light and ventilation are mainly from the front. The design will optimise internal courtyards or rear openings for cross-ventilation.',
  '2 sides (corner plot)': 'The plot is at a corner with two open sides. Excellent for natural light, ventilation, and a more prominent street presence.',
  '3 sides': 'Three sides are open with only one shared or boundary wall. Parkar has great freedom with light, views, and the building form.',
  '4 sides (island plot)': 'The plot is fully open on all four sides. This is the most flexible situation — Parkar can design the facade, entrance, and light from any direction.',

  // Q02.7 Orientation
  'North': 'North-facing plots are highly valued — they receive consistent, gentle indirect light throughout the day, keeping interiors cool and well-lit without harsh sun.',
  'North-East': 'North-East is considered very auspicious in Vastu and receives the soft morning sun. Generally considered an excellent orientation.',
  'East': 'East-facing plots get the morning sun directly. Bedrooms and living spaces in the east feel fresh and naturally lit in the morning.',
  'South-East': 'South-East gets the morning sun and some afternoon warmth. Good for kitchens in Vastu terms.',
  'South': 'South-facing plots receive the most sunlight through the day. With careful shading design, Parkar can make this work beautifully.',
  'South-West': 'The afternoon sun in the South-West can cause heat build-up. Parkar will use shading, screens, and orientation to manage this.',
  'West': 'West-facing plots get the afternoon and evening sun. Careful shading on the west facade is important for comfort.',
  'North-West': 'North-West gets afternoon light and evening breeze. A good orientation with some shading considerations on the west side.',

  // Q02.7b Soil testing
  'Yes - report available': 'Excellent — the soil report tells Parkar and the structural engineer what the ground can support, which directly influences the foundation design.',
  'No - to be arranged': 'Soil testing will need to be arranged before the structural design can be finalised. Parkar can guide you on this.',
  'Not sure': 'No problem — Parkar will advise whether a soil test is needed based on your site and the scope of work.',

  // Q02.11 Structural concerns
  'Cracks': 'Cracks in walls or slabs need to be assessed — some are cosmetic, others are structural. Parkar will help determine which require attention.',
  'Leakage': 'Water leaking through roofs, walls, or bathrooms indicates a waterproofing issue. This needs to be resolved before any interior work begins.',
  'Dampness': 'Dampness in walls or floors is typically caused by moisture rising from the ground or seeping through walls. It requires treatment at the source.',
  'Seepage': 'Water seeping through walls from outside, usually from inadequate external waterproofing or drainage. Parkar will assess and recommend a remedy.',
  'Uneven flooring': 'Floors that are not level can indicate settlement of the slab or foundation movement. This needs structural review before new flooring is laid.',
  'No known issue': 'No visible structural concerns. Parkar may still do a basic site check before work begins.',

  // Q02.12 Permissions
  'Approved drawings ready': 'You have sanctioned plans from the local authority. Work can proceed once the site is ready.',
  'Drawings submitted, awaiting approval': 'The approval process is underway. Parkar can begin design work in parallel so no time is lost.',
  'Not yet started - we need help with this': 'Parkar can assist with or coordinate the approval process with the relevant municipal authority.',

  // Q03.1 Scope
  'Architecture': 'Building design, layouts, facades, drawings, and approval documents.',
  'Structural design': 'The engineering that makes the building safe — columns, beams, slabs, foundations. Coordinated with a structural consultant.',
  'Interior design': 'The experience inside each room — finishes, lighting, furniture direction, storage, and atmosphere.',
  'Landscape design': 'Garden, terrace, courtyard, outdoor living, planting, and hardscape.',
  'Project Management & Construction supervision': 'Coordinating contractors, checking quality, tracking timelines, and managing the construction process on your behalf.',
  'All of the above': 'Parkar handles the full scope — design and construction together. The most streamlined and integrated experience.',

  // Q03.2 Process
  'Full guidance from concept to completion': 'Parkar leads every stage — from first sketch to final handover. You stay informed and make key decisions; Parkar handles the complexity.',
  'Design only': 'Parkar produces the design and drawings. You manage the construction independently with your own contractor.',
  'Design + coordination': 'Parkar designs and also coordinates with your contractors during construction to ensure the design is implemented correctly.',
  'Project management support': 'Parkar oversees the construction process — checking quality, tracking progress, and managing contractors — without necessarily doing the design.',

  // Q03.4 Floors
  'Ground floor only': 'A single-storey home. Usually faster to build and more accessible, especially for elderly residents.',
  'G+1': 'Ground floor plus one upper floor — the most common configuration for Indian urban homes.',
  'G+2': 'Three floors total. Good for larger families, rental income from one floor, or separating living areas by generation.',
  'G+3': 'Four floors. Usually requires a lift provision and structural planning from the start.',
  'G + 4 or more': 'A tall structure that requires careful structural design, fire safety compliance, and often specific approvals.',
  'Not sure - needs feasibility study': 'The number of floors will depend on the plot size, plot coverage rules, FAR (Floor Area Ratio) allowed by the local authority, and the budget. Parkar can assess this.',

  // Q03.5 Construction budget
  'Under Rs. 50L': 'This typically suits a smaller renovation, a compact flat interior, or a basic landscape project.',
  'Rs. 50L - 1Cr': 'A mid-range budget for a smaller new home or a significant renovation. Design choices will be value-focused.',
  'Rs. 1Cr - 2Cr': 'A comfortable budget for a well-designed home with good finishes. Most systems and spaces can be planned properly.',
  'Rs. 2Cr - 5Cr': 'A generous budget that allows premium finishes, custom details, and quality systems throughout.',
  'Rs. 5Cr - 10Cr': 'A high-end budget enabling luxury-grade materials, premium building systems, and a comprehensive design scope.',
  'Above Rs. 10Cr': 'An exceptional budget for a large, fully specified luxury residence with no compromise on materials or execution.',
  'Prefer to discuss with architect': 'No problem — budget is a sensitive topic. Parkar will have a confidential conversation with you before providing a realistic estimate.',

  // Q03.5b Funding
  'Self-funded': 'The project is funded entirely from personal savings or existing resources. No bank involvement.',
  'Home loan - sanctioned': 'A home loan has been approved by a bank. The loan amount and disbursement schedule will influence the construction timeline.',
  'Home loan - application in process': 'A loan is being applied for. The timeline may need to align with when funds become available.',
  'Combination of self + loan': 'A mix of personal funds and a bank loan. Parkar will keep cashflow timing in mind when phasing the work.',

  // Q03.6 Interiors budget
  'Under Rs. 25L': 'Suitable for a smaller flat or a focused renovation — basic but thoughtful finishes.',
  'Rs. 25L - 50L': 'Mid-range for a 2-3 bedroom flat with good quality finishes and some custom elements.',
  'Rs. 50L - 1Cr': 'A solid budget for a full flat or bungalow interior with premium finishes in key spaces.',
  'Rs. 1Cr - 2Cr': 'A comprehensive budget allowing high-quality finishes, custom furniture, and detailed lighting throughout.',
  'Rs. 2Cr - 5Cr': 'Luxury interiors with bespoke joinery, premium stone, lighting design, and furniture curation.',
  'Above Rs. 5Cr': 'Ultra-premium interiors with no compromise — bespoke everything, international brands, and full specification.',

  // Q03.8 Budget flexibility
  'Fixed and must be carefully controlled': 'Parkar will design within this number and flag any risk of overspending before decisions are made.',
  'Some flexibility for better design/value': 'There is room to stretch slightly if a decision significantly improves quality or long-term value.',
  'Flexible for premium results': 'The priority is getting the design right. Budget will follow the quality of decisions.',

  // Q03.12 Alternate accommodation
  'Yes - rented accommodation': 'You will be living in a rented place during construction. This makes full demolition and uninterrupted construction easier.',
  'Yes - with family': 'Staying with relatives during construction. Similar flexibility — work can proceed without interruption.',
  'No - currently on site / adjacent': 'You or someone will be living near the work. Parkar will plan construction to minimise disruption to daily life.',
  'Partly / phased': 'Part of the home will be under construction while you continue living in the rest. Phasing and sequencing becomes critical.',

  // Q04.1 Family size
  '1-2 members': 'A compact household — the home can be more refined and space-efficient.',
  '3-4 members': 'A typical nuclear family. Parkar will design spaces that work for adults and children with appropriate privacy.',
  '5-6 members': 'A larger household — possibly multi-generational. Parkar will create spaces that balance togetherness and personal space.',
  '7 or more members': 'A large or extended family. Careful zoning, multiple living areas, and staff provisions will be considered.',

  // Q04.3 Family structure
  'Nuclear': 'Parents and children. A well-defined private family unit with predictable space requirements.',
  'Joint family': 'Multiple family units living together — typically parents, children, and siblings with their families. Shared and private spaces both matter.',
  'Multi-generational with separate floors': 'Different generations live in the same building but have their own floors or wings. Good for independence with family proximity.',
  'Couple': 'Two people. The design can be more intimate, contemporary, and focused on quality over quantity of rooms.',
  'Single occupant': 'One person living alone. The design can be highly personalised and space-efficient.',
  'Weekend-use family home': 'The home is used on weekends and holidays, not as a primary residence. Low-maintenance, easy-to-lock-up design is important.',

  // Q04.4 Work from home
  'No regular work-from-home': 'No dedicated workspace needed. The home is primarily for rest and family life.',
  'One home office': 'One person works from home regularly. A dedicated, quiet room with good connectivity is needed.',
  'Two home offices': 'Two members work from home. Two separate, quiet spaces — ideally away from each other.',
  'Study / library': 'A quiet reading and research space — not necessarily used for work calls, but important for focus and books.',
  'Flexible work corner': 'A small but dedicated corner or nook — not a full room — for occasional work from home.',
  'Full home office with client meeting capability': 'A professional workspace at home that can receive clients or hold video calls. Needs good acoustics, presentation, and access.',

  // Q04.5 Hosting
  'Rarely host': 'Occasional guests — the home can be designed primarily for the family\'s own comfort.',
  'Small gatherings (4-8 guests)': 'Regular dinners and intimate gatherings. A good dining table and comfortable living room are key.',
  'Mid-size gatherings (10-20 guests) regularly': 'A larger living-dining area is needed. Flow between spaces and seating capacity are important.',
  'Large gatherings / parties (25+ guests) frequently': 'The home needs to function like a small event space — open plan, good outdoor-indoor flow, and easy catering access.',
  'Outdoor hosting': 'Entertaining primarily happens outside — terrace, garden, or courtyard. Outdoor kitchen or BBQ area may be needed.',
  'Extended-stay guests': 'Guests stay for days or weeks. A well-equipped guest bedroom with its own bathroom and privacy is important.',

  // Q04.7 Staff
  'None': 'No domestic staff. The home will be designed for easy self-maintenance.',
  'Day staff only': 'Staff come during the day and leave in the evening. A service entrance and utility area for them to work in is useful.',
  'Live-in staff - attached (within main building)': 'A staff room inside the main home — typically near the kitchen with a separate bathroom.',
  'Live-in staff - separate (outhouse / above garage)': 'A fully separate staff accommodation — more privacy for both the family and the staff.',
  'Caretaker required': 'Someone needs to be on the premises even when the family is away — security and basic maintenance.',

  // Q04.8 Pets
  'No pets': 'No special provisions needed for animals.',
  'Dog': 'Parkar will consider scratch-resistant flooring, a bathing area, and easy outdoor access for the dog.',
  'Cat': 'Cats need vertical space, window perches, and hiding spots. Easy-clean surfaces and safe balcony railings are considered.',
  'Birds': 'An aviary or cage area may need to be planned — possibly in a garden or terrace space.',
  'Fish / aquarium': 'A built-in or featured aquarium needs structural support for the water weight and proximity to electrical and plumbing.',
  'Multiple pets': 'Multiple animals require more dedicated space — possibly a pet zone with a wash area and easy outdoor access.',
  'Planning pets in future': 'Future-ready provisions will be made — floor finishes, drainage points, and external access that suit pet ownership.',

  // Q04.10 EV charging
  'Required now': 'An EV charging point will be installed during construction — electrical load and wiring need to be planned from the start.',
  'Future-ready provision': 'Conduit and basic wiring will be laid during construction so a charger can be added later without breaking walls.',
  'Not required': 'No EV provision needed at this time.',

  // Q05.1 Bedrooms
  '1': 'A single bedroom — typically for a couple or single occupant. The home can be very refined in a compact footprint.',
  '2': 'Two bedrooms — suitable for a small family or couple with occasional guests.',
  '3': 'The most common configuration for a family with children.',
  '4': 'Four bedrooms for a larger family or those who regularly host overnight guests.',
  '5+': 'A large home with multiple bedrooms — for a big family, multi-generational living, or a home with dedicated guest accommodation.',

  // Q05.1b Master suite
  'Walk-in closet / dressing room': 'A dedicated space to organise and access clothes, shoes, and accessories — more than just a wardrobe in the room.',
  'Private lounge / sitting area': 'A small seating area within or adjacent to the master bedroom — a retreat from the rest of the home.',
  'Private balcony / terrace': 'An outdoor space directly connected to the master bedroom — for morning tea, fresh air, or quiet time.',
  'Ensuite bathroom with bathtub': 'A private bathroom attached to the master with a bathtub — for relaxation and a sense of luxury.',
  'Ensuite bathroom with steam / sauna': 'A private bathroom with a steam enclosure or sauna — a wellness-focused addition.',
  'Private study / reading nook': 'A small dedicated space for reading, studying, or quiet work — within or adjacent to the master.',
  'Mini bar / pantry': 'A small bar or pantry in the master suite — for drinks, coffee, or midnight snacks without going to the kitchen.',

  // Q05.3 Living spaces
  'Formal drawing room': 'A separate room for receiving guests formally — more structured and curated than the family living area.',
  'Family living / informal lounge': 'The everyday living space for the family — comfortable, relaxed, and well-connected to the rest of the home.',
  'Combined living-dining': 'Living and dining in one open space — good for smaller homes or a more social, open feel.',
  'Separate formal dining': 'A dedicated dining room separate from the living area — for formal meals and special occasions.',
  'Informal dining / breakfast nook': 'A casual eating spot near the kitchen — for everyday meals, breakfast, and quick snacks.',
  'Foyer / entrance lobby': 'A defined arrival space that transitions you from outside to inside — creates a sense of arrival and privacy.',

  // Q05.5 Prep kitchen
  'Yes - fully equipped': 'A complete second kitchen with its own cooking range, exhaust, and storage — typically used for heavy Indian cooking.',
  'Yes - basic with hob + exhaust': 'A simple prep kitchen with a two-burner hob and exhaust — enough to handle tadka and frying away from the main kitchen.',
  'No': 'All cooking will happen in the main kitchen. The design will account for exhaust and ventilation in the main kitchen.',

  // Q05.6 Pooja room
  'No': 'No religious space required in the brief.',
  'Yes - dedicated room': 'A separate room entirely for prayer and worship — with space for idols, lighting, and ritual activities.',
  'Yes - built-in unit / niche': 'A designed alcove or cabinet within a room — typically the living area — that serves as a mandir.',
  'Yes - standalone temple in living area': 'A freestanding temple unit placed in the living room — both functional and a design feature.',

  // Q05.7 Vastu
  'Not important': 'Design decisions will be based entirely on function, aesthetics, and site conditions — Vastu principles will not be applied.',
  'Some preferences / cardinal orientation only': 'You have some general preferences — like a north or east entrance, or kitchen in a certain direction — but flexibility is possible.',
  'Important - flexible but can balance with design': 'Vastu is important to you but you are open to intelligent interpretation that doesn\'t compromise the design.',
  'Strictly follow Vastu - may engage own consultant': 'All key decisions — entrance direction, room placement, staircase position — will follow Vastu rules. A consultant may be engaged.',

  // Q05.8 Additional rooms
  'Library': 'A dedicated room for books, reading, and quiet time — with appropriate shelving, lighting, and seating.',
  'Study': 'A focused work or study room — quieter and more private than a home office.',
  'Home theatre': 'A dedicated AV room with acoustic treatment, projector or large screen, and comfortable seating.',
  'Gym': 'A private gym space with appropriate flooring, ventilation, mirror walls, and equipment storage.',
  'Yoga / meditation': 'A calm, quiet room for yoga, breathwork, or meditation — typically with natural light and simple, peaceful finishes.',
  'Hobby room': 'A flexible room dedicated to a specific hobby — painting, crafts, music, etc. — with appropriate storage and layout.',
  'Music room': 'A room with acoustic treatment for playing instruments, listening to music, or recording.',
  'Game room': 'A room for indoor games — pool table, table tennis, board games, video games, or a combination.',
  'Bar / lounge': 'A dedicated entertaining space with a bar counter, mood lighting, and comfortable lounge seating.',
  'Walk-in storeroom': 'A large, organised storage room — for seasonal items, luggage, household supplies, and general storage.',

  // Q05.9 Outdoor spaces
  'Front lawn': 'A green area at the front of the home — important for curb appeal, children\'s play, and creating a green buffer from the road.',
  'Rear courtyard': 'A private outdoor space at the back — more sheltered and intimate than a front lawn.',
  'Internal courtyard / aangan': 'An open-to-sky space within the building footprint — brings light, ventilation, and a sense of the traditional Indian home.',
  'Terrace garden': 'A planted roof terrace — green space at the top of the building. Needs waterproofing and structural consideration.',
  'Balcony': 'A small to medium outdoor space connected to a room — for fresh air, morning tea, or plants.',
  'Outdoor dining': 'A dedicated area outside for meals — covered or open, with a table, chairs, and possibly an outdoor kitchen connection.',
  'Barbecue': 'A fixed or built-in BBQ area — needs ventilation, a dedicated surface, and often a wash point nearby.',
  'Swimming pool': 'A pool requires structural planning, waterproofing, filtration systems, and dedicated space. Parkar will plan this from the beginning.',
  'Water body': 'A pond, water feature, or reflecting pool — adds calm and a natural feel to the landscape.',
  'Kids play area': 'A safe, soft-surfaced outdoor space with play equipment — away from vehicle movement.',
  'Pet area': 'A dedicated outdoor zone for pets — fenced, with a wash point and comfortable shelter.',
  'Kitchen garden': 'A small growing area for herbs, vegetables, or microgreens — can be on the ground, terrace, or balcony.',

  // Q06.1 Floor height
  'Standard (10-11 ft)': 'The most common ceiling height in Indian homes. Comfortable and practical for most room types.',
  'Generous (12 ft+) - feels grand': 'Taller ceilings make rooms feel larger and more impressive. Good for living areas and double-height spaces. Adds to structural cost.',
  'Higher only in living / master': 'A selective approach — grand height where it counts most, standard height elsewhere for cost efficiency.',
  'Compact / efficient': 'Lower ceilings that prioritise cost-efficiency or fit within a specific built-up height limit.',

  // Q06.2 Structural system
  'RCC frame': 'Reinforced cement concrete — the most common structural system in India. Concrete columns and beams with brick infill walls. Durable, flexible in layout, and well-understood by most contractors.',
  'Steel structure': 'A steel frame allows longer spans, faster construction, and lighter weight. Better for large open spaces or quick timelines. Typically more expensive than RCC.',
  'Load-bearing / traditional': 'Walls themselves carry the load — no separate columns. Suitable for smaller, lower structures. Common in older buildings and rural construction.',

  // Q06.2d Staircase
  'Standard comfortable': 'A staircase with a typical Indian standard — comfortable for adults but not specifically designed for elderly or mobility needs.',
  'Elderly-friendly gradual': 'A gentler slope with lower risers and deeper treads — easier on knees and safer for older family members.',
  'Compact': 'A staircase that takes up minimal floor area — useful when space is tight. Can be steeper and less comfortable.',

  // Q06.2e Service staircase
  'Yes - full service stair': 'A complete second staircase for staff, deliveries, and service movement — separate from the main family staircase.',
  'Yes - spiral / compact': 'A compact spiral or secondary stair that takes up less space but still provides a separate access route.',

  // Q06.3 Basement
  'Yes': 'A basement will be built. This requires waterproofing, ventilation, and often additional structural provisions.',
  'No, but want shaft / provision for future': 'No basement now, but the design will include a provision (soil retention, reinforced walls) to add one later if needed.',

  // Q06.3b Basement use
  'Habitable (rooms / theatre / gym)': 'The basement will be used as a living space — needs natural or mechanical ventilation, proper lighting, and height for comfort.',
  'Parking only': 'The basement is purely for car parking. Ramp design and waterproofing are the key considerations.',
  'Utility / storage / services': 'Mechanical equipment, water tanks, inverters, and storage. Does not need the same finish standards as habitable space.',
  'Mixed use': 'A combination — part parking, part storage, part habitable. Each zone has different requirements.',

  // Q06.4 Lift
  'Yes': 'A lift will be installed. This needs a shaft in the structural design, machine room provision (or machine-room-less), and electrical load planning.',
  'No, but want shaft provision for future': 'No lift now, but the building structure will include a void that can be converted into a lift shaft later — much cheaper than retrofitting.',

  // Q06.4b Lift capacity
  '4 person (320 kg)': 'The most compact home lift size. Fits 3-4 adults comfortably. Good for a small family home.',
  '6 person (480 kg)': 'A mid-size lift — comfortable for families with elderly members or wheelchair users.',
  '8 person (630 kg)': 'Suitable when a wheelchair or hospital-grade stretcher access may ever be needed.',
  'Larger / commercial-grade': 'For very large homes or properties where heavy equipment or large groups need to use the lift.',

  // Q06.4c Lift type
  'Passenger only': 'A standard lift for people only. The most common in residential buildings.',
  'Passenger + service / dumbwaiter': 'A lift for people plus a separate or combined small service lift for food, laundry, and supplies between floors.',
  'Home elevator (compact, no machine room)': 'A modern, compact lift design that does not require a dedicated machine room — saves space and is easier to install.',

  // Q06.5 Water source
  'Municipal supply': 'Water comes from the city/municipality supply. Availability and pressure can vary — a storage sump and pump are usually still needed.',
  'Borewell': 'Water is drawn from underground through a borewell. Reliable in areas with high groundwater. Needs testing for quality.',
  'Tanker': 'Water is delivered by tanker trucks. Common in areas with unreliable municipal supply. Storage capacity is important.',
  'Well': 'An open or covered well on the property. Traditional and sustainable if the groundwater quality is good.',
  'Rainwater harvesting': 'Collecting and storing rainwater from the roof. Can supplement or replace other sources. Often mandatory in new construction above a certain size in Delhi NCR.',

  // Q06.5b Sewage
  'Connected to municipal sewer': 'Wastewater flows into the city sewer network. The simplest and most common arrangement.',
  'Septic tank (on-site)': 'Wastewater is treated and stored on the property in a septic tank — common in areas without municipal sewage. Needs periodic emptying.',
  'Combination - partial municipal + soak pit': 'Some waste goes to municipal sewer, the rest to a soak pit on the property.',
  'Not sure': 'Parkar will check the local infrastructure to confirm what is available and recommend the right approach.',

  // Q06.5c Water tank
  'Underground sump only': 'Water is stored in a buried tank and pumped up directly when needed. No overhead tank.',
  'Overhead tank only': 'A tank on the roof or terrace — gravity feeds water to all floors. Simpler but limited capacity.',
  'Both - sump + overhead with pump': 'The standard recommended arrangement — large storage below ground, smaller overhead tank for daily use, with an automatic pump.',

  // Q06.5e Hot water
  'Instant geyser per bathroom': 'A small electric geyser in each bathroom that heats water on demand. Simple, low cost, but uses electricity each time.',
  'Storage geyser per bathroom': 'A tank that stores hot water — keeps a reserve warm. Slightly more energy use but more comfortable for simultaneous users.',
  'Centralized solar water heater': 'A rooftop solar system that heats water for the whole house. Low running cost but depends on sunlight. Needs roof space.',
  'Centralized heat pump': 'An energy-efficient system that heats water for the whole house using electricity — much more efficient than geysers. Higher upfront cost.',
  'Gas geyser': 'Uses LPG or piped gas to heat water — fast and efficient, but needs a gas connection and proper ventilation.',

  // Q06.5f Water purification
  'Point-of-use (kitchen + drinking taps only)': 'RO or UV filters only at the kitchen sink and drinking points. Cost-effective and sufficient for most families.',
  'Whole-house softener + RO at points': 'A water softener treats the main supply (good for pipes, skin, and appliances) and RO purifiers handle drinking water.',

  // Q06.5g Rainwater harvesting
  'Yes - recharge pit': 'Rainwater from the roof is channelled into the ground to recharge the water table. Often mandatory in Delhi NCR.',
  'Yes - collection + reuse system': 'Rainwater is collected in a storage tank and reused for flushing, gardening, or other non-potable uses.',
  'Yes - both': 'Both recharge and collection systems — the most comprehensive and sustainable approach.',

  // Q06.5h Greywater
  'Yes': 'Used water from sinks, showers, and washing is treated and reused for flushing or garden irrigation. Reduces overall water consumption significantly.',

  // Q06.7 Backup power
  'Full DG (diesel generator) backup': 'A diesel generator that powers the entire home during a power cut. Good for areas with long outages. Requires a dedicated room, fuel storage, and ventilation.',
  'Inverter for essentials (lights, fans, fridge, Wi-Fi)': 'The most common approach — an inverter and battery bank that runs essential circuits. Works for short outages.',
  'UPS for selected equipment': 'Uninterrupted power for specific devices — computers, medical equipment, security systems — that cannot tolerate even a second of power loss.',
  'Combination': 'A mix — typically an inverter for short outages and a generator for extended ones.',
  'Not required': 'No backup power planned. Suitable for areas with very reliable power supply.',

  // Q06.8 Solar
  'Yes - full rooftop solar': 'Solar panels on the roof generate electricity that covers most or all of the home\'s needs. Excess power can be sold back to the grid (net metering).',
  'Yes - partial / hybrid': 'Solar covers part of the load — typically daytime usage — and grid power supplements the rest.',
  'Future-ready provisioning only': 'No solar panels now, but the roof structure, orientation, and electrical panel are designed to support easy addition later.',
  'Not required': 'No solar provision planned.',

  // Q06.9 AC system
  'Split AC per room': 'Individual AC units in each room — the most flexible and common approach. Each room is independently controlled. Outdoor units need wall space.',
  'Concealed / ductable': 'ACs are hidden above the false ceiling — only grilles are visible. Cleaner look, quieter in the room, but needs false ceiling height.',
  'VRV / VRF (premium)': 'Variable Refrigerant Volume/Flow — a sophisticated system where one outdoor unit runs multiple indoor units with individual control. Very efficient and silent. Premium cost.',
  'Centralized ducted': 'One system conditions the entire home through ducts in the ceiling. Uniform temperature. Needs significant false ceiling depth. Expensive.',
  'Mixed (different systems for different zones)': 'Different AC types for different areas — e.g. concealed in the living room, splits in bedrooms. Allows zone-specific decisions.',

  // Q06.9d Heating type
  'Underfloor heating': 'Heating pipes or electric cables under the floor surface warm the room from below. Very comfortable and invisible. Best planned from the beginning.',
  'Radiators / portable': 'Traditional radiators or portable heaters — simpler and cheaper but visible and less comfortable than underfloor.',
  'Fireplace (decorative + functional)': 'A fireplace that actually provides warmth — gas, wood, or ethanol. Needs flue planning and a hearth.',

  // Q06.9e Ventilation
  'Bathroom exhaust fans': 'Basic exhaust fans in each bathroom — removes odour and moisture. Standard and necessary.',
  'Kitchen chimney + exhaust': 'A chimney above the cooking range to remove smoke, steam, and cooking odour. Essential for Indian cooking.',
  'Heat / Energy Recovery Ventilator (HRV / ERV)': 'A system that continuously exchanges stale indoor air with fresh outdoor air while recovering the heating or cooling energy — much more comfortable and efficient.',
  'Whole-house mechanical ventilation': 'A ducted system that controls fresh air throughout the entire home. Common in airtight, well-insulated homes.',
  'Cross-ventilation only - no mechanical': 'Relying entirely on natural breeze through windows and openings. Requires careful orientation and planning but is the most sustainable approach.',

  // Q06.10 Windows
  'Aluminium': 'The most common choice in India — durable, low-maintenance, and available in many profiles. Not as thermally efficient as uPVC.',
  'uPVC': 'Plastic frames that are thermally and acoustically efficient — good for noise reduction and energy conservation. Slightly less elegant than aluminium.',
  'Wood': 'Traditional and warm-looking. Requires maintenance and is not ideal for all climates. Good for heritage or classical aesthetics.',
  'Steel': 'Very strong and allows slim profiles — popular in industrial or minimal design styles. Can rust if not maintained.',

  // Q06.10b Main entrance door
  'Solid wood (teak / sal / sheesham)': 'Heavy, beautiful, and traditional. Teak is the most durable. Makes a strong impression. Requires periodic oiling or varnishing.',
  'Engineered wood with veneer': 'A stable wooden core with a wood veneer finish — less prone to warping than solid wood but still looks premium.',
  'Pivot door': 'A door that rotates on a central pivot — dramatic and contemporary. Makes a strong architectural statement.',
  'Steel security door with cladding': 'A steel frame with decorative cladding over it — very secure while still looking good.',

  // Q06.10c Internal doors
  'Solid wood': 'Heavy and high-quality. Good acoustic separation between rooms. Premium feel underfoot.',
  'Flush with veneer': 'A flat, smooth door surface with a wood veneer — clean, contemporary, and common in urban homes.',
  'Flush with laminate': 'Similar to veneer but uses laminate — more affordable and available in many colours and textures.',
  'Membrane / moulded': 'A budget-friendly door with a shaped surface — common in mid-range residential projects.',

  // Q06.10e Glazing
  'Single glazed': 'A single pane of glass — the minimum standard. Less thermally and acoustically efficient.',
  'Double glazed (DGU)': 'Two panes of glass with a gap in between — significantly better at reducing noise and heat transfer.',
  'DGU low-E (energy efficient)': 'Double glazed with a special coating that reflects heat — reduces cooling load significantly in hot climates like Delhi.',
  'Toughened safety glass': 'Heat-treated glass that shatters into small, safe pieces rather than sharp shards — mandatory near doors and low windows for safety.',

  // Q07.1 Kitchen workflow
  'Fully open': 'The kitchen is completely open to the living and dining areas — no separation. Very social but means cooking smells and sounds travel through the home.',
  'Open with island': 'An open kitchen with a central island that creates a partial visual boundary while keeping the social connection.',
  'Semi closed': 'A kitchen that is mostly open but has partial walls or a service counter — a good balance of visibility and containment.',
  'Fully closed': 'The kitchen is entirely enclosed with walls and a door — sounds and smells stay inside. Standard for Indian heavy cooking.',
  'Total convertible': 'A kitchen designed with folding or sliding panels that can be fully open for entertaining or fully closed during cooking.',

  // Q07.2b Back kitchen
  'Heavy tadka / deep-frying area': 'A separate zone for high-heat, oil-heavy cooking that generates a lot of smoke and splatter.',
  'Heavy-duty exhaust': 'A powerful exhaust system that can handle the fumes from tadka, deep-frying, and Indian masala cooking.',
  'Wet grinder space': 'A countertop or alcove specifically sized and reinforced for a heavy wet grinder.',
  'Separate staff entry / access': 'The back kitchen has its own entrance for staff — keeping service movement separate from the family.',
  'Storage for masalas, atta, ration': 'Dedicated storage for dry goods, spices, and staples — a significant requirement in Indian kitchens.',
  'Enclosed (smoke isolation)': 'The back kitchen is fully enclosed so cooking smells and steam do not travel to the rest of the home.',

  // Q07.2c Butler pantry
  'Yes': 'A butler\'s pantry is a preparation and storage room between the kitchen and dining area — for china, glasses, serving equipment, and pre-plating.',

  // Q07.2d Hardware brands
  'Hettich': 'A German brand available widely in India. Good quality hinges, drawer systems, and lift mechanisms. Value-for-money premium.',
  'Hafele': 'German brand with a broad range — cabinet hardware, sinks, fittings. Premium quality.',
  'Blum': 'Austrian brand known for the smoothest, most durable soft-close drawer and hinge systems. Top of the range.',
  'Sleek': 'An Indian brand with good availability and service. Entry to mid-range quality.',
  'Custom carpentry with standard hardware': 'Good carpentry with off-the-shelf hardware — practical and cost-effective for most spaces.',

  // Q07.3 Bathroom fittings
  'Practical and durable': 'Solid, reliable fittings from good Indian brands — CP Jaguar, Hindware, Kohler entry range. Functional and long-lasting.',
  'Premium but restrained': 'International or premium Indian brands — Grohe, Kohler, American Standard. Good quality without being ostentatious.',
  'Luxury / spa-like': 'Top-tier brands — Duravit, Villeroy & Boch, Gessi, Hansgrohe, Laufen. Rain showers, designer basins, premium finishes.',

  // Q07.3b Basin type
  'Pedestal': 'A standalone basin with a visible column — traditional. Easy to install but offers no under-counter storage.',
  'Above-counter (vessel)': 'A basin that sits on top of the counter — striking and contemporary.',
  'Below-counter (undermount)': 'Fitted below the countertop — very clean look, easy to clean the counter.',
  'Wall-hung': 'Fixed directly to the wall with no pedestal or counter — floating look. Makes cleaning the floor easier.',
  'Vanity unit with integrated basin': 'A complete unit with the basin built into a countertop over storage drawers — practical and elegant.',

  // Q07.3c WC type
  'Indian (squat)': 'A floor-level toilet used by squatting — preferred by many for hygiene reasons. Usually placed in a separate toilet room.',
  'Western - wall-mounted (concealed cistern)': 'A toilet that is fixed to the wall with the cistern hidden inside the wall — the cleanest look and easiest to clean the floor.',
  'Western - floor-mounted': 'A traditional floor-standing western toilet. Simpler installation. Good quality and familiar.',
  'Smart toilet (with bidet seat / electronic)': 'A toilet with built-in bidet, heated seat, air dryer, and electronic controls. Premium comfort and hygiene.',

  // Q07.3e Shower system
  'Wall-mounted shower': 'A fixed arm shower on the wall — simple and reliable.',
  'Overhead rain shower': 'A large overhead shower that feels like standing in rain — very relaxing and popular in premium bathrooms.',
  'Hand shower': 'A flexible handheld shower — practical for rinsing and flexibility.',
  'Body jets': 'Multiple jet nozzles built into the shower walls — spa-like experience.',
  'Steam': 'A sealed shower enclosure with a steam generator — like a personal steam room.',
  'Thermostatic mixer': 'A mixer that locks in your preferred temperature — water comes out at exactly the right temperature every time.',
  'Shower cubicle / enclosure': 'A defined glass enclosure for the shower — keeps water contained and looks neat.',

  // Q07.3f Bathtub
  'Master only': 'A bathtub in the master bathroom — a private luxury.',
  'Master + one guest': 'Bathtubs in both the master and one guest bathroom.',
  'Freestanding designer tub': 'A standalone tub — positioned as a design feature, often in the centre of the bathroom or by a window.',
  'Jacuzzi / whirlpool': 'A bathtub with water jets — a spa experience at home. Requires additional plumbing and electrical provision.',
  'Not required': 'No bathtub — shower only.',

  // Q07.4 Wardrobe type
  'In-room wardrobe': 'A built-in or freestanding wardrobe within the bedroom — the most common arrangement.',
  'Walk-in closed wardrobe': 'A separate room for clothes storage with closed doors — private and organised.',
  'Walk-in open wardrobe': 'A dressing room with open shelving — everything is visible and accessible. Often seen in luxury homes.',

  // Q07.4c AC switch position
  'Right side': 'AC controls on the right side of the bed — typically the side the primary occupant sleeps on.',
  'Left side': 'AC controls on the left side of the bed.',
  'Either / centralized panel': 'Controls accessible from both sides, or a single centralised panel in the room.',
  'Smart / remote only': 'No physical switch — the AC is controlled entirely by remote control or a smart home app.',

  // Q07.4d TV position
  'Foot of the bed (opposite wall)': 'The most common arrangement — the TV is directly in the line of sight from the bed.',
  'Right of bed': 'TV on the wall to the right — less common but suited to specific room layouts.',
  'Left of bed': 'TV on the wall to the left.',
  'Recessed in wardrobe / cabinetry': 'The TV is hidden within the wardrobe or a cabinet — appears only when in use. Very clean look.',
  'No TV in bedroom': 'No TV provision in this room — a deliberate choice for better sleep hygiene.',

  // Q08.1 Smart home
  'Yes - full automation': 'All systems — lights, fans, AC, curtains, security — controlled through a single app or voice commands.',
  'Selected smart features': 'Some rooms or systems are automated — perhaps just the living room lights and curtains, or the main entrance.',
  'Future-ready provision only': 'No smart devices now, but conduit and wiring infrastructure is laid so automation can be added later without breaking walls.',

  // Q08.2 Automation scope
  'Lighting control': 'Dimming, switching, and scene-setting for all lights from an app or wall panel.',
  'Motorised curtains / blinds': 'Curtains and blinds that open and close automatically on a schedule or at the touch of a button.',
  'AC / climate control': 'All ACs controlled from one interface — with scheduling and zone control.',
  'Audio-visual integration': 'Music, TV, and AV systems integrated into the smart home — speakers in the ceiling, multi-room audio.',
  'Smart locks': 'Electronic locks on doors — opened by app, fingerprint, card, or PIN. No physical key needed.',
  'Voice control (Alexa / Google / Siri)': 'All systems can be controlled by voice commands through a smart speaker.',
  'Centralized scenes / app control': 'One-touch scenes — "Good morning" turns on certain lights, opens curtains, and starts the AC.',

  // Q08.2b Automation brand
  'Crestron / Lutron / Control4 (premium)': 'The gold standard of home automation — reliable, fast, and used in the finest homes worldwide. Significant investment but excellent performance.',
  'KNX': 'A European standard for building automation — highly reliable and scalable. Used in high-end residential and commercial projects.',
  'Schneider Wiser': 'A quality mid-range system from Schneider Electric — good reliability at a more accessible price.',
  'Basic Wi-Fi IoT': 'Smart plugs, Wi-Fi switches, and app-controlled devices — inexpensive and easy to install but less integrated.',

  // Q08.3 Security level
  'Basic security': 'CCTV at the entrance and main gate. A visual deterrent for most situations.',
  'Advanced security': 'Comprehensive CCTV coverage, intercom, smart locks, and an alarm system.',
  'Full smart security': 'All of the above plus motion sensors, glass break detectors, and remote monitoring.',
  'Outdoor security only': 'Security focused on the perimeter — cameras, gate intercom, and motion-activated lights.',

  // Q08.3b CCTV
  'Standard package (gate, entry, perimeter)': 'Cameras at the main gate, entrance door, and around the property boundary.',
  'Extensive coverage (every floor + interiors)': 'Cameras on every floor, in common areas, and potentially inside the home. Needs careful privacy consideration.',
  'Minimal (gate + main door only)': 'Just two cameras — at the gate and the front door. Basic deterrent.',
  'Not required': 'No CCTV planned.',

  // Q08.3c Video doorbell
  'Yes - at main gate + main door': 'Two video door phones — one at the main gate and one at the front door of the home.',
  'Yes - main door only': 'One video door phone at the entrance to the home.',

  // Q08.3d Panic button
  'Yes - master bedroom only': 'A panic button near the bed in the master bedroom — alerts security or a designated contact in an emergency.',
  'Yes - all bedrooms': 'Panic buttons in every bedroom for maximum safety.',
  'Yes - multiple critical locations': 'Panic buttons in bedrooms, elderly rooms, and key common areas.',

  // Q08.4 Wi-Fi
  'Basic Wi-Fi': 'A standard home router — adequate for light usage.',
  'Whole-home mesh Wi-Fi': 'Multiple nodes spread through the home for seamless, strong coverage in every room.',
  'Structured cabling + mesh Wi-Fi': 'Ethernet cables run to every room during construction — the fastest and most reliable option, with Wi-Fi as a supplement.',
  'Home office / high-performance network': 'A professional-grade setup — managed switch, high-speed internet, dedicated office cabling, and redundant Wi-Fi.',

  // Q08.5 AV
  'Multi-room audio / ceiling speakers': 'In-ceiling speakers in multiple rooms — play different music in different zones.',
  'Home theatre AV integration': 'A dedicated AV room with projector or large screen, surround sound, acoustic treatment, and integrated control.',
  'Outdoor speakers': 'Weather-resistant speakers in the garden, terrace, or pool area.',

  // Q09.1 Design style
  'Modern': 'Clean lines, minimal ornamentation, neutral colours, natural materials — contemporary but timeless. Warm minimalism.',
  'Old classical': 'Traditional Indian or European classical style — ornate detailing, wooden furniture, rich textiles, and heritage-inspired architecture.',
  'Neo-classical': 'A refined version of classical style — symmetry, columns, and formal proportions with a contemporary interpretation.',
  'Contemporary': 'Of-the-moment design — reflects current trends, mixes materials and styles, and is open to bold choices.',

  // Q09.2 Colour palette
  'Warm tones': 'Beiges, ochres, terracottas, warm whites, and earthy browns — cosy, grounded, and timeless.',
  'Cool tones': 'Greys, blues, sage greens, and cool whites — fresh, calm, and modern.',
  'Neutrals': 'Off-whites, taupes, light greys — a clean backdrop that lets furniture and artwork speak.',
  'Bold / saturated': 'Deep colours — navy, forest green, plum, black — used on key walls or in entire rooms for drama.',
  'Monochrome': 'Different shades of a single colour — layered tones of white, grey, or beige — a sophisticated and cohesive look.',
  'Earthy / natural': 'Stone, terracotta, clay, wood tones — colours from the natural world for a grounded, organic feel.',

  // Q09.3 Materials
  'Natural stone': 'Marble, granite, limestone, or sandstone — unique, luxurious, and timeless. Each piece is different.',
  'Marble': 'White or coloured marble is a signature of premium Indian homes — beautiful but requires care and sealing.',
  'Wood': 'Warm, natural, and versatile — from teak flooring to oak panelling. Creates a grounded, human feel.',
  'Brass': 'Brass fittings, handles, and accents — adds warmth and a sense of craftsmanship. Currently very popular in premium interiors.',
  'Concrete': 'Exposed concrete or concrete-look finishes — industrial, honest, and modern.',
  'Lime plaster': 'A traditional finish that breathes — soft texture, subtle tonal variation, and an organic feel. Used in boutique hotels and premium homes.',
  'Fluted glass': 'Ribbed or reeded glass — allows light through while obscuring the view. Used in partitions, cabinet doors, and feature panels.',
  'Textured fabrics': 'Linen, bouclé, velvet, or handloom — the softness and variety of textile adds depth and comfort to a room.',
  'Leather': 'Natural or bonded leather on furniture, wall panels, or headboards — sophisticated and durable.',
  'Metal finishes': 'Brushed gold, bronze, black chrome, gunmetal — used in handles, fittings, and accents for a curated, finished look.',

  // Q09.5c Green certification
  'IGBC (Indian Green Building Council)': 'The most recognised green certification in India — covers energy, water, materials, and indoor quality across the building.',
  'GRIHA': 'Green Rating for Integrated Habitat Assessment — an Indian government rating system for sustainable buildings.',
  'LEED': 'Leadership in Energy and Environmental Design — an internationally recognised certification used in premium projects worldwide.',
  'Open to it if cost-effective': 'You are interested in sustainability but will weigh it against cost. Parkar can identify which green features give the best return.',

  // Q10.5 Priorities
  'Budget control': 'Staying within the agreed cost is the top priority. Every decision will be filtered through cost impact.',
  'Speed of completion': 'Getting the project done quickly is critical — a deadline drives all phasing and sequencing decisions.',
  'Premium finishes / look': 'The visual quality and material specification of the final result is the priority.',
  'Natural light': 'Daylight in every room, through the day, is a non-negotiable. Parkar will orient and plan spaces around sunlight.',
  'Storage': 'Having enough storage throughout the home is essential — every room needs to be organised and functional.',
  'Low maintenance': 'The home should be easy to clean and care for — materials and systems that require minimal upkeep.',
  'Grand appearance': 'The home should make a visual impression — through scale, finishes, or architectural form.',
  'Privacy': 'The home should be shielded from neighbours and the street — through layout, screening, and levels.',
  'Open planning': 'Flowing, connected spaces that feel generous and social — fewer walls, more connection.',
  'Vastu alignment': 'All key decisions will be made with Vastu principles in mind.',

  // Q10.7 Next step
  'WhatsApp follow-up': 'Parkar will send you a WhatsApp message to continue the conversation.',
  'Discovery call': 'A short call — typically 20-30 minutes — to understand your project and explain how Parkar works.',
  'Site visit': 'Parkar visits your plot or property to understand the context and assess the scope in person.',
  'In-office meeting': 'A detailed first meeting at the Parkar & Associates office to present the brief and align on approach.',

  // Common
  'Architect can recommend': 'You\'re not sure yet — and that\'s completely okay. This question will be discussed with Parkar during your first meeting and the best option will be recommended after reviewing your site, lifestyle, and budget.',
  'Not sure': 'No decision yet. Parkar will help you figure this out during the consultation.',
  'Not required': 'This isn\'t needed for your project — or you\'ve decided to skip it for now.',
};

// ─── QUESTION INDEX ──────────────────────────────────────────────────────────
function getQ(){ return Array.isArray(window.PARKAR_QUESTIONS)?window.PARKAR_QUESTIONS:[]; }
function getSec(){ return Array.isArray(window.PARKAR_SECTIONS)?window.PARKAR_SECTIONS:[]; }

function esc(s){
  return String(s||'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

function normalize(s){
  return String(s||'').toLowerCase()
    .replace(/architect can recommend/g,'recommend')
    .replace(/[^a-z0-9\s\.]/g,' ')
    .replace(/\s+/g,' ').trim();
}

const STOP = new Set('the a an and or of to in for with on is are am be by this that what which who how why when where do does did can should would could please tell explain help me us our your you client project parkar architect recommend'.split(' '));

function tokens(s){
  return normalize(s).split(' ').filter(t=>t&&t.length>2&&!STOP.has(t));
}

function buildIndex(){
  return getQ().map(q=>{
    const code = q.code||'';
    const prefix = code.match(/^Q?(\d{2})/i)?.[1];
    const sec = getSec().find(s=>String(s.num).padStart(2,'0')===prefix);
    return {
      q, code,
      question: q.question||'',
      helper: q.helper||'',
      section: sec?sec.title:'',
      options: (q.options||[]).map(o=>typeof o==='string'?o:(o&&o.label)?o.label:'').filter(Boolean)
    };
  });
}

function scoreQuery(query, item){
  const qt = tokens(query);
  if(!qt.length) return 0;
  const hay = normalize([item.code, item.question, item.helper, item.section, item.options.join(' ')].join(' '));
  let score = 0;
  for(const t of qt){
    if(hay.includes(t)) score += 3;
    if(normalize(item.question).includes(t)) score += 2;
    if(normalize(item.options.join(' ')).includes(t)) score += 1;
  }
  const qn = normalize(query);
  const qnPadded = qn.replace(/q(\d)\b/g,'q0$1');
  if(item.code && (qn.includes(normalize(item.code))||qnPadded.includes(normalize(item.code)))) score += 25;
  // Boost score if question is in the user's current section
  var currentSec = getCurrentSection();
  if(currentSec && item.code.startsWith('Q'+currentSec)) score += 8;
  return score;
}

// Detect which section the user is currently viewing
function getCurrentSection(){
  try {
    var sections = document.querySelectorAll('.section[data-sec], .review-panel[data-sec]');
    var best = null;
    var bestTop = Infinity;
    sections.forEach(function(sec){
      var r = sec.getBoundingClientRect();
      var sec_num = sec.dataset.sec;
      if(!sec_num || sec_num === 'review') return;
      // Find section most in view (closest top to viewport center)
      var distFromCenter = Math.abs(r.top - window.innerHeight/3);
      if(r.top < window.innerHeight && r.bottom > 0 && distFromCenter < bestTop){
        bestTop = distFromCenter;
        best = sec_num;
      }
    });
    return best ? best.padStart(2,'0') : null;
  } catch(e){ return null; }
}

function findBest(query){
  const items = buildIndex().map(item=>({...item, score:scoreQuery(query,item)})).sort((a,b)=>b.score-a.score);
  return items[0] && items[0].score >= 3 ? items[0] : null;
}

function lookupAnswer(label){
  if(!label) return '';
  // Try exact match first
  if(ANSWER_DB[label]) return ANSWER_DB[label];
  // Try case-insensitive
  const norm = label.trim().toLowerCase();
  for(const [k,v] of Object.entries(ANSWER_DB)){
    if(k.toLowerCase()===norm) return v;
  }
  // Try partial match
  for(const [k,v] of Object.entries(ANSWER_DB)){
    if(norm.includes(k.toLowerCase().substring(0,15))) return v;
  }
  return '';
}

function isTechnical(code){
  return TECHNICAL_CODES.has(code);
}

function waButton(){
  return `<a href="${WA_LINK}" target="_blank" style="display:inline-flex;align-items:center;gap:7px;margin-top:9px;background:#25D366;color:#fff;border-radius:999px;padding:8px 14px;font-size:12px;font-weight:700;text-decoration:none;">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.116 1.524 5.843L.057 23.5l5.818-1.525A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.856 0-3.587-.5-5.077-1.374l-.361-.215-3.454.905.921-3.369-.236-.381A9.94 9.94 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
    Chat with Parkar on WhatsApp
  </a>`;
}

// ─── RESPONSE BUILDER ────────────────────────────────────────────────────────
function answerFor(query){
  const lower = normalize(query);

  if(lower.includes('hello')||lower.includes('hi ')||lower.includes('namaste')){
    return `<p>Namaste! 🙏 I'm the Parkar Guide — here to help you understand any question or answer option in this form.</p><p>Feel free to ask about any question code like <b>Q06.2</b>, or a topic like <b>kitchen</b>, <b>vastu</b>, <b>wardrobe</b>, or <b>budget</b>. I'll do my best to explain it clearly.</p><p class="pa-small">${SAFETY}</p>`;
  }

  if(lower.includes('what can')||lower.includes('how do you')||lower.includes('help')){
    return `<p>I'm here to make this form easier for you.</p><p>You can ask me about <b>any question</b> in the form — I'll explain what it means and what each answer option involves. If a question is technical, I'll give you a plain-language explanation and connect you with Parkar directly if needed.</p><p class="pa-small">${SAFETY}</p>`;
  }

  const match = findBest(query);
  if(!match){
    return `<p>I wasn't able to find a specific match for that. Could you try asking with a question code — like <b>Q07.4</b> — or a topic like <b>lift</b>, <b>solar</b>, <b>kitchen</b>, or <b>bathroom</b>?</p><p>Or feel free to speak with the Parkar team directly:</p>${waButton()}<p class="pa-small">${SAFETY}</p>`;
  }

  const tech = isTechnical(match.code);
  const opts = match.options.slice(0,12);

  // Build options with full explanations from database
  let optHtml = '';
  if(opts.length){
    const rows = opts.map(o=>{
      const exp = lookupAnswer(o);
      return `<div class="pa-opt"><span class="pa-opt-label">${esc(o)}</span>${exp?`<span class="pa-opt-exp">${esc(exp)}</span>`:''}</div>`;
    }).join('');
    optHtml = `<div class="pa-opts"><div class="pa-opts-title">What each option means</div>${rows}</div>`;
  }

  const techNote = tech ? `<div class="pa-tech-note"><span class="pa-tech-icon">⚙️</span><div><b>This is a technical decision.</b> We recommend discussing it with the Parkar team before choosing. They will advise based on your specific site, structure, and budget.</div></div>${waButton()}` : '';

  const helperNote = match.helper && match.helper.length > 5
    ? `<p class="pa-helper-note">💡 ${esc(match.helper)}</p>` : '';

  return `<div class="pa-question-title">${esc(match.code)} · ${esc(match.question)}</div>${helperNote}${optHtml}${techNote}<p class="pa-small">Section: ${esc(match.section||'Project Brief')} · ${SAFETY}</p>`;
}

// ─── UI BUILDER ──────────────────────────────────────────────────────────────
function addMsg(log, html, who){
  const d = document.createElement('div');
  d.className = 'pa-msg '+(who==='user'?'pa-user':'pa-bot');
  d.innerHTML = html;
  log.appendChild(d);
  setTimeout(()=>log.scrollTop=log.scrollHeight, 10);
}

function sendQuery(query, input, log){
  const q = query.trim();
  if(!q) return;
  if(input) input.value='';
  addMsg(log, esc(q), 'user');
  addMsg(log, answerFor(q), 'bot');
}

function init(){
  if(document.querySelector('[data-pk-bot]')) return;

  const css = `
.pa-bar{position:sticky;bottom:0;z-index:1200;display:flex;justify-content:flex-end;align-items:flex-end;padding:10px 22px;background:rgba(247,240,230,.97);border-top:1px solid #e4d4c4;}
.pa-launcher{border:0;border-radius:999px;background:#5a3d2d;color:#fffdf9;padding:11px 20px;font-weight:800;box-shadow:0 8px 24px rgba(56,39,25,.22);cursor:pointer;font-size:13px;letter-spacing:.01em;}
.pa-launcher:hover{background:#7a5c3b;}
.pa-panel{position:absolute;bottom:58px;right:22px;width:min(380px,calc(100vw - 32px));z-index:1201;background:#fffdf9;border:1px solid #e6d9ca;border-radius:24px;box-shadow:0 24px 80px rgba(56,39,25,.22);display:none;flex-direction:column;overflow:hidden;max-height:560px;}
.pa-panel.open{display:flex;}
.pa-head{padding:14px 18px;background:#5a3d2d;color:#fffdf9;display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-shrink:0;}
.pa-head b{font-family:Georgia,serif;font-size:20px;display:block;line-height:1;}
.pa-head small{display:block;font-size:11px;opacity:.8;margin-top:4px;font-style:italic;}
.pa-close{border:1px solid rgba(255,255,255,.3);background:transparent;color:#fff;border-radius:999px;width:28px;height:28px;cursor:pointer;font-size:17px;display:flex;align-items:center;justify-content:center;}
.pa-log{padding:12px;overflow-y:auto;display:flex;flex-direction:column;gap:9px;background:#f8f1e8;flex:1;min-height:100px;}
.pa-msg{border:1px solid #eadccd;border-radius:16px;padding:10px 13px;font-size:13px;line-height:1.5;word-break:break-word;}
.pa-bot{background:#fffdf9;}
.pa-user{background:#efe3d5;align-self:flex-end;max-width:88%;}
.pa-msg p{margin:0 0 7px;}
.pa-msg p:last-child{margin:0;}
.pa-small{font-size:11px;color:#7b6a5a!important;line-height:1.5;}
.pa-question-title{font-family:Georgia,serif;font-size:15px;font-weight:700;color:#2f241c;margin-bottom:8px;line-height:1.3;}
.pa-helper-note{font-size:12px;color:#7b6a5a;margin-bottom:9px;line-height:1.5;font-style:italic;}
.pa-opts{margin:8px 0;display:flex;flex-direction:column;gap:5px;}
.pa-opts-title{font-size:11px;font-weight:700;color:#7d5a42;text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px;}
.pa-opt{border:1px solid #eadccd;background:#fff;border-radius:12px;padding:8px 10px;}
.pa-opt-label{display:block;font-weight:700;font-size:12.5px;color:#2f241c;margin-bottom:3px;}
.pa-opt-exp{display:block;font-size:11.5px;color:#7b6a5a;line-height:1.5;}
.pa-tech-note{display:flex;align-items:flex-start;gap:9px;background:#fff8ef;border:1px solid #e4d4c4;border-radius:12px;padding:10px 12px;margin:9px 0;font-size:12px;line-height:1.5;color:#2f241c;}
.pa-tech-icon{font-size:16px;flex-shrink:0;margin-top:1px;}
.pa-chips{display:flex;gap:6px;flex-wrap:wrap;padding:9px 12px 0;background:#f8f1e8;flex-shrink:0;}
.pa-chip{border:1px solid #d8c5b4;background:#fffdf9;border-radius:999px;padding:5px 10px;font-size:11.5px;color:#5a3d2d;cursor:pointer;font-family:Arial,sans-serif;}
.pa-chip:hover{background:#f1e5d6;border-color:#a07850;}
.pa-inputrow{display:flex;gap:7px;padding:10px 12px 12px;background:#fffdf9;border-top:1px solid #e6d9ca;flex-shrink:0;}
.pa-input{flex:1;border:1px solid #d8c5b4;border-radius:12px;padding:9px 12px;font-size:14px;background:#fff;color:#2f241c;outline:none;font-family:Arial,sans-serif;}
.pa-input:focus{border-color:#7a5c3b;box-shadow:0 0 0 2px rgba(90,61,45,.1);}
.pa-send{border:0;border-radius:12px;background:#5a3d2d;color:#fffdf9;padding:0 15px;font-weight:800;cursor:pointer;font-size:13px;min-height:40px;font-family:Arial,sans-serif;}
.pa-send:hover{background:#7a5c3b;}
`;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const root = document.createElement('div');
  root.setAttribute('data-pk-bot','');
  root.className = 'pa-bar';

  const launcher = document.createElement('button');
  launcher.className = 'pa-launcher';
  launcher.type = 'button';
  launcher.textContent = 'Ask Parkar Guide';

  const panel = document.createElement('section');
  panel.className = 'pa-panel';
  panel.innerHTML = `
    <div class="pa-head">
      <div><b>Parkar Guide</b><small>I'm here to help — ask me anything about this form</small></div>
      <button class="pa-close" type="button" aria-label="Close">&#215;</button>
    </div>
    <div class="pa-log"></div>
    <div class="pa-chips">
      <button class="pa-chip" type="button">What is RCC frame?</button>
      <button class="pa-chip" type="button">Kitchen options</button>
      <button class="pa-chip" type="button">Q07.4 wardrobe</button>
      <button class="pa-chip" type="button">Vastu Q05.7</button>
      <button class="pa-chip" type="button">Budget Q03.5</button>
      <button class="pa-chip" type="button">Solar Q06.8</button>
    </div>
    <div class="pa-inputrow">
      <input class="pa-input" type="text" placeholder="Ask about any question or option…" autocomplete="off">
      <button class="pa-send" type="button">Send</button>
    </div>`;

  root.appendChild(launcher);
  root.appendChild(panel);
  document.body.appendChild(root);

  const closeBtn = panel.querySelector('.pa-close');
  const input = panel.querySelector('.pa-input');
  const sendBtn = panel.querySelector('.pa-send');
  const log = panel.querySelector('.pa-log');

  function openPanel(){
    panel.classList.add('open');
    launcher.style.display = 'none';
    setTimeout(()=>input.focus(), 50);
  }
  function closePanel(){
    panel.classList.remove('open');
    launcher.style.display = '';
  }

  launcher.addEventListener('click', openPanel);
  closeBtn.addEventListener('click', closePanel);
  sendBtn.addEventListener('click', ()=>sendQuery(input.value, input, log));
  input.addEventListener('keydown', e=>{if(e.key==='Enter'){e.preventDefault();sendQuery(input.value, input, log);}});
  panel.querySelectorAll('.pa-chip').forEach(btn=>btn.addEventListener('click',()=>sendQuery(btn.textContent, null, log)));

  addMsg(log, '<p>Namaste 🙏 I am your Parkar Guide. I can explain every question and answer option in this form — in plain language, no jargon.</p><p>I can also see <b>which section you are currently in</b>, so if you ask about something like "library" or "study", I will know whether you mean a room type, a design choice, or a document. Just ask naturally.</p><p>For technical decisions — structure, electrical, plumbing — I will also connect you with the Parkar team directly on WhatsApp.</p><p class="pa-small">'+SAFETY+'</p>', 'bot');
}

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init);
else init();

})();
