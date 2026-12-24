// Art slots for Raise Gatboy. To change the art, replace the PNG files (same names) and edit the numbers here.
// Every picture: transparent background, character centred, feet on the bottom edge. Any size works.
// pixel:true keeps hard pixel edges when the picture is enlarged; set false for smooth high-resolution art.
// A missing pose falls back to idle. room is an optional background picture (9:8 wide area behind Gatboy), null = plain wall.
window.GAT_ART = {
  pixel: true,
  dir: 'art/',
  poses: {
    idle: 'idle.png',   // standing, calm
    want: 'want.png',   // sees a card he likes
    eat: 'eat.png',     // just caught a card
    nope: 'nope.png',   // sees a card he does not like
    duck: 'duck.png',   // ducking away from a card (lower than standing)
    sad: 'sad.png',     // a card he wanted went to the basket or fell
    cheer: 'cheer.png', // end of the day
    talk: 'talk.png'    // saying a line
  },
  room: null,
  placeholder: true     // true while the stand-in art is in use
};
