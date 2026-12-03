export const logbook = { title: "Logbook" };

// Stops in route order. `number` matches
// public/photos/adventure/adventure<number>.jpg. `at` is approximate.
export const stops: {
  place: string;
  at: { lat: number; lon: number };
  photos: { number: number; caption: string }[];
}[] = [
  {
    place: "Zurich",
    at: { lat: 47.37, lon: 8.54 },
    photos: [
      { number: 11, caption: "Zurich" },
      { number: 12, caption: "Zurich" },
      { number: 8, caption: "Swimming in Zurich" },
    ],
  },
  {
    place: "Stoos",
    at: { lat: 46.98, lon: 8.66 },
    photos: [
      { number: 17, caption: "Stoos" },
      { number: 6, caption: "Stoos Ridge Hike" },
    ],
  },
  {
    place: "Aletsch",
    at: { lat: 46.5, lon: 8.03 },
    photos: [
      { number: 2, caption: "Skiing in Aletsch" },
      { number: 10, caption: "Aletsch" },
    ],
  },
  {
    place: "Zermatt",
    at: { lat: 46.02, lon: 7.75 },
    photos: [{ number: 14, caption: "Zermatt" }],
  },
  {
    place: "Interlaken",
    at: { lat: 46.69, lon: 7.86 },
    photos: [
      { number: 9, caption: "Interlaken" },
      { number: 16, caption: "Interlaken" },
    ],
  },
  {
    place: "Ticino",
    at: { lat: 46.33, lon: 8.8 },
    photos: [
      { number: 1, caption: "Ticino" },
      { number: 13, caption: "Ticino" },
    ],
  },
  {
    place: "Milan",
    at: { lat: 45.46, lon: 9.19 },
    photos: [{ number: 4, caption: "Milan" }],
  },
  {
    place: "Monte Carlo",
    at: { lat: 43.74, lon: 7.43 },
    photos: [{ number: 5, caption: "Monte Carlo" }],
  },
  {
    place: "Munich",
    at: { lat: 48.14, lon: 11.58 },
    photos: [{ number: 7, caption: "Oktoberfest" }],
  },
  {
    place: "Chicago",
    at: { lat: 41.91, lon: -87.68 },
    photos: [{ number: 15, caption: "Wicker Park" }],
  },
  {
    place: "El Yunque",
    at: { lat: 18.3, lon: -65.79 },
    photos: [{ number: 3, caption: "El Yunque" }],
  },
];
