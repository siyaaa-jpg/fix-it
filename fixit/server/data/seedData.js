// Central demo dataset for FixIt.
// Used by BOTH the MongoDB seeder (seed.js) and the in-memory fallback store.
// Entities carry an explicit string `id`; in DB mode it is mapped to `_id`.

const avatar = (name, color) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name
  )}&background=${color}&color=fff&bold=true&size=256&format=png`;

const photo = (seed) => `https://picsum.photos/seed/fixit-${seed}/800/560`;

export const CATEGORIES = [
  'Plumbing',
  'Electrical',
  'Cleaning',
  'Carpentry',
  'Painting',
  'AC Repair',
  'Pest Control',
  'Salon at Home',
  'Appliance Repair',
];

// ---------------------------------------------------------------------------
// Providers
// ---------------------------------------------------------------------------
export const providers = [
  {
    id: 'p1',
    name: 'Rajesh Kumar',
    category: 'Plumbing',
    tagline: 'Leak-proof fixes, on the first visit',
    bio: 'Master plumber with nearly a decade of experience handling everything from stubborn pipe leaks to full bathroom refits. Known for tidy workmanship and showing up on time.',
    avatar: avatar('Rajesh Kumar', '0F766E'),
    city: 'Bengaluru',
    area: 'Indiranagar',
    rating: 4.8,
    reviewsCount: 312,
    priceFrom: 199,
    experienceYears: 9,
    jobsDone: 1240,
    verified: true,
    responseTime: 'Under 30 min',
    availableToday: true,
    badges: ['Top Rated', 'Background Verified'],
    photos: [photo('plumb-1'), photo('plumb-2'), photo('plumb-3')],
  },
  {
    id: 'p2',
    name: 'Anil Sharma',
    category: 'Plumbing',
    tagline: 'Honest pricing, no surprise charges',
    bio: 'Friendly neighbourhood plumber specialising in tap, mixer and water-heater installations. Transparent about costs before any work begins.',
    avatar: avatar('Anil Sharma', '15803D'),
    city: 'Mumbai',
    area: 'Andheri West',
    rating: 4.6,
    reviewsCount: 198,
    priceFrom: 249,
    experienceYears: 7,
    jobsDone: 870,
    verified: true,
    responseTime: 'Under 1 hour',
    availableToday: true,
    badges: ['Background Verified'],
    photos: [photo('plumb-4'), photo('plumb-5')],
  },
  {
    id: 'p3',
    name: 'Vikram Singh',
    category: 'Electrical',
    tagline: 'Safe wiring, certified work',
    bio: 'Licensed electrician handling fault-finding, switchboard upgrades and full home wiring. Safety-first approach with proper load testing on every job.',
    avatar: avatar('Vikram Singh', '1D4ED8'),
    city: 'Bengaluru',
    area: 'Koramangala',
    rating: 4.9,
    reviewsCount: 421,
    priceFrom: 149,
    experienceYears: 11,
    jobsDone: 1980,
    verified: true,
    responseTime: 'Under 30 min',
    availableToday: true,
    badges: ['Top Rated', 'Background Verified', 'Certified Pro'],
    photos: [photo('elec-1'), photo('elec-2'), photo('elec-3')],
  },
  {
    id: 'p4',
    name: 'Deepak Verma',
    category: 'Electrical',
    tagline: 'Fast fixes for fans, lights & boards',
    bio: 'Quick, reliable electrical repairs for everyday issues — flickering lights, tripping MCBs and fan regulators. Carries common spares on every visit.',
    avatar: avatar('Deepak Verma', '2563EB'),
    city: 'Delhi',
    area: 'Saket',
    rating: 4.7,
    reviewsCount: 256,
    priceFrom: 179,
    experienceYears: 6,
    jobsDone: 760,
    verified: true,
    responseTime: 'Under 1 hour',
    availableToday: false,
    badges: ['Background Verified'],
    photos: [photo('elec-4'), photo('elec-5')],
  },
  {
    id: 'p5',
    name: 'Sunita Rao',
    category: 'Cleaning',
    tagline: 'Spotless homes, every single time',
    bio: 'Leads a trained team for deep cleaning, kitchen degreasing and bathroom sanitisation. Uses eco-friendly products that are safe around kids and pets.',
    avatar: avatar('Sunita Rao', 'B91C1C'),
    city: 'Bengaluru',
    area: 'HSR Layout',
    rating: 4.9,
    reviewsCount: 534,
    priceFrom: 299,
    experienceYears: 8,
    jobsDone: 2100,
    verified: true,
    responseTime: 'Under 30 min',
    availableToday: true,
    badges: ['Top Rated', 'Background Verified', 'Eco Friendly'],
    photos: [photo('clean-1'), photo('clean-2'), photo('clean-3')],
  },
  {
    id: 'p6',
    name: 'Meena Iyer',
    category: 'Cleaning',
    tagline: 'Detail-obsessed home cleaning',
    bio: 'Independent cleaning professional focused on move-in/move-out deep cleans and sofa shampooing. Notices the corners everyone else misses.',
    avatar: avatar('Meena Iyer', 'BE123C'),
    city: 'Pune',
    area: 'Kothrud',
    rating: 4.5,
    reviewsCount: 143,
    priceFrom: 249,
    experienceYears: 4,
    jobsDone: 410,
    verified: true,
    responseTime: 'Under 2 hours',
    availableToday: true,
    badges: ['Background Verified'],
    photos: [photo('clean-4'), photo('clean-5')],
  },
  {
    id: 'p7',
    name: 'Suresh Patil',
    category: 'Carpentry',
    tagline: 'Custom woodwork that lasts',
    bio: 'Skilled carpenter for modular furniture assembly, door repairs and bespoke shelving. Takes pride in clean joints and a smooth finish.',
    avatar: avatar('Suresh Patil', '92400E'),
    city: 'Pune',
    area: 'Baner',
    rating: 4.7,
    reviewsCount: 187,
    priceFrom: 349,
    experienceYears: 12,
    jobsDone: 980,
    verified: true,
    responseTime: 'Under 2 hours',
    availableToday: false,
    badges: ['Top Rated', 'Background Verified'],
    photos: [photo('carp-1'), photo('carp-2'), photo('carp-3')],
  },
  {
    id: 'p8',
    name: 'Ramesh Gupta',
    category: 'Carpentry',
    tagline: 'Doors, drawers & everything wood',
    bio: 'Handy carpenter for quick fixes — sticking doors, loose hinges and wobbly tables. Friendly, punctual and reasonably priced.',
    avatar: avatar('Ramesh Gupta', 'A16207'),
    city: 'Hyderabad',
    area: 'Gachibowli',
    rating: 4.4,
    reviewsCount: 96,
    priceFrom: 299,
    experienceYears: 5,
    jobsDone: 320,
    verified: true,
    responseTime: 'Under 3 hours',
    availableToday: true,
    badges: ['Background Verified'],
    photos: [photo('carp-4'), photo('carp-5')],
  },
  {
    id: 'p9',
    name: 'Arjun Nair',
    category: 'Painting',
    tagline: 'Flawless walls, dust-free process',
    bio: 'Professional painter offering interior and texture finishes with proper masking and clean-up. Helps you pick the right shades for each room.',
    avatar: avatar('Arjun Nair', '6D28D9'),
    city: 'Bengaluru',
    area: 'Whitefield',
    rating: 4.8,
    reviewsCount: 276,
    priceFrom: 1499,
    experienceYears: 10,
    jobsDone: 640,
    verified: true,
    responseTime: 'Under 2 hours',
    availableToday: true,
    badges: ['Top Rated', 'Background Verified'],
    photos: [photo('paint-1'), photo('paint-2'), photo('paint-3')],
  },
  {
    id: 'p10',
    name: 'Kiran Desai',
    category: 'AC Repair',
    tagline: 'Cool again, same day',
    bio: 'AC technician for servicing, gas refills and cooling-coil cleaning across split and window units. Carries gauges and tools for an on-the-spot diagnosis.',
    avatar: avatar('Kiran Desai', '0E7490'),
    city: 'Mumbai',
    area: 'Bandra',
    rating: 4.6,
    reviewsCount: 312,
    priceFrom: 399,
    experienceYears: 9,
    jobsDone: 1450,
    verified: true,
    responseTime: 'Under 1 hour',
    availableToday: true,
    badges: ['Background Verified'],
    photos: [photo('ac-1'), photo('ac-2'), photo('ac-3')],
  },
  {
    id: 'p11',
    name: 'Mohammed Faiz',
    category: 'AC Repair',
    tagline: 'Honest diagnosis, lasting repairs',
    bio: 'Senior HVAC specialist trusted for tricky cooling faults and annual maintenance contracts. Explains exactly what is wrong before quoting.',
    avatar: avatar('Mohammed Faiz', '0891B2'),
    city: 'Hyderabad',
    area: 'Banjara Hills',
    rating: 4.8,
    reviewsCount: 401,
    priceFrom: 349,
    experienceYears: 13,
    jobsDone: 2230,
    verified: true,
    responseTime: 'Under 30 min',
    availableToday: true,
    badges: ['Top Rated', 'Background Verified', 'Certified Pro'],
    photos: [photo('ac-4'), photo('ac-5')],
  },
  {
    id: 'p12',
    name: 'Pooja Reddy',
    category: 'Salon at Home',
    tagline: 'Salon-grade pampering at your door',
    bio: 'Certified beautician offering facials, waxing, manicures and hair spa in the comfort of your home. Single-use kits and hygienic, branded products.',
    avatar: avatar('Pooja Reddy', 'BE185D'),
    city: 'Bengaluru',
    area: 'Jayanagar',
    rating: 4.9,
    reviewsCount: 689,
    priceFrom: 499,
    experienceYears: 7,
    jobsDone: 3100,
    verified: true,
    responseTime: 'Under 1 hour',
    availableToday: true,
    badges: ['Top Rated', 'Background Verified', 'Hygiene Certified'],
    photos: [photo('salon-1'), photo('salon-2'), photo('salon-3')],
  },
  {
    id: 'p13',
    name: 'Neha Kapoor',
    category: 'Salon at Home',
    tagline: 'Bridal & party looks, your space',
    bio: 'Makeup artist and stylist for parties, pre-wedding and special occasions. Brings the full kit and a warm, relaxed vibe to every appointment.',
    avatar: avatar('Neha Kapoor', 'C026D3'),
    city: 'Delhi',
    area: 'Hauz Khas',
    rating: 4.7,
    reviewsCount: 354,
    priceFrom: 599,
    experienceYears: 6,
    jobsDone: 1280,
    verified: true,
    responseTime: 'Under 2 hours',
    availableToday: false,
    badges: ['Top Rated', 'Background Verified'],
    photos: [photo('salon-4'), photo('salon-5')],
  },
  {
    id: 'p14',
    name: 'Sanjay Mehta',
    category: 'Pest Control',
    tagline: 'Pest-free home, child-safe chemicals',
    bio: 'Pest control expert for cockroaches, termites and bed bugs using odourless, government-approved chemicals. Includes a service warranty.',
    avatar: avatar('Sanjay Mehta', '4D7C0F'),
    city: 'Pune',
    area: 'Viman Nagar',
    rating: 4.6,
    reviewsCount: 168,
    priceFrom: 799,
    experienceYears: 8,
    jobsDone: 540,
    verified: true,
    responseTime: 'Under 3 hours',
    availableToday: true,
    badges: ['Background Verified', 'Warranty Included'],
    photos: [photo('pest-1'), photo('pest-2')],
  },
  {
    id: 'p15',
    name: 'Lakshmi Menon',
    category: 'Appliance Repair',
    tagline: 'Appliances back to life, fast',
    bio: 'Repairs washing machines, refrigerators, microwaves and chimneys across all major brands. Genuine spares and a transparent repair-or-replace advice.',
    avatar: avatar('Lakshmi Menon', 'B45309'),
    city: 'Bengaluru',
    area: 'Marathahalli',
    rating: 4.8,
    reviewsCount: 233,
    priceFrom: 249,
    experienceYears: 10,
    jobsDone: 1120,
    verified: true,
    responseTime: 'Under 1 hour',
    availableToday: true,
    badges: ['Top Rated', 'Background Verified'],
    photos: [photo('appl-1'), photo('appl-2'), photo('appl-3')],
  },
];

