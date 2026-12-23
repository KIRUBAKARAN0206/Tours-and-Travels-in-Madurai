import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const dbPath = path.resolve(process.cwd(), process.env.DB_PATH || './data/madurai_tours.db');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

export const db = new DatabaseSync(dbPath);

/**
 * Initialize SQLite schema and seed authentic Madurai Tours & Travels data.
 */
export function initDatabase() {
  db.exec(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS vehicles (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      seats TEXT NOT NULL,
      seats_count TEXT NOT NULL,
      luggage TEXT NOT NULL,
      bags_count TEXT NOT NULL,
      ac TEXT NOT NULL,
      price_label TEXT NOT NULL,
      rate_per_km INTEGER NOT NULL,
      one_way_rate INTEGER NOT NULL,
      min_km_per_day INTEGER NOT NULL,
      driver_batta INTEGER NOT NULL,
      day_rent INTEGER NOT NULL,
      running_km_rate INTEGER NOT NULL,
      car_photo TEXT NOT NULL,
      recommended INTEGER DEFAULT 0,
      features_json TEXT NOT NULL,
      terms TEXT NOT NULL,
      active INTEGER DEFAULT 1,
      sort_order INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS routes (
      id TEXT PRIMARY KEY,
      from_city TEXT NOT NULL,
      to_city TEXT NOT NULL,
      distance_km INTEGER NOT NULL,
      distance_label TEXT NOT NULL,
      duration TEXT NOT NULL,
      starting_price TEXT NOT NULL,
      sedan_price TEXT NOT NULL,
      suv_price TEXT NOT NULL,
      innova_price TEXT NOT NULL,
      popular INTEGER DEFAULT 0,
      image TEXT NOT NULL,
      highlights_json TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS packages (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      tamil_title TEXT NOT NULL,
      duration TEXT NOT NULL,
      price TEXT NOT NULL,
      price_numeric INTEGER NOT NULL,
      rating TEXT NOT NULL,
      category TEXT NOT NULL,
      badge TEXT,
      image TEXT NOT NULL,
      places_json TEXT NOT NULL,
      description TEXT NOT NULL,
      active INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      booking_code TEXT UNIQUE NOT NULL,
      trip_type TEXT NOT NULL,
      pickup_location TEXT NOT NULL,
      drop_destination TEXT NOT NULL,
      doorstep_address TEXT,
      pickup_date TEXT NOT NULL,
      return_date TEXT,
      pickup_time TEXT NOT NULL,
      vehicle_id TEXT NOT NULL,
      vehicle_name TEXT NOT NULL,
      passengers INTEGER NOT NULL DEFAULT 2,
      passenger_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      estimated_km INTEGER DEFAULT 0,
      estimated_fare INTEGER DEFAULT 0,
      notes TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      assigned_driver TEXT DEFAULT '',
      driver_phone TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      travel_details TEXT,
      message TEXT,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      city TEXT NOT NULL,
      trip_route TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      comment TEXT NOT NULL,
      verified INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  seedInitialData();
}

function seedInitialData() {
  const vehicleCount = db.prepare('SELECT COUNT(*) as count FROM vehicles').get().count;
  if (vehicleCount === 0) {
    const insertVehicle = db.prepare(`
      INSERT INTO vehicles (
        id, name, category, seats, seats_count, luggage, bags_count, ac,
        price_label, rate_per_km, one_way_rate, min_km_per_day, driver_batta,
        day_rent, running_km_rate, car_photo, recommended, features_json, terms, active, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
    `);

    const seedVehicles = [
      [
        'dzire', 'Swift Dzire AC', 'Sedan', 'Up to 4 passengers', '4 Seats',
        '2 Large Bags', '2 Bags', 'Air conditioning', '₹13/km',
        13, 14, 250, 300, 1600, 11, '/images/cars/dzire.webp', 0,
        JSON.stringify(['Up to 4 passengers', 'Air conditioning', 'Sedan comfort', 'Clean & sanitized']),
        'Tollgate, parking, driver allowance, hills & state permit extra', 1
      ],
      [
        'etios', 'Toyota Etios AC', 'Sedan', 'Up to 4 passengers', '4 Seats',
        'Extra Large Boot', '3 Bags', 'Air conditioning', '₹13/km',
        13, 14, 250, 300, 1600, 11, '/images/cars/etios.webp', 0,
        JSON.stringify(['Up to 4 passengers', 'Spacious legroom', 'Huge luggage space', 'Smooth highway drive']),
        'Tollgate, parking, driver allowance, hills & state permit extra', 2
      ],
      [
        'suv', 'Maruti Ertiga AC', 'Family SUV', 'Up to 6-7 passengers', '6-7 Seats',
        '3 Bags', '3 Bags', 'Dual AC', '₹18/km',
        18, 18, 300, 400, 2200, 12, '/images/cars/ertiga.webp', 0,
        JSON.stringify(['Up to 6-7 passengers', 'Dual air conditioning', 'Foldable 3rd row', 'Family trip favorite']),
        'Tollgate, parking, driver allowance, hills & state permit extra', 3
      ],
      [
        'innova', 'Toyota Innova AC', 'Luxury MPV', '7 Passengers', '7 Seats',
        '4 Bags', '4 Bags', 'Climate AC', '₹18/km',
        18, 19, 300, 500, 2200, 12, '/images/cars/innova.webp', 0,
        JSON.stringify(['Captain seats', 'Long journey comfort', 'High highway stability', 'Ample boot space']),
        'Tollgate, parking, driver allowance, hills & state permit extra', 4
      ],
      [
        'innova-crysta', 'Toyota Innova Crysta', 'VIP Luxury', '7 Passengers', '7 Seats',
        'Large Luggage Room', '4 Bags', 'High power dual AC', '₹20/km',
        20, 22, 300, 500, 2600, 16, '/images/cars/crysta.webp', 1,
        JSON.stringify(['VIP Reclining seats', 'Premium interiors', 'Ultra silent cabin', 'Long distance king']),
        'Tollgate, parking, driver allowance, hills & state permit extra', 5
      ],
      [
        'tempo-12', 'Tempo Traveller AC (12 Seater)', 'Group Minibus', '12 Passengers', '12 Seats',
        'Heavy duty top carrier', '10+ Bags', 'Pushback AC', '₹23/km',
        23, 25, 350, 600, 2700, 17, '/images/cars/tempo.webp', 0,
        JSON.stringify(['12 Pushback luxury seats', 'Group pilgrimage & marriage', 'Individual AC vents', 'Audio/LED setup']),
        'Tollgate, parking, driver allowance, hills & state permit extra', 6
      ],
      [
        'tempo-18', 'Tempo Traveller AC (18 Seater)', 'Large Group Luxury', '18 Passengers', '18 Seats',
        'Heavy duty top carrier', '15+ Bags', 'High Power Dual AC', '₹30/km',
        30, 32, 350, 700, 2900, 18, '/images/cars/tempo.webp', 0,
        JSON.stringify(['18 Pushback luxury seats', 'Spacious 2x1 seating layout', 'Large group holiday special', 'Audio/LED setup']),
        'Tollgate, parking, driver allowance, hills & state permit extra', 7
      ]
    ];

    for (const v of seedVehicles) {
      insertVehicle.run(...v);
    }
  }

  const routeCount = db.prepare('SELECT COUNT(*) as count FROM routes').get().count;
  if (routeCount === 0) {
    const insertRoute = db.prepare(`
      INSERT INTO routes (
        id, from_city, to_city, distance_km, distance_label, duration,
        starting_price, sedan_price, suv_price, innova_price, popular, image, highlights_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const seedRoutes = [
      ['madurai-chennai', 'Madurai', 'Chennai', 493, '493 km', '7 hr 30 min', '₹6,782', '₹6,782', '₹8,874', '₹10,353', 1, '/images/destinations/chennai.webp', JSON.stringify(['Marina Beach', 'Kapaleeshwarar Temple', 'Chennai Airport Drop'])],
      ['madurai-rameswaram', 'Madurai', 'Rameswaram', 173, '173 km', '3 hr 30 min', '₹2,816', '₹2,816', '₹3,460', '₹4,037', 1, '/images/destinations/rameswaram.webp', JSON.stringify(['Ramanathaswamy Temple', 'Pamban Sea Bridge', 'Dhanushkodi Point'])],
      ['madurai-kanyakumari', 'Madurai', 'Kanyakumari', 245, '245 km', '5 hr', '₹3,817', '₹3,817', '₹4,410', '₹5,145', 1, '/images/destinations/kanyakumari.webp', JSON.stringify(['Vivekananda Rock', 'Thiruvalluvar Statue', 'Triveni Sangam Sunset'])],
      ['madurai-coimbatore', 'Madurai', 'Coimbatore', 228, '228 km', '5 hr', '₹3,349', '₹3,349', '₹4,104', '₹4,788', 1, '/images/destinations/coimbatore.webp', JSON.stringify(['Isha Yoga Center', 'Marudhamalai Murugan', 'Coimbatore Airport'])],
      ['madurai-bangalore', 'Madurai', 'Bangalore', 435, '435 km', '8 hr', '₹6,307', '₹6,307', '₹7,830', '₹9,135', 0, '/images/destinations/bangalore.webp', JSON.stringify(['Electronic City Drop', 'Majestic Junction', 'Bangalore Airport (BLR)'])],
      ['madurai-trichy', 'Madurai', 'Trichy', 135, '135 km', '2 hr 15 min', '₹2,220', '₹2,220', '₹2,700', '₹3,150', 0, '/images/destinations/trichy.webp', JSON.stringify(['Rockfort Temple', 'Srirangam Temple', 'Trichy Airport (TRZ)'])],
      ['madurai-salem', 'Madurai', 'Salem', 229, '229 km', '4 hr 30 min', '₹3,714', '₹3,714', '₹4,122', '₹4,809', 0, '/images/destinations/salem.webp', JSON.stringify(['Yercaud Foothills', 'Salem Junction', 'Direct Highway Drop'])],
      ['madurai-pondicherry', 'Madurai', 'Pondicherry', 330, '330 km', '6 hr 30 min', '₹4,969', '₹4,969', '₹5,940', '₹6,930', 0, '/images/destinations/pondicherry.webp', JSON.stringify(['Promenade Beach', 'Auroville Dome', 'French Colony'])],
      ['madurai-trivandrum', 'Madurai', 'Trivandrum', 305, '305 km', '6 hr', '₹4,851', '₹4,851', '₹5,490', '₹6,405', 0, '/images/destinations/trivandrum.webp', JSON.stringify(['Padmanabhaswamy Temple', 'Kovalam Beach', 'Trivandrum Airport (TRV)'])]
    ];

    for (const r of seedRoutes) {
      insertRoute.run(...r);
    }
  }

  const pkgCount = db.prepare('SELECT COUNT(*) as count FROM packages').get().count;
  if (pkgCount === 0) {
    const insertPkg = db.prepare(`
      INSERT INTO packages (
        id, title, tamil_title, duration, price, price_numeric, rating, category, badge, image, places_json, description, active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);

    const seedPkgs = [
      [
        'madurai-local', 'Madurai City Heritage Tour', 'மதுரை பாரம்பரிய சுற்றுலா',
        '1 Day (8 Hrs / 80 Km)', '₹1,800', 1800, '4.9', 'Heritage Places', 'City Special',
        '/images/hero/meenakshi_amman_temple.webp',
        JSON.stringify(['Meenakshi Amman Temple', 'Thirumalai Nayak Palace', 'Gandhi Memorial Museum', 'Alagar Kovil (Azhagar Temple)', 'Vandiyur Mariamman Teppakulam']),
        'Experience the historic temple city with hassle-free doorstep pickup, palace tour, and darshan guidance.'
      ],
      [
        'rameswaram-tour', 'Madurai to Rameswaram Pilgrimage', 'ராமேஸ்வரம் புனித ஆன்மீகப் பயணம்',
        '1 or 2 Days', '₹2,816', 2816, '5.0', 'Temple Tours', 'Most Popular',
        '/images/destinations/rameswaram.webp',
        JSON.stringify(['Ramanathaswamy Temple (22 Theertham)', 'Pamban Sea Bridge', 'Dhanushkodi Ghost Town & Beach', 'Dr. APJ Abdul Kalam National Memorial', 'Agni Theertham']),
        'Sacred pilgrimage journey across the historical Pamban Sea Bridge and holy shore of Dhanushkodi.'
      ],
      [
        'kodaikanal-tour', 'Madurai to Kodaikanal Hill Escape', 'கொடைக்கானல் குளிர் சுற்றுலா',
        '2 Days / 1 Night', '₹4,500', 4500, '4.9', 'Hill Stations', 'Hill Escape',
        '/images/destinations/kodaikanal.webp',
        JSON.stringify(['Silver Cascade Waterfall', 'Kodaikanal Star Lake & Boating', 'Pillar Rocks & Guna Caves', "Bryant Park & Coaker's Walk", 'Pine Forest']),
        'Relax in the Princess of Hill Stations. Crisp mountain air, mist, and scenic waterfalls.'
      ],
      [
        'kanyakumari-tour', 'Madurai to Kanyakumari Coastal Tour', 'கன்னியாகுமரி முக்கடல் சங்கமம்',
        '2 Days / 1 Night', '₹3,817', 3817, '4.8', 'Heritage Places', 'Coastal Sunrise',
        '/images/destinations/kanyakumari.webp',
        JSON.stringify(['Vivekananda Rock Memorial', 'Thiruvalluvar 133ft Statue', 'Triveni Sangam Sunset & Sunrise', 'Bhagavathy Amman Temple', 'Padmanabhapuram Wooden Palace']),
        "Experience India's southernmost tip where Arabian Sea, Indian Ocean, and Bay of Bengal converge."
      ],
      [
        'coimbatore-isha', 'Madurai to Coimbatore & Isha Yoga', 'கோவை ஈஷா யோகா & மருதமலை சுற்றுலா',
        '1 or 2 Days', '₹3,349', 3349, '4.9', 'Temple Tours', 'Spiritual Circuit',
        '/images/destinations/coimbatore.webp',
        JSON.stringify(['Isha Yoga Center (Adiyogi 112ft)', 'Marudhamalai Murugan Temple', 'Dhyanalinga Meditation', 'GD Naidu Museum', 'Perur Pateeswarar Temple']),
        'Divine spiritual tour to Adiyogi and ancient temples of Coimbatore.'
      ],
      [
        'pondicherry-tour', 'Madurai to Pondicherry French Heritage', 'பாண்டிச்சேரி பிரெஞ்சு பாரம்பரிய சுற்றுலா',
        '2 Days / 1 Night', '₹4,969', 4969, '4.9', 'Heritage Places', 'Weekend Trip',
        '/images/destinations/pondicherry.webp',
        JSON.stringify(['Promenade Beach & Rock Beach', 'Auroville Matrimandir', 'Sri Aurobindo Ashram', 'French Quarter (White Town)', 'Paradise Beach Boat Ride']),
        'Charming French villas, peaceful beaches, and spiritual retreat at Auroville.'
      ]
    ];

    for (const p of seedPkgs) {
      insertPkg.run(...p);
    }
  }

  const reviewCount = db.prepare('SELECT COUNT(*) as count FROM reviews').get().count;
  if (reviewCount === 0) {
    const insertReview = db.prepare(`
      INSERT INTO reviews (customer_name, city, trip_route, rating, comment, verified)
      VALUES (?, ?, ?, ?, ?, 1)
    `);
    const seedReviews = [
      ['Karthik Subramanian', 'Chennai', 'Madurai → Rameswaram → Kanyakumari', 5, 'Booked an Innova Crysta for our 3-day family pilgrimage. Driver arrived 15 mins early at Madurai Junction and knew all temple darshan timings. Zero hidden charges!'],
      ['Priya Nandakumar', 'Bangalore', 'Madurai Airport → Kodaikanal', 5, 'Very clean Swift Dzire AC and smooth ghat road driving. The transparent per-km billing matched our initial estimate accurately.'],
      ['Rajeshwari & Family', 'Madurai', '12-Seater Tempo Traveller (Navagraha Tour)', 5, 'We booked a 12-seater pushback Tempo Traveller for 11 elders. Super comfortable AC and courteous chauffeur throughout the 4-day trip.'],
      ['Aravindhan V.', 'Coimbatore', 'Madurai City Sightseeing + Airport Drop', 5, 'Great local knowledge! Covered Meenakshi Temple, Thirumalai Nayakkar Mahal, and Alagar Kovil comfortably in one day before our evening flight.']
    ];
    for (const rev of seedReviews) {
      insertReview.run(...rev);
    }
  }

  // Ensure existing seeded routes & packages use destination-specific HDR images
  const routeImages = [
    ['madurai-chennai', '/images/destinations/chennai.webp'],
    ['madurai-rameswaram', '/images/destinations/rameswaram.webp'],
    ['madurai-kanyakumari', '/images/destinations/kanyakumari.webp'],
    ['madurai-coimbatore', '/images/destinations/coimbatore.webp'],
    ['madurai-bangalore', '/images/destinations/bangalore.webp'],
    ['madurai-trichy', '/images/destinations/trichy.webp'],
    ['madurai-salem', '/images/destinations/salem.webp'],
    ['madurai-pondicherry', '/images/destinations/pondicherry.webp'],
    ['madurai-trivandrum', '/images/destinations/trivandrum.webp']
  ];
  const updRouteImg = db.prepare('UPDATE routes SET image = ? WHERE id = ?');
  for (const [id, img] of routeImages) updRouteImg.run(img, id);

  const pkgImages = [
    ['madurai-local', '/images/hero/meenakshi_amman_temple.webp'],
    ['rameswaram-tour', '/images/destinations/rameswaram.webp'],
    ['kodaikanal-tour', '/images/destinations/kodaikanal.webp'],
    ['kanyakumari-tour', '/images/destinations/kanyakumari.webp'],
    ['coimbatore-isha', '/images/destinations/coimbatore.webp'],
    ['pondicherry-tour', '/images/destinations/pondicherry.webp']
  ];
  const updPkgImg = db.prepare('UPDATE packages SET image = ? WHERE id = ?');
  for (const [id, img] of pkgImages) updPkgImg.run(img, id);

  const vehicleImages = [
    ['dzire', '/images/cars/dzire.webp'],
    ['etios', '/images/cars/etios.webp'],
    ['suv', '/images/cars/ertiga.webp'],
    ['innova', '/images/cars/innova.webp'],
    ['innova-crysta', '/images/cars/crysta.webp'],
    ['tempo-12', '/images/cars/tempo.webp'],
    ['tempo-18', '/images/cars/tempo.webp']
  ];
  const updVehImg = db.prepare('UPDATE vehicles SET car_photo = ? WHERE id = ?');
  for (const [id, img] of vehicleImages) updVehImg.run(img, id);
}
