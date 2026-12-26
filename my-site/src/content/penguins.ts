export const penguins = {
  title: "penguins!",
  intro:
    "Penguins are my favorite animal, so a few of them live at the bottom of this globe. Fly over and they'll flap back.",
  factsTitle: "some reasons they're great",
  // `drawing` picks the picture in src/app/journal/PenguinArt.tsx.
  facts: [
    {
      drawing: "chick",
      text: "Emperor penguin dads balance the egg on their feet for about two months, through the Antarctic winter, without eating.",
    },
    {
      drawing: "pebble",
      text: "Gentoo and Adélie penguins bring their partner pebbles to build the nest.",
    },
    {
      drawing: "slide",
      text: "When walking is too slow, they flop onto their bellies and slide.",
    },
    {
      drawing: "swim",
      text: "Gentoos are the fastest swimmers of them all, at about 22 miles per hour.",
    },
  ],
  closing:
    "Emperor penguins raise their chicks on sea ice, so they need the planet to stay cold. One more reason to work on climate.",
} as const;
