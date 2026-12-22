import express from 'express';
import { db } from '../db/database.js';

const router = express.Router();

const BUSINESS_INFO = {
  brandName: 'Tours and Travels in Madurai',
  tagline: 'Travel with Trust',
  phone: process.env.BUSINESS_PHONE || '+91 80721 22591',
  whatsapp: process.env.BUSINESS_WHATSAPP || '918072122591',
  email: process.env.BUSINESS_EMAIL || 'ponnumanim90@gmail.com',
  address: '295/2, Santhosh Nagar, Nethaji Street, Vallananthapuram, Avaniapuram, Madurai, Tamil Nadu - 625012',
  cities: [
    'Madurai', 'Chennai', 'Bangalore', 'Coimbatore', 'Rameswaram',
    'Kanyakumari', 'Pondicherry', 'Salem', 'Trichy', 'Trivandrum',
    'Kodaikanal', 'Munnar', 'Palani', 'Thiruchendur', 'Thekkady', 'Ooty'
  ],
  airportPackages: [
    {
      id: 'sedan_4',
      name: 'Sedan Airport / Local (20 Km)',
      carType: 'Swift Dzire / Etios AC',
      hours: 4,
      allowedKm: 20,
      baseFare: 800,
      extraKm: '₹15/km',
      extraHour: '₹300/hr',
      features: ['Pickup from Madurai Airport (IXM) or City', 'Up to 4 passengers', 'AC enabled', 'Doorstep drop']
    },
    {
      id: 'suv_4',
      name: 'SUV Airport / Local (20 Km)',
      carType: 'Ertiga / Innova AC',
      hours: 4,
      allowedKm: 20,
      baseFare: 1500,
      extraKm: '₹20/km',
      extraHour: '₹600/hr',
      features: ['Madurai Airport to City Transfer', 'Up to 6-7 passengers', 'Spacious luggage room', 'Direct chauffeur pickup']
    }
  ]
};

function mapVehicle(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    seats: row.seats,
    seatsCount: row.seats_count,
    luggage: row.luggage,
    bagsCount: row.bags_count,
    ac: row.ac,
    price: row.price_label,
    ratePerKm: row.rate_per_km,
    oneWayRate: row.one_way_rate,
    minKmPerDay: row.min_km_per_day,
    driverBatta: row.driver_batta,
    dayRent: row.day_rent,
    runningKmRate: row.running_km_rate,
    carPhoto: row.car_photo,
    recommended: Boolean(row.recommended),
    features: JSON.parse(row.features_json || '[]'),
    terms: row.terms,
    active: Boolean(row.active),
    outstation: {
      rate: `₹${row.rate_per_km}/km (Round Trip)`,
      oneWay: `₹${row.one_way_rate}/km (One Way)`,
      minKm: `${row.min_km_per_day} km / Day`,
      driverBatta: `₹${row.driver_batta} / Day`,
      notes: 'Tollgate, parking, permit charges borne by customer'
    },
    dayRental: {
      perDay: `₹${row.day_rent.toLocaleString('en-IN')}/day`,
      runningKm: `₹${row.running_km_rate}/km`,
      minKm: `${row.min_km_per_day} km`,
      kmCharges: `₹${row.rate_per_km}/km`,
      terms: row.terms
    }
  };
}

function mapRoute(row) {
  return {
    id: row.id,
    from: row.from_city,
    to: row.to_city,
    distanceKm: row.distance_km,
    distance: row.distance_label,
    duration: row.duration,
    price: row.starting_price,
    sedanPrice: row.sedan_price,
    suvPrice: row.suv_price,
    innovaPrice: row.innova_price,
    popular: Boolean(row.popular),
    image: row.image,
    highlights: JSON.parse(row.highlights_json || '[]')
  };
}

function mapPackage(row) {
  return {
    id: row.id,
    title: row.title,
    tamilTitle: row.tamil_title,
    duration: row.duration,
    price: row.price,
    priceNumeric: row.price_numeric,
    rating: row.rating,
    category: row.category,
    badge: row.badge,
    image: row.image,
    places: JSON.parse(row.places_json || '[]'),
    desc: row.description
  };
}

