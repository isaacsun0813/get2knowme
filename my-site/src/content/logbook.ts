export const logbook = {
  title: "I'm an adrenaline junkie",
  photosTitle: "I want to see all the natural beauty the world has to offer",
  sports: [
    { drawing: "paragliding", name: "paragliding" },
    { drawing: "skiing", name: "skiing" },
    { drawing: "bouldering", name: "bouldering" },
    { drawing: "surfing", name: "surfing" },
  ],
  loves: {
    title: "and when I'm on solid ground",
    drawn: [
      { drawing: "tuba", name: "tuba" },
      { drawing: "hoops", name: "hoops" },
      { drawing: "lifting", name: "powerlifting" },
      { drawing: "cheetos", name: "hot cheetos" },
      { drawing: "kettle", name: "Miss Vickie's" },
    ],
  },
} as const;

// The photo pile, top photo first. `number` matches
// public/photos/adventure/adventure<number>.jpg.
export const photos: { number: number; caption: string }[] = [
  { number: 2, caption: "Skiing in Aletsch" },
  { number: 8, caption: "Swimming in Zurich" },
  { number: 16, caption: "Interlaken" },
  { number: 6, caption: "Stoos Ridge Hike" },
  { number: 9, caption: "Interlaken" },
  { number: 17, caption: "Stoos" },
  { number: 14, caption: "Zermatt" },
  { number: 10, caption: "Aletsch" },
  { number: 3, caption: "El Yunque" },
  { number: 13, caption: "Ticino" },
  { number: 1, caption: "Ticino" },
  { number: 5, caption: "Monte Carlo" },
  { number: 4, caption: "Milan" },
  { number: 7, caption: "Oktoberfest" },
  { number: 12, caption: "Zurich" },
  { number: 11, caption: "Zurich" },
  { number: 15, caption: "Wicker Park" },
];
