import React, { useState } from 'react';
import { ChevronDown, Users, MapPin, DollarSign, BarChart3, ArrowRight } from 'lucide-react';

export default function FamilyTripVoting() {
  const [stage, setStage] = useState('tripTypeVote'); // 'tripTypeVote' or 'detailedVote'
  const [tripTypeVotes, setTripTypeVotes] = useState({});
  const [tripType, setTripType] = useState(null);
  const [votes, setVotes] = useState({});
  const [expandedTrip, setExpandedTrip] = useState(null);

  const voters = ['Dad', 'Mom', 'Sam', 'Sid', 'Praveen', 'Niyo', 'Devya', 'Abhay'];

  // ============== TRIP TYPE VOTING (First Stage) ==============
  const handleTripTypeVote = (type, voter) => {
    const newVotes = { ...tripTypeVotes };
    if (!newVotes[voter]) newVotes[voter] = null;
    newVotes[voter] = newVotes[voter] === type ? null : type;
    setTripTypeVotes(newVotes);
  };

  const tripTypeCounts = {
    '32': Object.values(tripTypeVotes).filter(v => v === '32').length,
    '8': Object.values(tripTypeVotes).filter(v => v === '8').length,
  };

  // ============== 32 PERSON TRIP DATA ==============
  const trips32 = [
    {
      id: 'vizag',
      name: '🏠 Vizag Party (Local)',
      destination: 'Vizag',
      pax: 32,
      nightsCount: '1 night',
      simple: '₹3.125 L total (~₹9,766 per person)',
      breakdown: {
        venue: '₹1.00 L',
        food: '₹1.00 L',
        accommodation: '₹0.50 L (1 night)',
        bus_transport: '₹0.375 L (30-seater for local trips)',
        sightseeing: '₹0.25 L (party activities)',
      },
      pros: ['No flights', 'Easy logistics', 'Home base', 'Quick decision'],
      cons: ['No new experience', 'Local only'],
    },
    {
      id: 'cruise-kochi',
      name: '⛴️ Kochi → Colombo Cruise',
      destination: 'Sri Lanka (Cruise)',
      pax: 32,
      nightsCount: '5 nights (4N cruise + 1N SL)',
      simple: '₹29.5 L – 36.5 L total (~₹92k–1.14L per person)',
      breakdown: {
        flights_hyd: '₹22k per person (Hyderabad→Kochi, 24 adults)',
        vizag_hyd_note: '(Add ~₹10k per person for Vizag→Hyderabad if starting from Vizag)',
        cruise: '₹95k–1.10L per person (interior/balcony)',
        srilanka_hotel: '₹1.5 L shared (1 night post-cruise)',
        meals_onboard: 'Included in cruise',
        sightseeing: '₹5k–10k per person (Colombo tours)',
        visa: 'Included in cruise',
        bus_transport: '₹0.96 L (30-seater for airport transfers, local)',
      },
      pros: ['Medical doctor onboard', 'All meals included', 'Indian food available', 'Kid clubs', 'Senior-friendly', 'Birthday at sea'],
      cons: ['Excursions extra (₹5k–15k per person)', 'Shows/entertainment extra', 'WiFi extra (~₹500–1000/day)'],
    },
    {
      id: 'malaysia',
      name: '🏖️ Malaysia (KL + Langkawi)',
      destination: 'Malaysia',
      pax: 32,
      nightsCount: '7 nights',
      simple: '₹27 L – 32 L total (~₹84k–1.00L per person)',
      breakdown: {
        flights_hyd: '₹42k per person (Hyderabad→KL)',
        vizag_hyd_note: '(Add ~₹10k per person for Vizag→Hyderabad if starting from Vizag)',
        hotel: '₹48k per person (resorts, shared)',
        food: '₹12k per person (Indian/local restaurants)',
        sightseeing: '₹10k per person (Langkawi, KL towers)',
        visa: 'FREE for Indian passport holders',
        bus_transport: '₹1.2 L (30-seater airport → resort, local trips)',
        misc: '₹5k per person',
      },
      pros: ['Visa-free', 'Tons of Indian/Tamil food', 'Beaches + city', 'Affordable', 'Senior-friendly'],
      cons: ['West coast monsoon season (Dec rainfall possible)'],
    },
    {
      id: 'vietnam',
      name: '🌴 Vietnam (Phu Quoc + HCMC)',
      destination: 'Vietnam',
      pax: 32,
      nightsCount: '7 nights',
      simple: '₹25 L – 30 L total (~₹78k–94k per person)',
      breakdown: {
        flights_hyd: '₹38k per person (Hyderabad→HCMC)',
        vizag_hyd_note: '(Add ~₹10k per person for Vizag→Hyderabad if starting from Vizag)',
        hotel: '₹42k per person (island + city)',
        food: '₹10k per person (Vietnamese + Indian options in HCMC)',
        sightseeing: '₹12k per person (Phu Quoc island, HCMC tours)',
        visa: '₹3.5k per person (e-visa)',
        bus_transport: '₹1.2 L (30-seater airport → resort, local)',
        misc: '₹3k per person',
      },
      pros: ['Cheapest option', 'Dry season perfect weather', 'Island + culture', 'Very family-friendly'],
      cons: ['Limited South Indian restaurants outside HCMC'],
    },
    {
      id: 'bali',
      name: '🌺 Bali, Indonesia',
      destination: 'Bali',
      pax: 32,
      nightsCount: '7 nights',
      simple: '₹30 L – 36 L total (~₹94k–1.125L per person)',
      breakdown: {
        flights_hyd: '₹46k per person (Hyderabad→Bali)',
        vizag_hyd_note: '(Add ~₹10k per person for Vizag→Hyderabad if starting from Vizag)',
        hotel: '₹50k per person (villas, resorts)',
        food: '₹12k per person (resorts + local)',
        sightseeing: '₹14k per person (temples, water sports)',
        visa: '₹2.5k per person (VOA)',
        bus_transport: '₹1.2 L (30-seater airport → resort, local)',
        misc: '₹5k per person',
      },
      pros: ['Stunning beaches', 'Villa rentals great for groups', 'Family-friendly', 'December warm (wet but OK)'],
      cons: ['Monsoon rain (afternoon showers)', 'Limited South Indian food'],
    },
    {
      id: 'dubai',
      name: '☀️ Dubai, UAE',
      destination: 'Dubai',
      pax: 32,
      nightsCount: '7 nights',
      simple: '₹38 L – 44 L total (~₹1.19L–1.38L per person)',
      breakdown: {
        flights_hyd: '₹44k per person (Hyderabad→Dubai)',
        vizag_hyd_note: '(Add ~₹10k per person for Vizag→Hyderabad if starting from Vizag)',
        hotel: '₹75k per person (4-star)',
        food: '₹15k per person (Indian food everywhere)',
        sightseeing: '₹15k per person (Burj Khalifa, desert safari)',
        visa: '₹7k per person (UAE visa)',
        bus_transport: '₹1.2 L (30-seater airport → hotel, local)',
        misc: '₹8k per person',
      },
      pros: ['Indian food on every corner', 'Perfect winter weather (20–26°C)', 'Accessible for all ages', 'No outdoor heat stress'],
      cons: ['Most expensive', 'Regional tensions (as of May 2026)'],
    },
    {
      id: 'thailand',
      name: '🏛️ Thailand (Bangkok + Phuket)',
      destination: 'Thailand',
      pax: 32,
      nightsCount: '7 nights',
      simple: '₹30 L – 37 L total (~₹94k–1.16L per person)',
      breakdown: {
        flights_hyd: '₹42k per person (Hyderabad→Bangkok)',
        vizag_hyd_note: '(Add ~₹10k per person for Vizag→Hyderabad if starting from Vizag)',
        hotel: '₹55k per person (Bangkok + Phuket)',
        food: '₹12k per person (Thai + some Indian)',
        sightseeing: '₹12k per person (temples, islands)',
        visa: '₹2.5k per person (VOA)',
        bus_transport: '₹1.2 L (30-seater airport → hotel, local)',
        misc: '₹6k per person',
      },
      pros: ['Great temples & culture', 'Island beaches', 'Affordable food', 'Family-friendly'],
      cons: ['Older brother already did this for 71st birthday'],
    },
  ];

  // ============== 8 PERSON TRIP DATA ==============
  const trips8 = [
    {
      id: 'spain',
      name: '🇪🇸 Spain (Tenerife, Canary Islands)',
      destination: 'Spain',
      pax: 8,
      nightsCount: '7 nights',
      simple: '₹9.0 L – 10.8 L total (~₹1.125L–1.35L per person)',
      breakdown: {
        flights_hyd_usa_uk: 'Sam, Praveen, Brother travel separately via usual routes (not added to pool)',
        flights_hyd_india: '₹50k per person (Mom & Dad, Hyderabad→Tenerife)',
        vizag_hyd_note: '(Add ~₹10k per person for Vizag→Hyderabad if starting from Vizag)',
        hotel: '₹4.0 L – 5.2 L (beachfront villa, 7 nights)',
        food: '₹1.8 L – 2.2 L (South Indian restaurants + home cooking)',
        sightseeing: '₹1.2 L (Teide cable car, beaches, towns)',
        visa: 'Schengen (₹10k–15k per person if needed)',
        misc: '₹50k',
      },
      pros: ['Warmest winter option (20–24°C)', 'Kids can swim', 'Grandparents walk easily', 'No heavy coats', 'Senior-friendly flat terrain'],
      cons: ['Europe visa needed (Schengen)'],
    },
    {
      id: 'italy',
      name: '🇮🇹 Italy (Rome & Sicily)',
      destination: 'Italy',
      pax: 8,
      nightsCount: '7 nights',
      simple: '₹8.5 L – 10 L total (~₹1.06L–1.25L per person)',
      breakdown: {
        flights_hyd_usa_uk: 'Sam, Praveen, Brother travel separately via usual routes (not added to pool)',
        flights_hyd_india: '₹48k per person (Mom & Dad, Hyderabad→Rome)',
        vizag_hyd_note: '(Add ~₹10k per person for Vizag→Hyderabad if starting from Vizag)',
        hotel: '₹3.5 L – 4.5 L (Rome + Sicily villas)',
        food: '₹1.8 L – 2.2 L (South Indian in Rome + home cooking)',
        sightseeing: '₹1.1 L (Colosseum, Valley of Temples)',
        visa: 'Schengen (₹10k–15k per person)',
        misc: '₹50k',
      },
      pros: ['Ancient history without summer crowds', 'South Indian restaurants in Rome (Dosa King, Indian Affairs)', 'Crisp 12–17°C (perfect walking weather)', 'Senior-friendly pacing', 'Villa kitchens great for home meals'],
      cons: ['Winter is cooler', 'Schengen visa required'],
    },
    {
      id: 'greece',
      name: '🇬🇷 Greece (Athens & Crete)',
      destination: 'Greece',
      pax: 8,
      nightsCount: '7 nights',
      simple: '₹6.0 L – 7.0 L total (~₹75k–88k per person)',
      breakdown: {
        flights_hyd_usa_uk: 'Sam, Praveen, Brother travel separately via usual routes (not added to pool)',
        flights_hyd_india: '₹40k per person (Mom & Dad, Hyderabad→Athens)',
        vizag_hyd_note: '(Add ~₹10k per person for Vizag→Hyderabad if starting from Vizag)',
        hotel: '₹2.3 L – 3.6 L (luxury villa cheap in off-season)',
        food: '₹1.4 L – 1.8 L (Dosa King in Athens + home meals)',
        sightseeing: '₹80k (Acropolis, Knossos, coastal walks)',
        visa: 'Schengen (₹10k–15k per person)',
        misc: '₹40k',
      },
      pros: ['BEST VALUE for Europe', 'Luxury villas super cheap in December', 'South Indian food in Athens', 'Flat walkable towns (Plaka, Chania)', 'Perfect for seniors'],
      cons: ['Coolest option (12–16°C)', 'Needs Schengen visa'],
    },
    {
      id: 'japan',
      name: '🇯🇵 Japan (Tokyo & Kyoto)',
      destination: 'Japan',
      pax: 8,
      nightsCount: '7 nights',
      simple: '₹11 L – 13 L total (~₹1.375L–1.625L per person)',
      breakdown: {
        flights_hyd_usa_uk: 'Sam, Praveen, Brother travel separately via usual routes (not added to pool)',
        flights_hyd_india: '₹55k per person (Mom & Dad, Hyderabad→Tokyo)',
        vizag_hyd_note: '(Add ~₹10k per person for Vizag→Hyderabad if starting from Vizag)',
        hotel: '₹4.5 L – 5.5 L (ryokan + hotels)',
        food: '₹2.0 L – 2.5 L (vegetarian options good, but limited South Indian)',
        sightseeing: '₹1.2 L (temples, gardens, cultural)',
        visa: 'FREE for 90 days (Indian passport)',
        misc: '₹60k (JR pass, local transport)',
      },
      pros: ['Visa-free for Indians', 'December is dry & beautiful', 'Temples & gardens', 'Very family-friendly infrastructure', 'Safe, clean'],
      cons: ['Most expensive ground costs', 'Language barrier', 'Almost zero South Indian food'],
    },
    {
      id: 'korea',
      name: '🇰🇷 South Korea (Seoul + Jeju)',
      destination: 'South Korea',
      pax: 8,
      nightsCount: '7 nights',
      simple: '₹9.5 L – 11.5 L total (~₹1.19L–1.44L per person)',
      breakdown: {
        flights_hyd_usa_uk: 'Sam, Praveen, Brother travel separately via usual routes (not added to pool)',
        flights_hyd_india: '₹50k per person (Mom & Dad, Hyderabad→Seoul)',
        vizag_hyd_note: '(Add ~₹10k per person for Vizag→Hyderabad if starting from Vizag)',
        hotel: '₹4.0 L – 5.0 L (Seoul + Jeju)',
        food: '₹1.8 L – 2.2 L (Korean vegetarian options, limited South Indian)',
        sightseeing: '₹1.0 L (palaces, gardens, island)',
        visa: '₹3.5k per person (e-visa)',
        misc: '₹55k',
      },
      pros: ['Affordable ground costs', 'December snow in Jeju possible (magical)', 'Family-friendly', 'Good transport', 'Winter activities'],
      cons: ['Very cold (-5 to 5°C)', 'No South Indian food', 'Language barrier'],
    },
    {
      id: 'vietnam-family',
      name: '🇻🇳 Vietnam (Phu Quoc + Ho Chi Minh)',
      destination: 'Vietnam',
      pax: 8,
      nightsCount: '7 nights',
      simple: '₹5.5 L – 6.8 L total (~₹69k–85k per person)',
      breakdown: {
        flights_hyd_usa_uk: 'Sam, Praveen, Brother travel separately via usual routes (not added to pool)',
        flights_hyd_india: '₹42k per person (Mom & Dad, Hyderabad→Ho Chi Minh)',
        vizag_hyd_note: '(Add ~₹10k per person for Vizag→Hyderabad if starting from Vizag)',
        hotel: '₹2.5 L – 3.0 L (island villa + city)',
        food: '₹1.2 L – 1.5 L (Vietnamese + Indian options in HCMC)',
        sightseeing: '₹90k (Phu Quoc island, HCMC tours, Mekong delta)',
        visa: '₹3.5k per person (e-visa)',
        misc: '₹40k',
      },
      pros: ['CHEAPEST option for family', 'Perfect dry season weather', 'Island + city combo', 'Good Indian restaurants in HCMC', 'Very family-friendly', 'Seniors can handle easily'],
      cons: ['Less "exotic" than Europe/Japan', 'Limited South Indian specific (more general Indian)'],
    },
    {
      id: 'srilanka-family',
      name: '🇱🇰 Sri Lanka (Beach + Culture)',
      destination: 'Sri Lanka',
      pax: 8,
      nightsCount: '7 nights',
      simple: '₹5.2 L – 6.5 L total (~₹65k–81k per person)',
      breakdown: {
        flights_hyd_usa_uk: 'Sam, Praveen, Brother travel separately via usual routes (not added to pool)',
        flights_hyd_india: '₹28k per person (Mom & Dad, Hyderabad→Colombo, closest)',
        vizag_hyd_note: '(Add ~₹10k per person for Vizag→Hyderabad if starting from Vizag)',
        hotel: '₹2.0 L – 2.5 L (villa in Bentota/Galle)',
        food: '₹1.5 L – 1.8 L (familiar food, South Indian restaurants)',
        sightseeing: '₹80k (Galle Fort, Bentota beaches)',
        visa: '₹3.5k per person (ETA)',
        misc: '₹40k',
      },
      pros: ['CHEAPEST for family', 'Closest to Vizag', 'Dry season Dec (perfect)', 'Familiar food', 'Beach + culture', 'Senior-friendly'],
      cons: ['Less "exotic"', 'Simpler destination'],
    },
  ];

  const trips = tripType === '32' ? trips32 : trips8;

  const handleVote = (tripId, voter) => {
    const newVotes = { ...votes };
    if (!newVotes[voter]) newVotes[voter] = {};
    
    const currentTrip = newVotes[voter][tripType];
    if (currentTrip === tripId) {
      delete newVotes[voter][tripType];
    } else {
      newVotes[voter][tripType] = tripId;
    }
    setVotes(newVotes);
  };

  const voteCount = {};
  Object.values(votes).forEach(voterChoices => {
    const choice = voterChoices[tripType];
    if (choice) voteCount[choice] = (voteCount[choice] || 0) + 1;
  });

  const topVote = Object.entries(voteCount).sort(([, a], [, b]) => b - a)[0];

  return (
    <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh', padding: '40px 20px', fontFamily: "'Poppins', sans-serif" }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* HEADER */}
        <div style={{ textAlign: 'center', color: 'white', marginBottom: '30px' }}>
          <h1 style={{ fontSize: '2.5em', fontWeight: 'bold', margin: '0 0 10px' }}>🌍 Family Trip Voting 2026</h1>
          <p style={{ fontSize: '1.1em', opacity: 0.9 }}>Dad's 70th Birthday Celebration</p>
        </div>

        {/* STAGE 1: TRIP TYPE VOTING */}
        {stage === 'tripTypeVote' && (
          <div>
            <div style={{ textAlign: 'center', color: 'white', marginBottom: '30px' }}>
              <h2 style={{ fontSize: '1.4em', margin: '0 0 10px' }}>Step 1: Choose Trip Type</h2>
              <p style={{ opacity: 0.9, margin: '0' }}>Vote for ONE: 32-Person Group OR 8-Person Family</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '40px' }}>
              {/* 32 PERSON OPTION */}
              <div
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '30px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                }}
              >
                <Users size={48} style={{ color: '#667eea', marginBottom: '15px' }} />
                <h2 style={{ margin: '10px 0', color: '#333', fontSize: '1.5em' }}>32-Person Group Trip</h2>
                <p style={{ color: '#666', margin: '10px 0' }}>Extended family adventure</p>
                <p style={{ color: '#999', fontSize: '0.9em', margin: '0 0 20px' }}>Dad's relatives + your family</p>

                <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '6px', marginBottom: '20px' }}>
                  <p style={{ margin: '0 0 10px', fontWeight: 'bold', color: '#667eea' }}>Who's voting for this?</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                    {voters.map((voter) => (
                      <button
                        key={voter}
                        onClick={() => handleTripTypeVote('32', voter)}
                        style={{
                          background: tripTypeVotes[voter] === '32' ? '#667eea' : '#e0e0e0',
                          color: tripTypeVotes[voter] === '32' ? 'white' : '#333',
                          border: 'none',
                          padding: '10px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.85em',
                          fontWeight: 'bold',
                          transition: 'all 0.2s',
                        }}
                      >
                        {tripTypeVotes[voter] === '32' && '✓ '}{voter}
                      </button>
                    ))}
                  </div>
                </div>

                {tripTypeCounts['32'] > 0 && (
                  <div style={{ color: '#667eea', fontWeight: 'bold', fontSize: '1.1em' }}>
                    {tripTypeCounts['32']} vote{tripTypeCounts['32'] !== 1 ? 's' : ''}
                  </div>
                )}
              </div>

              {/* 8 PERSON OPTION */}
              <div
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '30px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                }}
              >
                <Users size={48} style={{ color: '#764ba2', marginBottom: '15px' }} />
                <h2 style={{ margin: '10px 0', color: '#333', fontSize: '1.5em' }}>8-Person Family Trip</h2>
                <p style={{ color: '#666', margin: '10px 0' }}>Intimate family getaway</p>
                <p style={{ color: '#999', fontSize: '0.9em', margin: '0 0 20px' }}>Core family only</p>

                <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '6px', marginBottom: '20px' }}>
                  <p style={{ margin: '0 0 10px', fontWeight: 'bold', color: '#764ba2' }}>Who's voting for this?</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                    {voters.map((voter) => (
                      <button
                        key={voter}
                        onClick={() => handleTripTypeVote('8', voter)}
                        style={{
                          background: tripTypeVotes[voter] === '8' ? '#764ba2' : '#e0e0e0',
                          color: tripTypeVotes[voter] === '8' ? 'white' : '#333',
                          border: 'none',
                          padding: '10px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.85em',
                          fontWeight: 'bold',
                          transition: 'all 0.2s',
                        }}
                      >
                        {tripTypeVotes[voter] === '8' && '✓ '}{voter}
                      </button>
                    ))}
                  </div>
                </div>

                {tripTypeCounts['8'] > 0 && (
                  <div style={{ color: '#764ba2', fontWeight: 'bold', fontSize: '1.1em' }}>
                    {tripTypeCounts['8']} vote{tripTypeCounts['8'] !== 1 ? 's' : ''}
                  </div>
                )}
              </div>
            </div>

            {/* RESULTS & NEXT BUTTON */}
            {Object.keys(tripTypeVotes).length > 0 && (
              <div style={{ background: 'white', borderRadius: '12px', padding: '30px', textAlign: 'center' }}>
                <h3 style={{ margin: '0 0 20px', color: '#333' }}>Trip Type Vote Results</h3>
                <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', marginBottom: '30px' }}>
                  <div>
                    <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#667eea' }}>{tripTypeCounts['32']}</div>
                    <div style={{ color: '#666', fontSize: '0.9em' }}>for 32-Person</div>
                  </div>
                  <div style={{ fontSize: '1.5em', color: '#ccc' }}>vs</div>
                  <div>
                    <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#764ba2' }}>{tripTypeCounts['8']}</div>
                    <div style={{ color: '#666', fontSize: '0.9em' }}>for 8-Person</div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setTripType(tripTypeCounts['32'] > tripTypeCounts['8'] ? '32' : '8');
                    setStage('detailedVote');
                  }}
                  style={{
                    background: tripTypeCounts['32'] > tripTypeCounts['8'] ? '#667eea' : '#764ba2',
                    color: 'white',
                    border: 'none',
                    padding: '15px 30px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1em',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    margin: '0 auto',
                  }}
                >
                  Continue to Destination Voting
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* STAGE 2: DETAILED VOTING */}
        {stage === 'detailedVote' && (
          <>
            <button
              onClick={() => setStage('tripTypeVote')}
              style={{
                background: 'rgba(255,255,255,0.2)',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '8px',
                cursor: 'pointer',
                marginBottom: '30px',
                fontSize: '0.9em',
              }}
            >
              ← Change Trip Type
            </button>

            {/* TRIPS GRID */}
            <div style={{ marginBottom: '40px' }}>
              <h2 style={{ color: 'white', marginBottom: '20px', fontSize: '1.8em' }}>
                {tripType === '32' ? '32-Person Trip Destinations' : '8-Person Family Trip Destinations'}
              </h2>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px' }}>
                {trips.map((trip) => (
                  <div
                    key={trip.id}
                    style={{
                      background: 'white',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                      transition: 'boxShadow 0.3s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                    }}
                  >
                    {/* TRIP HEADER */}
                    <div style={{ background: '#f8f9fa', padding: '20px', borderBottom: '1px solid #e0e0e0' }}>
                      <h3 style={{ margin: '0 0 10px', fontSize: '1.3em', color: '#333' }}>{trip.name}</h3>
                      <div style={{ display: 'flex', gap: '15px', fontSize: '0.9em', color: '#666' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <MapPin size={16} />
                          {trip.destination}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <Users size={16} />
                          {trip.nightsCount}
                        </div>
                      </div>
                    </div>

                    {/* SIMPLE COST */}
                    <div style={{ padding: '20px', background: '#fff9e6' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                        <DollarSign size={18} style={{ color: '#d97706' }} />
                        <span style={{ fontWeight: 'bold', color: '#d97706' }}>Total Cost (Approx)</span>
                      </div>
                      <p style={{ margin: '0', fontSize: '1.1em', fontWeight: 'bold', color: '#1f2937' }}>{trip.simple}</p>
                    </div>

                    {/* EXPANDABLE BREAKDOWN */}
                    <div style={{ padding: '20px' }}>
                      <button
                        onClick={() => setExpandedTrip(expandedTrip === trip.id ? null : trip.id)}
                        style={{
                          background: 'none',
                          border: '1px solid #e0e0e0',
                          padding: '10px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          width: '100%',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          color: '#667eea',
                          fontWeight: 'bold',
                          marginBottom: '15px',
                        }}
                      >
                        <span>Cost Breakdown</span>
                        <ChevronDown size={18} style={{ transform: expandedTrip === trip.id ? 'rotate(180deg)' : '', transition: 'transform 0.3s' }} />
                      </button>

                      {expandedTrip === trip.id && (
                        <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '6px', marginBottom: '15px', fontSize: '0.9em' }}>
                          {Object.entries(trip.breakdown).map(([key, value]) => (
                            <div key={key}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e0e0e0', color: '#555' }}>
                                <span style={{ textTransform: 'capitalize' }}>{key.replace(/_/g, ' ')}</span>
                                <span style={{ fontWeight: 'bold', color: '#333' }}>{value}</span>
                              </div>
                              {key === 'vizag_hyd_note' && (
                                <div style={{ fontSize: '0.8em', color: '#999', padding: '5px 0', fontStyle: 'italic' }}>
                                  {value}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* PROS & CONS */}
                      <div style={{ marginBottom: '15px' }}>
                        <p style={{ margin: '10px 0 5px', fontSize: '0.85em', fontWeight: 'bold', color: '#059669' }}>✓ Pros</p>
                        <ul style={{ margin: '0', paddingLeft: '20px', fontSize: '0.85em', color: '#059669' }}>
                          {trip.pros.map((pro, i) => (
                            <li key={i}>{pro}</li>
                          ))}
                        </ul>
                      </div>

                      <div style={{ marginBottom: '20px' }}>
                        <p style={{ margin: '10px 0 5px', fontSize: '0.85em', fontWeight: 'bold', color: '#dc2626' }}>✗ Cons</p>
                        <ul style={{ margin: '0', paddingLeft: '20px', fontSize: '0.85em', color: '#dc2626' }}>
                          {trip.cons.map((con, i) => (
                            <li key={i}>{con}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* VOTING SECTION */}
                    <div style={{ padding: '20px', borderTop: '2px solid #e0e0e0', background: '#f8f9fa' }}>
                      <p style={{ margin: '0 0 10px', fontSize: '0.9em', fontWeight: 'bold', color: '#667eea' }}>Who votes for this?</p>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                        {voters.map((voter) => (
                          <button
                            key={voter}
                            onClick={() => handleVote(trip.id, voter)}
                            style={{
                              background: votes[voter]?.[tripType] === trip.id ? '#667eea' : '#e0e0e0',
                              color: votes[voter]?.[tripType] === trip.id ? 'white' : '#333',
                              border: 'none',
                              padding: '8px 12px',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              fontSize: '0.8em',
                              fontWeight: 'bold',
                              transition: 'all 0.2s',
                            }}
                            onMouseEnter={(e) => {
                              if (votes[voter]?.[tripType] !== trip.id) {
                                e.target.style.background = '#d0d0d0';
                              }
                            }}
                            onMouseLeave={(e) => {
                              if (votes[voter]?.[tripType] !== trip.id) {
                                e.target.style.background = '#e0e0e0';
                              }
                            }}
                          >
                            {votes[voter]?.[tripType] === trip.id && '✓ '}{voter}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RESULTS */}
            {Object.keys(voteCount).length > 0 && (
              <div style={{ background: 'white', borderRadius: '12px', padding: '30px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <BarChart3 size={24} style={{ color: '#667eea' }} />
                  <h2 style={{ margin: '0', fontSize: '1.5em', color: '#333' }}>Destination Vote Results</h2>
                </div>

                {trips.map((trip) => {
                  const count = voteCount[trip.id] || 0;
                  const pct = (count / voters.length) * 100;
                  return (
                    <div key={trip.id} style={{ marginBottom: '20px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontWeight: 'bold', color: '#333' }}>{trip.name}</span>
                        <span style={{ color: '#667eea', fontWeight: 'bold' }}>
                          {count} vote{count !== 1 ? 's' : ''} ({Math.round(pct)}%)
                        </span>
                      </div>
                      <div style={{ background: '#e0e0e0', borderRadius: '6px', height: '12px', overflow: 'hidden' }}>
                        <div
                          style={{
                            background: count === topVote?.[0] ? '#667eea' : '#764ba2',
                            height: '100%',
                            width: `${pct}%`,
                            transition: 'width 0.3s',
                          }}
                        />
                      </div>
                      <div style={{ fontSize: '0.8em', color: '#888', marginTop: '5px' }}>
                        {Object.entries(votes)
                          .filter(([, voterChoices]) => voterChoices[tripType] === trip.id)
                          .map(([voter]) => voter)
                          .join(', ')}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}