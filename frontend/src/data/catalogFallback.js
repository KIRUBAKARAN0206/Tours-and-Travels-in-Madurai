import { BUSINESS_INFO } from './constants';

export const DEFAULT_CATALOG = {
  business: {
    ...BUSINESS_INFO,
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
  },
  vehicles: [
    {
      id: 'dzire',
      name: 'Swift Dzire AC',
      category: 'Sedan',
      seats: 'Up to 4 passengers',
      seatsCount: '4 Seats',
      luggage: '2 Large Bags',
      bagsCount: '2 Bags',
      ac: 'Air conditioning',
      price: '₹13/km',
      ratePerKm: 13,
      oneWayRate: 14,
      minKmPerDay: 250,
      driverBatta: 300,
      dayRent: 1600,
      runningKmRate: 11,
      carPhoto: '/images/cars/dzire.webp',
      recommended: false,
      features: ['Up to 4 passengers', 'Air conditioning', 'Sedan comfort', 'Clean & sanitized'],
      outstation: {
        rate: '₹13/km (Round Trip)',
        oneWay: '₹14/km (One Way)',
        minKm: '250 km / Day',
        driverBatta: '₹300 / Day',
        notes: 'Tollgate, parking, permit charges borne by customer'
      },
      dayRental: {
        perDay: '₹1,600/day',
        runningKm: '₹11/km',
        minKm: '250 km',
        kmCharges: '₹13/km',
        terms: 'Tollgate, parking, driver allowance, hills & state permit extra'
      }
    },
    {
      id: 'etios',
      name: 'Toyota Etios AC',
      category: 'Sedan',
      seats: 'Up to 4 passengers',
      seatsCount: '4 Seats',
      luggage: 'Extra Large Boot',
      bagsCount: '3 Bags',
      ac: 'Air conditioning',
      price: '₹13/km',
      ratePerKm: 13,
      oneWayRate: 14,
      minKmPerDay: 250,
      driverBatta: 300,
      dayRent: 1600,
      runningKmRate: 11,
      carPhoto: '/images/cars/etios.webp',
      recommended: false,
      features: ['Up to 4 passengers', 'Spacious legroom', 'Huge luggage space', 'Smooth highway drive'],
      outstation: {
        rate: '₹13/km (Round Trip)',
        oneWay: '₹14/km (One Way)',
        minKm: '250 km / Day',
        driverBatta: '₹300 / Day',
        notes: 'Tollgate, parking, permit charges borne by customer'
      },
      dayRental: {
        perDay: '₹1,600/day',
        runningKm: '₹11/km',
        minKm: '250 km',
        kmCharges: '₹13/km',
        terms: 'Tollgate, parking, driver allowance, hills & state permit extra'
      }
    },
    {
      id: 'suv',
      name: 'Maruti Ertiga AC',
      category: 'Family SUV',
      seats: 'Up to 6-7 passengers',
      seatsCount: '6-7 Seats',
      luggage: '3 Bags',
      bagsCount: '3 Bags',
      ac: 'Dual AC',
      price: '₹18/km',
      ratePerKm: 18,
      oneWayRate: 18,
      minKmPerDay: 300,
      driverBatta: 400,
      dayRent: 2200,
      runningKmRate: 12,
      carPhoto: '/images/cars/ertiga.webp',
      recommended: false,
      features: ['Up to 6-7 passengers', 'Dual air conditioning', 'Foldable 3rd row', 'Family trip favorite'],
      outstation: {
        rate: '₹18/km (Round Trip)',
        oneWay: '₹18/km (One Way)',
        minKm: '300 km / Day',
        driverBatta: '₹400 / Day',
        notes: 'Tollgate, parking, permit charges borne by customer'
      },
      dayRental: {
        perDay: '₹2,200/day',
        runningKm: '₹12/km',
        minKm: '300 km',
        kmCharges: '₹18/km',
        terms: 'Tollgate, parking, driver allowance, hills & state permit extra'
      }
    },
    {
      id: 'innova',
      name: 'Toyota Innova AC',
      category: 'Luxury MPV',
      seats: '7 Passengers',
      seatsCount: '7 Seats',
      luggage: '4 Bags',
      bagsCount: '4 Bags',
      ac: 'Climate AC',
      price: '₹18/km',
      ratePerKm: 18,
      oneWayRate: 19,
      minKmPerDay: 300,
      driverBatta: 500,
      dayRent: 2200,
      runningKmRate: 12,
      carPhoto: '/images/cars/innova.webp',
      recommended: false,
      features: ['Captain seats', 'Long journey comfort', 'High highway stability', 'Ample boot space'],
      outstation: {
        rate: '₹18/km (Round Trip)',
        oneWay: '₹19/km (One Way)',
        minKm: '300 km / Day',
        driverBatta: '₹500 / Day',
        notes: 'Tollgate, parking, permit charges borne by customer'
      },
      dayRental: {
        perDay: '₹2,200/day',
        runningKm: '₹12/km',
        minKm: '300 km',
        kmCharges: '₹18/km',
        terms: 'Tollgate, parking, driver allowance, hills & state permit extra'
      }
    },
    {
      id: 'innova-crysta',
      name: 'Toyota Innova Crysta',
      category: 'VIP Luxury',
      seats: '7 Passengers',
      seatsCount: '7 Seats',
      luggage: 'Large Luggage Room',
      bagsCount: '4 Bags',
      ac: 'High power dual AC',
      price: '₹20/km',
      ratePerKm: 20,
      oneWayRate: 22,
      minKmPerDay: 300,
      driverBatta: 500,
      dayRent: 2600,
      runningKmRate: 16,
      carPhoto: '/images/cars/crysta.webp',
      recommended: true,
      features: ['VIP Reclining seats', 'Premium interiors', 'Ultra silent cabin', 'Long distance king'],
      outstation: {
        rate: '₹20/km (Round Trip)',
        oneWay: '₹22/km (One Way)',
        minKm: '300 km / Day',
        driverBatta: '₹500 / Day',
        notes: 'Tollgate, parking, permit charges borne by customer'
      },
      dayRental: {
        perDay: '₹2,600/day',
        runningKm: '₹16/km',
        minKm: '300 km',
        kmCharges: '₹20/km',
        terms: 'Tollgate, parking, driver allowance, hills & state permit extra'
      }
    },
    {
      id: 'tempo-12',
      name: 'Tempo Traveller AC (12 Seater)',
      category: 'Group Minibus',
      seats: '12 Passengers',
      seatsCount: '12 Seats',
      luggage: 'Heavy duty top carrier',
      bagsCount: '10+ Bags',
      ac: 'Pushback AC',
      price: '₹23/km',
      ratePerKm: 23,
      oneWayRate: 25,
      minKmPerDay: 350,
      driverBatta: 600,
      dayRent: 2700,
      runningKmRate: 17,
      carPhoto: '/images/cars/tempo.webp',
      recommended: false,
      features: ['12 Pushback luxury seats', 'Group pilgrimage & marriage', 'Individual AC vents', 'Audio/LED setup'],
      outstation: {
        rate: '₹23/km (Round Trip)',
        oneWay: '₹25/km (One Way)',
        minKm: '350 km / Day',
        driverBatta: '₹600 / Day',
        notes: 'Tollgate, parking, permit charges borne by customer'
      },
      dayRental: {
        perDay: '₹2,700/day',
        runningKm: '₹17/km',
        minKm: '350 km',
        kmCharges: '₹23/km',
        terms: 'Tollgate, parking, driver allowance, hills & state permit extra'
      }
    },
    {
      id: 'tempo-18',
      name: 'Tempo Traveller AC (18 Seater)',
      category: 'Large Group Luxury',
      seats: '18 Passengers',
      seatsCount: '18 Seats',
      luggage: 'Heavy duty top carrier',
      bagsCount: '15+ Bags',
      ac: 'High Power Dual AC',
      price: '₹30/km',
      ratePerKm: 30,
      oneWayRate: 32,
      minKmPerDay: 350,
      driverBatta: 700,
      dayRent: 2900,
      runningKmRate: 18,
      carPhoto: '/images/cars/tempo.webp',
      recommended: false,
      features: ['18 Pushback luxury seats', 'Spacious 2x1 seating layout', 'Large group holiday special', 'Audio/LED setup'],
      outstation: {
        rate: '₹30/km (Round Trip)',
        oneWay: '₹32/km (One Way)',
        minKm: '350 km / Day',
        driverBatta: '₹700 / Day',
        notes: 'Tollgate, parking, permit charges borne by customer'
      },
      dayRental: {
        perDay: '₹2,900/day',
        runningKm: '₹18/km',
        minKm: '350 km',
        kmCharges: '₹30/km',
        terms: 'Tollgate, parking, driver allowance, hills & state permit extra'
      }
    }
  ],
  routes: [
    {
      id: 'madurai-rameswaram',
      from: 'Madurai',
      to: 'Rameswaram',
      distanceKm: 173,
      distance: '173 km',
      duration: '3 hr 30 min',
      price: '₹2,816',
      sedanPrice: '₹2,816',
      suvPrice: '₹3,460',
      innovaPrice: '₹4,037',
      popular: true,
      image: '/images/destinations/rameswaram.webp',
      highlights: ['Ramanathaswamy Temple', 'Pamban Sea Bridge', 'Dhanushkodi Point']
    },
    {
      id: 'madurai-coimbatore',
      from: 'Madurai',
      to: 'Coimbatore',
      distanceKm: 228,
      distance: '228 km',
      duration: '5 hr',
      price: '₹3,349',
      sedanPrice: '₹3,349',
      suvPrice: '₹4,104',
      innovaPrice: '₹4,788',
      popular: true,
      image: '/images/destinations/coimbatore.webp',
      highlights: ['Isha Yoga Center', 'Marudhamalai Murugan', 'Coimbatore Airport']
    },
    {
      id: 'madurai-kanyakumari',
      from: 'Madurai',
      to: 'Kanyakumari',
      distanceKm: 245,
      distance: '245 km',
      duration: '5 hr',
      price: '₹3,817',
      sedanPrice: '₹3,817',
      suvPrice: '₹4,410',
      innovaPrice: '₹5,145',
      popular: true,
      image: '/images/destinations/kanyakumari.webp',
      highlights: ['Vivekananda Rock', 'Thiruvalluvar Statue', 'Triveni Sangam Sunset']
    },
    {
      id: 'madurai-chennai',
      from: 'Madurai',
      to: 'Chennai',
      distanceKm: 493,
      distance: '493 km',
      duration: '7 hr 30 min',
      price: '₹6,782',
      sedanPrice: '₹6,782',
      suvPrice: '₹8,874',
      innovaPrice: '₹10,353',
      popular: true,
      image: '/images/destinations/chennai.webp',
      highlights: ['Marina Beach', 'Kapaleeshwarar Temple', 'Chennai Airport Drop']
    },
    {
      id: 'madurai-trichy',
      from: 'Madurai',
      to: 'Trichy',
      distanceKm: 135,
      distance: '135 km',
      duration: '2 hr 15 min',
      price: '₹2,220',
      sedanPrice: '₹2,220',
      suvPrice: '₹2,700',
      innovaPrice: '₹3,150',
      popular: false,
      image: '/images/destinations/trichy.webp',
      highlights: ['Rockfort Temple', 'Srirangam Temple', 'Trichy Airport (TRZ)']
    },
    {
      id: 'madurai-salem',
      from: 'Madurai',
      to: 'Salem',
      distanceKm: 229,
      distance: '229 km',
      duration: '4 hr 30 min',
      price: '₹3,714',
      sedanPrice: '₹3,714',
      suvPrice: '₹4,122',
      innovaPrice: '₹4,809',
      popular: false,
      image: '/images/destinations/salem.webp',
      highlights: ['Yercaud Foothills', 'Salem Junction', 'Direct Highway Drop']
    },
    {
      id: 'madurai-trivandrum',
      from: 'Madurai',
      to: 'Trivandrum',
      distanceKm: 305,
      distance: '305 km',
      duration: '6 hr',
      price: '₹4,851',
      sedanPrice: '₹4,851',
      suvPrice: '₹5,490',
      innovaPrice: '₹6,405',
      popular: false,
      image: '/images/destinations/trivandrum.webp',
      highlights: ['Padmanabhaswamy Temple', 'Kovalam Beach', 'Trivandrum Airport (TRV)']
    },
    {
      id: 'madurai-pondicherry',
      from: 'Madurai',
      to: 'Pondicherry',
      distanceKm: 330,
      distance: '330 km',
      duration: '6 hr 30 min',
      price: '₹4,969',
      sedanPrice: '₹4,969',
      suvPrice: '₹5,940',
      innovaPrice: '₹6,930',
      popular: false,
      image: '/images/destinations/pondicherry.webp',
      highlights: ['Promenade Beach', 'Auroville Dome', 'French Colony']
    },
    {
      id: 'madurai-bangalore',
      from: 'Madurai',
      to: 'Bangalore',
      distanceKm: 435,
      distance: '435 km',
      duration: '8 hr',
      price: '₹6,307',
      sedanPrice: '₹6,307',
      suvPrice: '₹7,830',
      innovaPrice: '₹9,135',
      popular: false,
      image: '/images/destinations/bangalore.webp',
      highlights: ['Electronic City Drop', 'Majestic Junction', 'Bangalore Airport (BLR)']
    }
  ],
  packages: [
    {
      id: 'madurai-local',
      title: 'Madurai City Heritage Tour',
      tamilTitle: 'மதுரை பாரம்பரிய சுற்றுலா',
      duration: '1 Day (8 Hrs / 80 Km)',
      price: '₹1,800',
      priceNumeric: 1800,
      rating: '4.9',
      category: 'Heritage Places',
      badge: 'City Special',
      image: '/images/hero/meenakshi_amman_temple.webp',
      places: ['Meenakshi Amman Temple', 'Thirumalai Nayak Palace', 'Gandhi Memorial Museum', 'Alagar Kovil (Azhagar Temple)', 'Vandiyur Mariamman Teppakulam'],
      desc: 'Experience the historic temple city with hassle-free doorstep pickup, palace tour, and darshan guidance.'
    },
    {
      id: 'rameswaram-tour',
      title: 'Madurai to Rameswaram Pilgrimage',
      tamilTitle: 'ராமேஸ்வரம் புனித ஆன்மீகப் பயணம்',
      duration: '1 or 2 Days',
      price: '₹2,816',
      priceNumeric: 2816,
      rating: '5.0',
      category: 'Temple Tours',
      badge: 'Most Popular',
      image: '/images/destinations/rameswaram.webp',
      places: ['Ramanathaswamy Temple (22 Theertham)', 'Pamban Sea Bridge', 'Dhanushkodi Ghost Town & Beach', 'Dr. APJ Abdul Kalam National Memorial', 'Agni Theertham'],
      desc: 'Sacred pilgrimage journey across the historical Pamban Sea Bridge and holy shore of Dhanushkodi.'
    },
    {
      id: 'kodaikanal-tour',
      title: 'Madurai to Kodaikanal Hill Escape',
      tamilTitle: 'கொடைக்கானல் குளிர் சுற்றுலா',
      duration: '2 Days / 1 Night',
      price: '₹4,500',
      priceNumeric: 4500,
      rating: '4.9',
      category: 'Hill Stations',
      badge: 'Hill Escape',
      image: '/images/destinations/kodaikanal.webp',
      places: ['Silver Cascade Waterfall', 'Kodaikanal Star Lake & Boating', 'Pillar Rocks & Guna Caves', "Bryant Park & Coaker's Walk", 'Pine Forest'],
      desc: 'Relax in the Princess of Hill Stations. Crisp mountain air, mist, and scenic waterfalls.'
    },
    {
      id: 'kanyakumari-tour',
      title: 'Madurai to Kanyakumari Coastal Tour',
      tamilTitle: 'கன்னியாகுமரி முக்கடல் சங்கமம்',
      duration: '2 Days / 1 Night',
      price: '₹3,817',
      priceNumeric: 3817,
      rating: '4.8',
      category: 'Heritage Places',
      badge: 'Coastal Sunrise',
      image: '/images/destinations/kanyakumari.webp',
      places: ['Vivekananda Rock Memorial', 'Thiruvalluvar 133ft Statue', 'Triveni Sangam Sunset & Sunrise', 'Bhagavathy Amman Temple', 'Padmanabhapuram Wooden Palace'],
      desc: "Experience India's southernmost tip where Arabian Sea, Indian Ocean, and Bay of Bengal converge."
    },
    {
      id: 'coimbatore-isha',
      title: 'Madurai to Coimbatore & Isha Yoga',
      tamilTitle: 'கோவை ஈஷா யோகா & மருதமலை சுற்றுலா',
      duration: '1 or 2 Days',
      price: '₹3,349',
      priceNumeric: 3349,
      rating: '4.9',
      category: 'Temple Tours',
      badge: 'Spiritual Circuit',
      image: '/images/destinations/coimbatore.webp',
      places: ['Isha Yoga Center (Adiyogi 112ft)', 'Marudhamalai Murugan Temple', 'Dhyanalinga Meditation', 'GD Naidu Museum', 'Perur Pateeswarar Temple'],
      desc: 'Divine spiritual tour to Adiyogi and ancient temples of Coimbatore.'
    },
    {
      id: 'pondicherry-tour',
      title: 'Madurai to Pondicherry French Heritage',
      tamilTitle: 'பாண்டிச்சேரி பிரெஞ்சு பாரம்பரிய சுற்றுலா',
      duration: '2 Days / 1 Night',
      price: '₹4,969',
      priceNumeric: 4969,
      rating: '4.9',
      category: 'Heritage Places',
      badge: 'Weekend Trip',
      image: '/images/destinations/pondicherry.webp',
      places: ['Promenade Beach & Rock Beach', 'Auroville Matrimandir', 'Sri Aurobindo Ashram', 'French Quarter (White Town)', 'Paradise Beach Boat Ride'],
      desc: 'Charming French villas, peaceful beaches, and spiritual retreat at Auroville.'
    }
  ]
};

