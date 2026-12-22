// Minutes are indicative taxi times from the Google listing. `minutes` is left out where unknown:
// never invent a distance. TODO(client): add minutes for hospitals, Cyber City and the metro.
export type NearbyTab = 'hospitals' | 'business' | 'sightseeing' | 'family';
export type NearbyPlace = { name: string; note: string; minutes?: number };

export const nearbyTabs: { id: NearbyTab; label: string }[] = [
  { id: 'hospitals', label: 'Hospitals' },
  { id: 'business', label: 'Business' },
  { id: 'sightseeing', label: 'Sightseeing' },
  { id: 'family', label: 'Family fun' },
];

export const nearby: Record<NearbyTab, NearbyPlace[]> = {
  hospitals: [
    { name: 'Medanta, The Medicity', note: 'Leading multi-specialty hospital.' },
    { name: 'Artemis Hospital', note: 'Modern specialised healthcare.' },
    { name: 'Fortis Memorial Research Institute', note: 'Major hospital on the Gurugram side.' },
  ],
  business: [
    { name: 'DLF Cyber City', note: 'Business hub with offices, restaurants and shopping.' },
    { name: 'HUDA City Centre Metro Station', note: 'Connects Gurugram to Delhi and the NCR.' },
    { name: 'Golf Course Road', note: 'Corporate and shopping corridor.' },
  ],
  sightseeing: [
    { name: 'Museo Camera Centre for the Photographic Arts', note: 'Museum of photography.', minutes: 13 },
    { name: 'Shri Mata Sheetla Devi Mandir', note: 'Well-known temple.', minutes: 18 },
    { name: 'Aravali Biodiversity Park', note: 'Green space on the Aravalli ridge.', minutes: 20 },
    { name: 'Qutub Minar', note: '73 m tower, UNESCO World Heritage Site.', minutes: 43 },
    { name: 'Sultanpur National Park', note: 'Bird sanctuary.', minutes: 45 },
    { name: 'Dilli Haat INA', note: 'Crafts and regional food market.', minutes: 46 },
    { name: 'Garden of Five Senses', note: 'Landscaped garden park.', minutes: 48 },
  ],
  family: [
    { name: 'Appu Ghar', note: 'Water park.', minutes: 10 },
    { name: 'Leisure Valley Park', note: 'Urban park with walking paths and lawns.', minutes: 11 },
    { name: 'SkyJumper Trampoline Park', note: 'At ILD Trade Centre.', minutes: 12 },
    { name: 'Fun N Food WaterPark', note: 'Water park.', minutes: 26 },
  ],
};