// ---------------------------------------------------------------------------
// Services (each provider offers a few)
// ---------------------------------------------------------------------------
export const services = [
  // Plumbing
  { id: 's1', providerId: 'p1', category: 'Plumbing', title: 'Tap & Mixer Repair', description: 'Fix leaking or jammed taps and replace worn washers and cartridges.', price: 199, durationMins: 45 },
  { id: 's2', providerId: 'p1', category: 'Plumbing', title: 'Blockage & Drain Cleaning', description: 'Clear clogged sinks, basins and floor traps with professional tools.', price: 349, durationMins: 60 },
  { id: 's3', providerId: 'p1', category: 'Plumbing', title: 'Water Heater Installation', description: 'Mount and connect a new geyser with safety valve and testing.', price: 599, durationMins: 90 },
  { id: 's4', providerId: 'p2', category: 'Plumbing', title: 'Toilet & Flush Repair', description: 'Repair running flush tanks, leaks and slow-filling cisterns.', price: 249, durationMins: 50 },
  { id: 's5', providerId: 'p2', category: 'Plumbing', title: 'Wash Basin Installation', description: 'Install or replace a wash basin with new fittings and sealant.', price: 449, durationMins: 75 },

  // Electrical
  { id: 's6', providerId: 'p3', category: 'Electrical', title: 'Switchboard & Socket Repair', description: 'Fix dead sockets, loose switches and warm switchboards safely.', price: 149, durationMins: 40 },
  { id: 's7', providerId: 'p3', category: 'Electrical', title: 'Fan Installation & Repair', description: 'Install, replace or repair ceiling and exhaust fans with regulator.', price: 199, durationMins: 45 },
  { id: 's8', providerId: 'p3', category: 'Electrical', title: 'Full Home Wiring Check', description: 'Inspect load, earthing and MCBs with a detailed safety report.', price: 699, durationMins: 120 },
  { id: 's9', providerId: 'p4', category: 'Electrical', title: 'Light & Fixture Fitting', description: 'Mount lights, chandeliers and LED panels with concealed wiring.', price: 179, durationMins: 45 },
  { id: 's10', providerId: 'p4', category: 'Electrical', title: 'MCB & Fuse Repair', description: 'Diagnose tripping MCBs and replace faulty fuses or breakers.', price: 229, durationMins: 50 },

  // Cleaning
  { id: 's11', providerId: 'p5', category: 'Cleaning', title: 'Full Home Deep Clean', description: 'Top-to-bottom deep clean of every room with eco-friendly products.', price: 299, durationMins: 240 },
  { id: 's12', providerId: 'p5', category: 'Cleaning', title: 'Kitchen Deep Clean', description: 'Degrease chimney, cabinets, tiles and appliances thoroughly.', price: 599, durationMins: 150 },
  { id: 's13', providerId: 'p5', category: 'Cleaning', title: 'Bathroom Sanitisation', description: 'Descale, disinfect and sparkle-clean bathrooms and fittings.', price: 399, durationMins: 90 },
  { id: 's14', providerId: 'p6', category: 'Cleaning', title: 'Sofa & Carpet Shampoo', description: 'Deep extraction shampoo for sofas, carpets and mattresses.', price: 449, durationMins: 120 },
  { id: 's15', providerId: 'p6', category: 'Cleaning', title: 'Move-in / Move-out Clean', description: 'Complete empty-home clean ready for moving in or handover.', price: 899, durationMins: 300 },

  // Carpentry
  { id: 's16', providerId: 'p7', category: 'Carpentry', title: 'Furniture Assembly', description: 'Assemble flat-pack wardrobes, beds and modular units precisely.', price: 349, durationMins: 90 },
  { id: 's17', providerId: 'p7', category: 'Carpentry', title: 'Custom Shelving & Storage', description: 'Design and build bespoke shelves and storage to fit your space.', price: 1299, durationMins: 240 },
  { id: 's18', providerId: 'p8', category: 'Carpentry', title: 'Door & Hinge Repair', description: 'Fix sticking doors, sagging hinges and faulty door locks.', price: 299, durationMins: 60 },
  { id: 's19', providerId: 'p8', category: 'Carpentry', title: 'Drawer & Cabinet Fix', description: 'Repair broken drawer channels, handles and cabinet shutters.', price: 349, durationMins: 75 },

  // Painting
  { id: 's20', providerId: 'p9', category: 'Painting', title: 'Single Room Painting', description: 'Two-coat premium emulsion for one room incl. masking & clean-up.', price: 1499, durationMins: 360 },
  { id: 's21', providerId: 'p9', category: 'Painting', title: 'Accent / Texture Wall', description: 'Designer texture or accent finish on a feature wall.', price: 2499, durationMins: 300 },
  { id: 's22', providerId: 'p9', category: 'Painting', title: 'Touch-up & Patch Work', description: 'Patch cracks, fill holes and touch up scuffed walls.', price: 799, durationMins: 120 },

  // AC Repair
  { id: 's23', providerId: 'p10', category: 'AC Repair', title: 'AC Service & Deep Clean', description: 'Full service: coil clean, filter wash and performance check.', price: 399, durationMins: 60 },
  { id: 's24', providerId: 'p10', category: 'AC Repair', title: 'Gas Refill / Top-up', description: 'Leak test and refrigerant gas refill to restore cooling.', price: 1799, durationMins: 90 },
  { id: 's25', providerId: 'p11', category: 'AC Repair', title: 'AC Repair & Diagnosis', description: 'Diagnose and fix cooling, noise and water-leak issues.', price: 349, durationMins: 75 },
  { id: 's26', providerId: 'p11', category: 'AC Repair', title: 'Install / Uninstall AC', description: 'Mount or dismount split / window AC with copper piping.', price: 1499, durationMins: 150 },

  // Pest Control
  { id: 's27', providerId: 'p14', category: 'Pest Control', title: 'Cockroach & Ant Control', description: 'Gel and spray treatment for kitchens and wet areas.', price: 799, durationMins: 60 },
  { id: 's28', providerId: 'p14', category: 'Pest Control', title: 'Termite Treatment', description: 'Drill-fill-treat termite control with service warranty.', price: 2499, durationMins: 180 },
  { id: 's29', providerId: 'p14', category: 'Pest Control', title: 'Bed Bug Treatment', description: 'Targeted bed bug eradication for beds, sofas and crevices.', price: 1499, durationMins: 120 },

  // Salon at Home
  { id: 's30', providerId: 'p12', category: 'Salon at Home', title: 'Facial & Clean-up', description: 'Brightening facial with cleansing, exfoliation and massage.', price: 599, durationMins: 75 },
  { id: 's31', providerId: 'p12', category: 'Salon at Home', title: 'Waxing (Full Arms & Legs)', description: 'Gentle roll-on waxing with soothing post-care.', price: 499, durationMins: 60 },
  { id: 's32', providerId: 'p12', category: 'Salon at Home', title: 'Manicure & Pedicure', description: 'Relaxing mani-pedi with scrub, mask and polish.', price: 699, durationMins: 90 },
  { id: 's33', providerId: 'p13', category: 'Salon at Home', title: 'Party Makeup', description: 'Long-stay party makeup with lashes and styling.', price: 1499, durationMins: 90 },
  { id: 's34', providerId: 'p13', category: 'Salon at Home', title: 'Hair Spa & Styling', description: 'Nourishing hair spa with blow-dry and styling.', price: 599, durationMins: 75 },

  // Appliance Repair
  { id: 's35', providerId: 'p15', category: 'Appliance Repair', title: 'Washing Machine Repair', description: 'Fix drainage, spin and error-code issues on all brands.', price: 249, durationMins: 60 },
  { id: 's36', providerId: 'p15', category: 'Appliance Repair', title: 'Refrigerator Repair', description: 'Diagnose cooling, gas and compressor problems.', price: 349, durationMins: 75 },
  { id: 's37', providerId: 'p15', category: 'Appliance Repair', title: 'Microwave & Chimney Service', description: 'Service and repair microwaves and kitchen chimneys.', price: 299, durationMins: 60 },
];