export function computeFareLocal({ tripType = 'outstation_round', vehicleId = 'dzire', toCity = '', days = 1 }) {
  const vehicle = DEFAULT_CATALOG.vehicles.find((v) => v.id === vehicleId) || DEFAULT_CATALOG.vehicles[0];
  const numDays = Math.max(1, Number(days) || 1);
  const matchedRoute = DEFAULT_CATALOG.routes.find(
    (r) => r.to.toLowerCase() === (toCity || '').trim().toLowerCase()
  );
  const rawKm = matchedRoute ? matchedRoute.distanceKm : 250;

  if (tripType === 'local') {
    const isLarge = ['suv', 'innova', 'innova-crysta', 'tempo-12', 'tempo-18'].includes(vehicle.id);
    const total = isLarge ? 2600 : 1800;
    return {
      vehicle,
      billableKm: 80,
      driverBatta: 0,
      estimatedTotal: total,
      breakdown: `8 Hrs / 80 Km Local Madurai Sightseeing (${vehicle.name})`,
      extraNotes: 'Extra km and extra hour billed as per tariff. Parking & temple entry fees extra.'
    };
  }

  if (tripType === 'airport') {
    const isLarge = ['suv', 'innova', 'innova-crysta', 'tempo-12', 'tempo-18'].includes(vehicle.id);
    const total = isLarge ? 1500 : 800;
    return {
      vehicle,
      billableKm: 20,
      driverBatta: 0,
      estimatedTotal: total,
      breakdown: 'Madurai Airport (IXM) / Railway Junction Transfer up to 20 Km',
      extraNotes: 'Airport parking / toll charges actuals apply if applicable.'
    };
  }

  if (tripType === 'day_rental') {
    const dayRentTotal = vehicle.dayRent * numDays;
    const kmTotal = rawKm * vehicle.runningKmRate;
    const batta = vehicle.driverBatta * numDays;
    return {
      vehicle,
      billableKm: rawKm,
      driverBatta: batta,
      estimatedTotal: dayRentTotal + kmTotal + batta,
      breakdown: `${numDays} day(s) × ₹${vehicle.dayRent}/day + ${rawKm} km × ₹${vehicle.runningKmRate}/km + ₹${batta} driver batta`,
      extraNotes: 'Tollgate, parking, hills & state permit extra as actuals.'
    };
  }

  if (tripType === 'outstation_oneway') {
    const effectiveKm = Math.max(rawKm || 150, 150);
    const kmCharge = effectiveKm * vehicle.oneWayRate;
    const batta = vehicle.driverBatta;
    return {
      vehicle,
      billableKm: effectiveKm,
      driverBatta: batta,
      estimatedTotal: kmCharge + batta,
      breakdown: `${effectiveKm} km (min 150 km) × ₹${vehicle.oneWayRate}/km + ₹${batta} driver batta`,
      extraNotes: 'One-way toll & state permit charges actuals extra.'
    };
  }

  const tripDistance = rawKm * 2;
  const minBillableKm = vehicle.minKmPerDay * numDays;
  const billableKm = Math.max(tripDistance, minBillableKm);
  const kmCharge = billableKm * vehicle.ratePerKm;
  const batta = vehicle.driverBatta * numDays;

  return {
    vehicle,
    billableKm,
    driverBatta: batta,
    estimatedTotal: kmCharge + batta,
    breakdown: `${billableKm} billable km (min ${vehicle.minKmPerDay} km/day × ${numDays}d) × ₹${vehicle.ratePerKm}/km + ₹${batta} driver batta`,
    extraNotes: 'Tollgate, parking, hills & state permit charges borne by customer.'
  };
}

