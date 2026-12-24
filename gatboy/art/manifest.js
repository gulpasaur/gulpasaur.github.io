// Art slots for Raise Gatboy. To change the art, replace the PNG files (same names) and edit the numbers here.
// Every picture: transparent background, character centred, feet on the bottom edge. Any size works.
// pixel:true keeps hard pixel edges when the picture is enlarged; set false for smooth high-resolution art.
// A missing pose falls back to idle. room is an optional background picture (9:8 wide area behind Gatboy), null = plain wall.
window.GAT_ART = {
  pixel: false,
  height: 150,      // drawn height on the 360 x 640 play field
  headAt: 0.58,     // centre of the part that catches cards (head and hat), as a share of the height above the feet
  headR: 31,        // radius of that part
  duckSquash: 0.82, // how far the duck pose is pressed down (1 = not at all)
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
  room: 'room.jpg',   // 360:326 area behind Gatboy; its floor starts about 1/7 from the bottom
  placeholder: false    // the stand-in art is kept in art_standin_old
};