function computeFareEstimate({ tripType, vehicle, distanceKm, days }) {
  const numDays = Math.max(1, Number(days) || 1);
  const rawKm = Math.max(0, Number(distanceKm) || 0);

  if (tripType === 'local') {
    const isLarge = ['suv', 'innova', 'innova-crysta', 'tempo-12', 'tempo-18'].includes(vehicle.id);
    const base = isLarge ? 2600 : 1800;
    return {
      tripType,
      billableKm: 80,
      days: 1,
      kmCharge: base,
      driverBatta: 0,
      estimatedTotal: base,
      breakdown: `8 Hrs / 80 Km Local Madurai Sightseeing (${vehicle.name})`,
      extraNotes: 'Extra km and extra hour billed as per tariff. Parking & temple entry fees extra.'
    };
  }

  if (tripType === 'airport') {
    const isLarge = ['suv', 'innova', 'innova-crysta', 'tempo-12', 'tempo-18'].includes(vehicle.id);
    const base = isLarge ? 1500 : 800;
    return {
      tripType,
      billableKm: 20,
      days: 1,
      kmCharge: base,
      driverBatta: 0,
      estimatedTotal: base,
      breakdown: `Madurai Airport (IXM) / Railway Junction Transfer up to 20 Km`,
      extraNotes: 'Airport parking / toll charges actuals apply if applicable.'
    };
  }

  if (tripType === 'day_rental') {
    const dayRentTotal = vehicle.day_rent * numDays;
    const kmTotal = rawKm * vehicle.running_km_rate;
    const battaTotal = vehicle.driver_batta * numDays;
    return {
      tripType,
      billableKm: rawKm,
      days: numDays,
      kmCharge: dayRentTotal + kmTotal,
      driverBatta: battaTotal,
      estimatedTotal: dayRentTotal + kmTotal + battaTotal,
      breakdown: `${numDays} day(s) × ₹${vehicle.day_rent}/day + ${rawKm} km × ₹${vehicle.running_km_rate}/km + ₹${battaTotal} driver batta`,
      extraNotes: 'Tollgate, parking, hills & state permit extra as actuals.'
    };
  }

  if (tripType === 'outstation_oneway') {
    const effectiveKm = Math.max(rawKm || 150, 150);
    const kmCharge = effectiveKm * vehicle.one_way_rate;
    const batta = vehicle.driver_batta;
    return {
      tripType,
      billableKm: effectiveKm,
      days: 1,
      kmCharge,
      driverBatta: batta,
      estimatedTotal: kmCharge + batta,
      breakdown: `${effectiveKm} km (min 150 km) × ₹${vehicle.one_way_rate}/km + ₹${batta} driver batta`,
      extraNotes: 'One-way toll & state permit charges actuals extra.'
    };
  }

  // Default: outstation_round
  const tripDistance = rawKm > 0 ? rawKm * 2 : vehicle.min_km_per_day * numDays;
  const minBillableKm = vehicle.min_km_per_day * numDays;
  const billableKm = Math.max(tripDistance, minBillableKm);
  const kmCharge = billableKm * vehicle.rate_per_km;
  const batta = vehicle.driver_batta * numDays;

  return {
    tripType: 'outstation_round',
    billableKm,
    days: numDays,
    kmCharge,
    driverBatta: batta,
    estimatedTotal: kmCharge + batta,
    breakdown: `${billableKm} billable km (min ${vehicle.min_km_per_day} km/day × ${numDays}d) × ₹${vehicle.rate_per_km}/km + ₹${batta} driver batta`,
    extraNotes: 'Tollgate, parking, hills & state permit charges borne by customer.'
  };
}

router.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'Tours and Travels in Madurai API', timestamp: new Date().toISOString() });
});

router.get('/catalog', (_req, res) => {
  const vehicles = db.prepare('SELECT * FROM vehicles WHERE active = 1 ORDER BY sort_order ASC').all().map(mapVehicle);
  const routes = db.prepare('SELECT * FROM routes ORDER BY popular DESC, distance_km ASC').all().map(mapRoute);
  const packages = db.prepare('SELECT * FROM packages WHERE active = 1').all().map(mapPackage);
  const reviews = db.prepare('SELECT * FROM reviews ORDER BY id DESC LIMIT 12').all();

  res.json({
    business: BUSINESS_INFO,
    vehicles,
    routes,
    packages,
    reviews
  });
});

router.get('/vehicles', (_req, res) => {
  const vehicles = db.prepare('SELECT * FROM vehicles WHERE active = 1 ORDER BY sort_order ASC').all().map(mapVehicle);
  res.json({ vehicles });
});

router.get('/routes', (req, res) => {
  const search = (req.query.q || '').toString().trim().toLowerCase();
  let rows = db.prepare('SELECT * FROM routes ORDER BY popular DESC, distance_km ASC').all().map(mapRoute);
  if (search) {
    rows = rows.filter((r) => r.to.toLowerCase().includes(search) || r.from.toLowerCase().includes(search));
  }
  res.json({ routes: rows });
});