export function createLocalBookingResponse(payload) {
  const estimate = computeFareLocal({
    tripType: payload.tripType,
    vehicleId: payload.vehicleId,
    toCity: payload.dropDestination,
    days: payload.days
  });
  const bookingCode = `MBT-${Math.floor(1000 + Math.random() * 9000)}`;
  const finalDrop =
    payload.tripType === 'local'
      ? 'Local Madurai Sightseeing (8 Hr / 80 Km)'
      : payload.dropDestination;

  const tripLabels = {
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
    `🚖 *Trip Type:* ${tripLabels[payload.tripType] || payload.tripType}`,
    `📍 *Pickup:* ${payload.pickupLocation}`,
    `🎯 *Drop:* ${finalDrop}`,
    `🏠 *Address:* ${payload.doorstepAddress || 'To be shared on call'}`,
    `📅 *Pickup Date:* ${payload.pickupDate}${
      payload.tripType === 'outstation_round' && payload.returnDate
        ? ` (Return: ${payload.returnDate})`
        : ''
    }`,
    `⏰ *Pickup Time:* ${payload.pickupTime}`,
    `🚗 *Vehicle:* ${estimate.vehicle.name} (${estimate.vehicle.price})`,
    `💰 *Est. Fare:* ₹${estimate.estimatedTotal.toLocaleString('en-IN')}`,
    `👥 *Passengers:* ${payload.passengers || 2}`,
    `👤 *Name:* ${payload.passengerName}`,
    `📞 *Phone:* ${payload.phone}`,
    `📝 *Notes:* ${payload.notes || 'None'}`,
    '━━━━━━━━━━━━━━━━━━━━━━━━',
    'Please confirm cab availability & driver details.'
  ].join('\n');

  return {
    booking: {
      booking_code: bookingCode,
      trip_type: payload.tripType,
      pickup_location: payload.pickupLocation,
      drop_destination: finalDrop,
      pickup_date: payload.pickupDate,
      pickup_time: payload.pickupTime,
      vehicle_name: estimate.vehicle.name,
      passenger_name: payload.passengerName,
      phone: payload.phone,
      estimated_fare: estimate.estimatedTotal
    },
    estimate,
    whatsappUrl: `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(waMessage)}`
  };
}

export function createLocalEnquiryResponse(payload) {
  const waText = [
    '*Customer Enquiry - Tours and Travels in Madurai*',
    `👤 *Name:* ${payload.name}`,
    `📞 *Phone:* ${payload.phone}`,
    `🚖 *Travel Details:* ${payload.travelDetails || 'General Enquiry'}`,
    `💬 *Message:* ${payload.message || 'No additional note'}`
  ].join('\n');

  return {
    enquiry: {
      id: Math.floor(100 + Math.random() * 900),
      ...payload
    },
    whatsappUrl: `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(waText)}`
  };
}