// ---------------------------------------------------------------------------
// Reviews (a recent sample is shown per provider)
// ---------------------------------------------------------------------------
const reviewerPool = [
  'Ananya Desai', 'Rohit Malhotra', 'Priya Sharma', 'Karthik Reddy',
  'Sneha Pillai', 'Aditya Joshi', 'Divya Menon', 'Nikhil Bose',
  'Shreya Gupta', 'Manish Agarwal', 'Tanvi Shah', 'Harish Kumar',
];

const positiveComments = [
  'Arrived right on time and finished the job faster than I expected. Highly recommend!',
  'Super professional and explained everything clearly before starting. Great value.',
  'Left the place spotless and tidy. Will definitely book again.',
  'Polite, skilled and fairly priced. Exactly what I was hoping for.',
  'Solved an issue two others couldn’t. Absolute lifesaver.',
  'Booking was smooth and the work quality was top notch.',
];
const goodComments = [
  'Good work overall, just arrived a few minutes late but kept me updated.',
  'Did the job well. Slightly pricey but the quality made up for it.',
  'Reliable and friendly. Would use the service again.',
  'Neat work and reasonable rates. Happy with the outcome.',
];

const avatarFor = (name) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name
  )}&background=E2E8F0&color=0F172A&bold=true&size=128&format=png`;

const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000).toISOString();

export const reviews = (() => {
  const out = [];
  let r = 0;
  let reviewer = 0;
  providers.forEach((p) => {
    const count = 4; // show 4 recent reviews per provider
    for (let i = 0; i < count; i++) {
      const high = p.rating >= 4.7;
      const rating =
        i === count - 1 && !high ? 4 : Math.min(5, Math.round(p.rating + (i % 2 === 0 ? 0.2 : -0.1)));
      const name = reviewerPool[reviewer % reviewerPool.length];
      reviewer++;
      const comment =
        rating >= 5
          ? positiveComments[r % positiveComments.length]
          : goodComments[r % goodComments.length];
      out.push({
        id: `r${++r}`,
        providerId: p.id,
        userName: name,
        userAvatar: avatarFor(name),
        rating,
        comment,
        date: daysAgo(i * 6 + 2),
      });
    }
  });
  return out;
})();

// ---------------------------------------------------------------------------
// Users (passwords are plaintext here; hashed on load)
// ---------------------------------------------------------------------------
export const users = [
  {
    id: 'u1',
    name: 'Aarav Patel',
    email: 'customer@fixit.dev',
    password: 'password123',
    role: 'customer',
    phone: '+91 98765 43210',
  },
  {
    id: 'u2',
    name: 'Vikram Singh',
    email: 'provider@fixit.dev',
    password: 'password123',
    role: 'provider',
    phone: '+91 98765 11223',
    providerId: 'p3', // linked to the electrician profile above
  },
];

// ---------------------------------------------------------------------------
// Demo bookings (so the Bookings page looks alive for the demo customer)
// ---------------------------------------------------------------------------
const stepsUpTo = (statuses) =>
  statuses.map((status, i) => ({
    status,
    at: daysAgo(statuses.length - i),
  }));

export const bookings = [
  {
    id: 'b1',
    userId: 'u1',
    providerId: 'p5',
    providerName: 'Sunita Rao',
    providerAvatar: avatar('Sunita Rao', 'B91C1C'),
    category: 'Cleaning',
    serviceId: 's11',
    serviceTitle: 'Full Home Deep Clean',
    price: 299,
    date: daysAgo(2).slice(0, 10),
    slot: '10:00 AM',
    address: { line1: '402, Lake View Apartments, 1st Main', city: 'Bengaluru', pincode: '560102' },
    status: 'completed',
    statusHistory: stepsUpTo(['requested', 'confirmed', 'on_the_way', 'in_progress', 'completed']),
    reviewed: false,
    createdAt: daysAgo(3),
  },
  {
    id: 'b2',
    userId: 'u1',
    providerId: 'p10',
    providerName: 'Kiran Desai',
    providerAvatar: avatar('Kiran Desai', '0E7490'),
    category: 'AC Repair',
    serviceId: 's23',
    serviceTitle: 'AC Service & Deep Clean',
    price: 399,
    date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    slot: '04:00 PM',
    address: { line1: '402, Lake View Apartments, 1st Main', city: 'Bengaluru', pincode: '560102' },
    status: 'on_the_way',
    statusHistory: stepsUpTo(['requested', 'confirmed', 'on_the_way']),
    reviewed: false,
    createdAt: daysAgo(1),
  },
];