router.get('/packages', (req, res) => {
  const category = (req.query.category || '').toString().trim();
  let rows = db.prepare('SELECT * FROM packages WHERE active = 1').all().map(mapPackage);
  if (category && category !== 'All') {
    rows = rows.filter((p) => p.category === category);
  }
  res.json({ packages: rows });
});

router.post('/estimate-fare', (req, res) => {
  const { tripType = 'outstation_round', vehicleId = 'dzire', fromCity, toCity, customKm, days = 1 } = req.body || {};

  const vehicle = db.prepare('SELECT * FROM vehicles WHERE id = ?').get(vehicleId)
    || db.prepare('SELECT * FROM vehicles WHERE id = ?').get('dzire');

  if (!vehicle) {
    return res.status(404).json({ error: 'Vehicle not found' });
  }

  let distanceKm = Number(customKm) || 0;
  let matchedRoute = null;
  if (!distanceKm && toCity) {
    matchedRoute = db.prepare('SELECT * FROM routes WHERE LOWER(to_city) = LOWER(?)').get(toCity.trim());
    if (matchedRoute) {
      distanceKm = matchedRoute.distance_km;
    }
  }
  if (!distanceKm) {
    distanceKm = 250;
  }

  const estimate = computeFareEstimate({ tripType, vehicle, distanceKm, days });
  res.json({
    vehicle: mapVehicle(vehicle),
    route: matchedRoute ? mapRoute(matchedRoute) : null,
    fromCity: fromCity || 'Madurai',
    toCity: toCity || 'Custom Destination',
    oneWayDistanceKm: distanceKm,
    ...estimate
  });
});

router.post('/bookings', (req, res) => {
  const {
    tripType = 'outstation_round',
    pickupLocation = 'Madurai',
    dropDestination = 'Rameswaram',
    doorstepAddress = '',
    pickupDate,
    returnDate = '',
    pickupTime = '06:00',
    vehicleId = 'dzire',
    passengers = 2,
    passengerName,
    phone,
    email = '',
    days = 1,
    customKm = 0,
    notes = ''
  } = req.body || {};

  if (!passengerName || !passengerName.trim()) {
    return res.status(400).json({ error: 'Passenger name is required.' });
  }
  const cleanPhone = (phone || '').toString().replace(/\s+/g, '');
  if (!cleanPhone || cleanPhone.length < 8) {
    return res.status(400).json({ error: 'Valid contact phone number is required.' });
  }
  if (!pickupDate) {
    return res.status(400).json({ error: 'Pickup date is required.' });
  }

  const vehicle = db.prepare('SELECT * FROM vehicles WHERE id = ? OR LOWER(name) = LOWER(?)').get(vehicleId, vehicleId)
    || db.prepare('SELECT * FROM vehicles WHERE id = ?').get('dzire');

  const routeRow = dropDestination
    ? db.prepare('SELECT * FROM routes WHERE LOWER(to_city) = LOWER(?)').get(dropDestination.trim())
    : null;
  const distKm = Number(customKm) || (routeRow ? routeRow.distance_km : 0);
  const estimate = computeFareEstimate({ tripType, vehicle, distanceKm: distKm, days });

  let bookingCode = '';
  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = `MBT-${Math.floor(1000 + Math.random() * 9000)}`;
    const exists = db.prepare('SELECT 1 FROM bookings WHERE booking_code = ?').get(candidate);
    if (!exists) {
      bookingCode = candidate;
      break;
    }
  }
  if (!bookingCode) {
    bookingCode = `MBT-${Date.now().toString().slice(-5)}`;
  }

  const finalDrop = tripType === 'local' ? 'Local Madurai Sightseeing (8 Hr / 80 Km)' : dropDestination;

  const result = db.prepare(`
    INSERT INTO bookings (
      booking_code, trip_type, pickup_location, drop_destination, doorstep_address,
      pickup_date, return_date, pickup_time, vehicle_id, vehicle_name, passengers,
      passenger_name, phone, email, estimated_km, estimated_fare, notes, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
  `).run(
    bookingCode,
    tripType,
    pickupLocation.trim(),
    finalDrop.trim(),
    doorstepAddress.trim(),
    pickupDate,
    returnDate || '',
    pickupTime,
    vehicle.id,
    vehicle.name,
    Math.max(1, Number(passengers) || 2),
    passengerName.trim(),
    cleanPhone,
    email.trim(),
    estimate.billableKm,
    estimate.estimatedTotal,
    notes.trim()
  );

  const created = db.prepare('SELECT * FROM bookings WHERE id = ?').get(result.lastInsertRowid);

  const tripTypeLabels = {
    outstation_round: 'Outstation Round Trip',
    outstation_oneway: 'Outstation One-Way Drop',
    local: 'Local Madurai Sightseeing (8 Hr / 80 Km)',
    airport: 'Madurai Airport / Station Transfer',
    day_rental: 'Multi-Day Outstation Rental'
  };

  const waMessage = [
    '*NEW CAB BOOKING - TOURS AND TRAVELS IN MADURAI*',
    '━━━━━━━━━━━━━━━━━━━━━━━━',
    `🎫 *Booking ID:* #${bookingCode}`,
    `🚖 *Trip Type:* ${tripTypeLabels[tripType] || tripType}`,
    `📍 *Pickup:* ${pickupLocation}`,
    `🎯 *Drop:* ${finalDrop}`,
    `🏠 *Address:* ${doorstepAddress || 'To be shared on call'}`,
    `📅 *Pickup Date:* ${pickupDate}${tripType === 'outstation_round' && returnDate ? ` (Return: ${returnDate})` : ''}`,
    `⏰ *Pickup Time:* ${pickupTime}`,
    `🚗 *Vehicle:* ${vehicle.name} (${vehicle.price_label})`,
    `💰 *Est. Fare:* ₹${estimate.estimatedTotal.toLocaleString('en-IN')}`,
    `👥 *Passengers:* ${passengers}`,
    `👤 *Name:* ${passengerName}`,
    `📞 *Phone:* ${cleanPhone}`,
    `📝 *Notes:* ${notes || 'None'}`,
    '━━━━━━━━━━━━━━━━━━━━━━━━',
    'Please confirm cab availability & driver details.'
  ].join('\n');

  res.status(201).json({
    booking: created,
    estimate,
    whatsappUrl: `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(waMessage)}`
  });
});

