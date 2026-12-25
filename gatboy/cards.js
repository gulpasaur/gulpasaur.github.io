// Cards Gatboy can be fed. One card = one piece of internet talk.
//   id    short fixed name (never reuse an id for a different card)
//   word  what is printed on the card (keep under 16 letters)
//   f     one or two flavours: chaos, cozy, salty, brainy, hype
//   says  3 short plain sentences that use the word. Gatboy learns to talk from these, so write them the way he should talk.
//   yt    optional address of Gatboy's short video about this card: shown as a link at the end of a day when he ate it
//   day   optional 'YYYY-MM-DD' in UTC (Korean time before 09:00 is still the day before). The card is always in the deck on that day and the day after;
//         use the day the short or post went public. At most 4 such cards per deck, newest day first; put a fifth on the next day.
window.GAT_CARDS = [
  {id:'bulb', word:'one dead bulb', f:['salty','cozy'], day:'2026-12-24', yt:'https://www.youtube.com/shorts/HAx_lcpClO8', says:['one dead bulb is when every light turns on but one.','the string has a hundred lights and you only see the one dead bulb.','one dead bulb means the whole string must come down again.']},
  {id:'jar', word:'the empty jar', f:['cozy','salty'], day:'2026-12-24', yt:'https://www.youtube.com/shorts/rswRy5dOlEA', says:['the empty jar is the small one that the full jars laugh at.','every lid comes off and only the empty jar has nothing to show.','when the roof starts to leak the empty jar is the one you want.']},
  {id:'kite', word:'the patched kite', f:['cozy','hype'], day:'2026-12-24', yt:'https://www.youtube.com/shorts/ZuNk42Q7AyE', says:['the patched kite is the small one that will not fly.','four big kites are up and the patched kite is still on the ground.','when the wind stops you look at the patched kite again.']},
  {id:'deer', word:'one more deer', f:['chaos','hype'], day:'2026-12-24', yt:'https://www.youtube.com/shorts/G9jCEiUnfB4', says:['one more deer is what you get for every tap on the heart.','you tap again and one more deer is in the yard.','nobody stops at one more deer and the roof is next.']},
  {id:'grass', word:'touch grass', f:['salty','cozy'], says:['touch grass means go outside for one minute.','people say touch grass when you are online too long.','the grass is real and it is free.']},
  {id:'ratio', word:'ratio', f:['salty','hype'], says:['ratio is when the reply gets more likes than the post.','a ratio means the crowd picked the other side.','nobody wants the ratio but everybody wants to watch it.']},
  {id:'main', word:'main character', f:['hype','chaos'], says:['main character is when you act like the whole street is your movie.','today the main character is you and the music is loud.','every main character needs a slow walk in the rain.']},
  {id:'npc', word:'npc', f:['salty','brainy'], says:['npc is a person who says the same line every day.','an npc walks the same road and never asks why.','sometimes the npc is happy and that is fine.']},
  {id:'delulu', word:'delulu', f:['chaos','hype'], says:['delulu is when you believe the dream a little too much.','being delulu is free and the plan is not.','delulu is the first step and the second step is a nap.']},
  {id:'empty', word:'head empty', f:['cozy','chaos'], says:['head empty means no thoughts and no problems.','when the head is empty the day is very soft.','head empty is a good place to sit for one minute.']},
  {id:'rent', word:'rent free', f:['salty','brainy'], says:['rent free is when a small thing lives in your head all day.','that song lives in my head rent free.','a thing that lives rent free never pays and never leaves.']},
  {id:'quest', word:'side quest', f:['chaos','brainy'], says:['side quest is a small trip that was not the plan.','i went to buy milk and the side quest took two hours.','a good side quest gives no money and one story.']},
  {id:'lore', word:'lore', f:['brainy','chaos'], says:['lore is the long story behind a small thing.','every old group chat has deep lore.','you ask one question and the lore takes an hour.']},
  {id:'canon', word:'canon event', f:['brainy','salty'], says:['canon event is a bad day that everybody must have one time.','you can not stop a canon event and you can only watch.','the first bad haircut is a canon event.']},
  {id:'rot', word:'brain rot', f:['chaos','salty'], says:['brain rot is what the tenth hour of small videos does.','my brain rot is strong and my words are few.','brain rot makes one sound funny for a whole week.']},
  {id:'doom', word:'doomscroll', f:['salty','brainy'], says:['doomscroll is when the thumb keeps going and the news is bad.','you doomscroll at night and the morning is heavy.','the doomscroll has no end so you must make one.']},
  {id:'lurk', word:'lurker', f:['cozy','brainy'], says:['lurker is a person who reads all and posts nothing.','the lurker knows every story in the room.','a lurker is quiet and the lurker is always there.']},
  {id:'cope', word:'cope', f:['salty','chaos'], says:['cope is the story you tell so the loss feels small.','it was not a loss it was a lesson and that is cope.','good cope is warm like soup.']},
  {id:'giving', word:"it's giving", f:['hype','cozy'], says:["it's giving means this thing feels like that thing.","this room is small and it's giving cave.","when you can not say why it's good you say it's giving."]},
  {id:'vibe', word:'vibe check', f:['hype','salty'], says:['vibe check is a fast test of how the room feels.','you walk in and the vibe check is done in one second.','the cat did a vibe check and the cat left.']},
  {id:'treat', word:'little treat', f:['cozy','hype'], says:['little treat is a small snack you buy because the day was long.','i did one task so i get a little treat.','a little treat fixes nothing and helps a lot.']},
  {id:'nap', word:'power nap', f:['cozy','brainy'], says:['power nap is a short sleep that turns into a long sleep.','the power nap was ten minutes in the plan and two hours in the bed.','after a power nap the day starts again and it is dark.']},
  {id:'monday', word:'monday', f:['salty','cozy'], says:['monday is the day that comes too fast.','nobody is ready and monday comes anyway.','on monday the coffee is big and the eyes are small.']},
  {id:'chat', word:'group chat', f:['chaos','cozy'], says:['group chat is a room that never sleeps.','you look away for one hour and the group chat has two hundred new lines.','every plan in the group chat is made and never happens.']},
  {id:'read', word:'left on read', f:['salty','chaos'], says:['left on read is when they saw it and said nothing.','i sent a long text and i was left on read.','left on read is loud for a thing with no sound.']},
  {id:'twist', word:'plot twist', f:['chaos','hype'], says:['plot twist is when the story turns and nobody saw it.','plot twist the quiet one had the best idea.','a good plot twist makes you watch it again.']},
  {id:'skill', word:'skill issue', f:['salty','hype'], says:['skill issue is what you say when the game was fair and they lost.','it is not the lag it is a skill issue.','every skill issue is fixed by one more try.']},
  {id:'loaf', word:'cat loaf', f:['cozy','chaos'], says:['cat loaf is a cat with no legs to see and the shape of bread.','the cat loaf sits and the cat loaf judges.','a warm cat loaf means the day is good.']},
  {id:'zoom', word:'zoomies', f:['chaos','hype'], says:['zoomies is when a pet runs fast for no reason.','the dog got the zoomies at three in the night.','zoomies start loud and end in a nap.']},
  {id:'goblin', word:'goblin mode', f:['chaos','cozy'], says:['goblin mode is when you stop trying to look nice.','goblin mode is snacks in bed and no plan.','in goblin mode the hoodie is three days old and the heart is free.']},
  {id:'ick', word:'the ick', f:['salty','chaos'], says:['the ick is a small thing that turns the like off.','he ran for the bus in a funny way and i got the ick.','the ick comes fast and never says sorry.']},
  {id:'aura', word:'aura', f:['hype','brainy'], says:['aura is the cool that you can feel and can not see.','he missed the chair and lost a lot of aura.','aura goes up when you stay calm and the room does not.']},
  {id:'cook', word:'let him cook', f:['hype','chaos'], says:['let him cook means wait and see what he makes.','the idea looks bad now so let him cook.','sometimes you let him cook and the kitchen is on fire.']},
  {id:'era', word:'my era', f:['hype','cozy'], says:['my era is a time when one thing is your whole life.','this month is my soup era.','every era ends and a new era has a new hat.']},
  {id:'core', word:'core memory', f:['cozy','brainy'], says:['core memory is a small moment that stays for all your life.','the smell of rain on a hot road is a core memory.','you never know a core memory is being made.']},
  {id:'irl', word:'irl', f:['brainy','cozy'], says:['irl means in real life and not on the screen.','they are loud online and very quiet irl.','irl has no mute and no undo.']},
  {id:'ghost', word:'ghosting', f:['salty','brainy'], says:['ghosting is when a person stops all replies with no word.','ghosting is easy for one side and long for the other side.','after ghosting the chat is a quiet room.']},
  {id:'spoon', word:'no spoons', f:['cozy','salty'], says:['no spoons means you have no power left for today.','i have no spoons so the dishes wait.','when you have no spoons the bed is the plan.']},
  {id:'hot', word:'hot take', f:['salty','hype'], says:['hot take is a strong idea said fast.','my hot take is that soup is a drink.','a hot take is cold by the next morning.']},
  {id:'feral', word:'feral', f:['chaos','hype'], says:['feral is when the good news makes you run in a circle.','the new song dropped and the fans went feral.','feral is joy with no brakes.']},
  {id:'study', word:'deep dive', f:['brainy','hype'], says:['deep dive is when you read all about one small thing.','i did a deep dive on bread at two in the night.','after a deep dive you know a lot and you slept a little.']},
  {id:'tab', word:'forty tabs', f:['brainy','chaos'], says:['forty tabs is how a small question ends.','i have forty tabs open and one of them plays music.','nobody closes forty tabs the browser must fall first.']}
];
