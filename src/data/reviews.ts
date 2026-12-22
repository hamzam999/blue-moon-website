// Real guest reviews, Google. Quotes are verbatim and trimmed. Do not add or edit meaning.
export type Review = { name: string; stars: number; trip: string; quote: string };

export const reviews: Review[] = [
  { name: 'Suraj B.', stars: 5, trip: 'Family stay', quote: 'The food was tasty, fresh, and served hot. What impressed me the most was the hygiene and cleanliness - tables, washroom, and dining area were all spotless. The staff was very friendly and cooperative. Definitely worth the price.' },
  { name: 'Sakib Y.', stars: 5, trip: 'Business, solo', quote: 'The rooms were clean and comfortable, which made my stay even more enjoyable. I am truly impressed with the hospitality and would highly recommend this hotel to everyone.' },
  { name: 'Ravindra S.', stars: 5, trip: 'Business', quote: 'Great location, friendly and well-behaved staff, and a very comfortable atmosphere. The staff is respectful, supportive, and ensures guests are never disturbed.' },
  { name: 'Nipun W.', stars: 5, trip: 'Business, solo', quote: 'This is a perfect corporate stay. Staff is courteous. The property gives you a peaceful environment and everything you need for your stay.' },
  { name: 'Naveen S.', stars: 5, trip: 'Business, solo', quote: 'The room was spotless, spacious, and beautifully designed, with all the amenities needed for a comfortable and relaxing stay. The bed was extremely cozy.' },
  { name: 'Gaurav Y.', stars: 5, trip: 'Business, friends', quote: 'I had a wonderful experience staying at this hotel for one month. The overall environment is very comfortable, clean, and well-maintained.' },
  { name: 'Bikram E.', stars: 5, trip: 'Family stay', quote: 'Excellent experience! The stay was very comfortable, with neat and well-maintained rooms.' },
  { name: 'Nitish S.', stars: 4, trip: 'Couple', quote: 'The rooms are good for the price, and the property is well-maintained from the inside.' },
];