router.get('/bookings/track', (req, res) => {
  const code = (req.query.code || '').toString().trim().toUpperCase().replace(/^#/, '');
  const phone = (req.query.phone || '').toString().replace(/\s+/g, '');

  if (!code) {
    return res.status(400).json({ error: 'Booking ID (e.g., MBT-1234) is required.' });
  }

  const booking = db.prepare('SELECT * FROM bookings WHERE UPPER(booking_code) = ?').get(code);
  if (!booking) {
    return res.status(404).json({ error: `No booking found with ID #${code}` });
  }

  if (phone && !booking.phone.endsWith(phone.slice(-4))) {
    return res.status(403).json({ error: 'Phone number does not match this booking ID.' });
  }

  res.json({ booking });
});

router.post('/enquiries', (req, res) => {
  const { name, phone, email = '', travelDetails = '', message = '' } = req.body || {};

  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Name is required.' });
  }
  if (!phone || phone.toString().trim().length < 8) {
    return res.status(400).json({ error: 'Valid phone number is required.' });
  }

  const result = db.prepare(`
    INSERT INTO enquiries (name, phone, email, travel_details, message, status)
    VALUES (?, ?, ?, ?, ?, 'new')
  `).run(name.trim(), phone.toString().trim(), email.trim(), travelDetails.trim(), message.trim());

  const created = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(result.lastInsertRowid);
  const waText = [
    '*Customer Enquiry - Tours and Travels in Madurai*',
    `👤 *Name:* ${name}`,
    `📞 *Phone:* ${phone}`,
    `🚖 *Travel Details:* ${travelDetails || 'General Enquiry'}`,
    `💬 *Message:* ${message || 'No additional note'}`
  ].join('\n');

  res.status(201).json({
    enquiry: created,
    whatsappUrl: `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(waText)}`
  });
});

router.get('/reviews', (_req, res) => {
  const reviews = db.prepare('SELECT * FROM reviews ORDER BY id DESC LIMIT 20').all();
  res.json({ reviews });
});

router.post('/reviews', (req, res) => {
  const { customerName, city = 'Madurai', tripRoute, rating = 5, comment } = req.body || {};
  if (!customerName || !tripRoute || !comment) {
    return res.status(400).json({ error: 'Name, trip route, and review comment are required.' });
  }
  const safeRating = Math.min(5, Math.max(1, Number(rating) || 5));
  const result = db.prepare(`
    INSERT INTO reviews (customer_name, city, trip_route, rating, comment, verified)
    VALUES (?, ?, ?, ?, ?, 1)
  `).run(customerName.trim(), city.trim(), tripRoute.trim(), safeRating, comment.trim());

  const created = db.prepare('SELECT * FROM reviews WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({ review: created });
});

export default router;
