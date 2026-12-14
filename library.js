/* Chakra trainer library: central content. Edit this file to update choreo, cues, weights and blueprints for every trainer.
   Trainer rides and their own moves and cues are stored on each phone and are never touched by updates here. */
window.CHAKRA_LIBRARY = {
 "version": "2026-12-14",
 "updated": "14 Dec 2026",
 "blueprints": [
  {
   "id": "beginner",
   "name": "Beginner",
   "focus": "Comfort, rhythm and confidence. Lower intensities. More recovery. Build the habit.",
   "slots": [
    {
     "label": "Warmup",
     "bpm": "60",
     "purpose": "Find the beat. Make sure beginners know what to do. Form check."
    },
    {
     "label": "Settling in",
     "bpm": "65",
     "purpose": "Increase the gear. Still getting used to the bike."
    },
    {
     "label": "Rhythm building",
     "bpm": "70",
     "purpose": "Invite beginners to sit if needed."
    },
    {
     "label": "First sprint, seated",
     "bpm": "120",
     "purpose": "Seated the whole sprint. No standing yet. Get used to sprinting first."
    },
    {
     "label": "Active recovery",
     "bpm": "60",
     "purpose": "Bring it down. Add some resistance. Breathe. Reset."
    },
    {
     "label": "Rebuild",
     "bpm": "65",
     "purpose": "Make it really heavy."
    },
    {
     "label": "Weights",
     "bpm": "Weights",
     "purpose": "Weights track. Always in the middle of the ride. Slow and controlled beats fast every time.",
     "kind": "weights"
    },
    {
     "label": "Sprint, 4 up 4 down",
     "bpm": "120",
     "purpose": "4 up 4 down at the drop. No choreo during the verse. Ride the beat, stay focused. Light gear."
    },
    {
     "label": "Recovery",
     "bpm": "65",
     "purpose": "Bring it back. Filler choreo. Let them find their breath."
    },
    {
     "label": "Max resistance",
     "bpm": "50",
     "purpose": "Super heavy. Build on what you started in the previous song. 24 gears, aim high."
    },
    {
     "label": "Active recovery",
     "bpm": "Low 70s",
     "purpose": "Lighter resistance. Rhythm riding. Let the body process the climb."
    },
    {
     "label": "Sprint finale, 4 up 4 down",
     "bpm": "120",
     "purpose": "4 up 4 down at the drop. No choreo during the verse. End with energy. Leave them buzzing."
    },
    {
     "label": "Cool down",
     "bpm": "Cool down",
     "purpose": "Stretch. Share. Tell them exactly what they just did.",
     "kind": "cooldown"
    }
   ]
  },
  {
   "id": "intermediate",
   "name": "Intermediate",
   "focus": "Your go-to playlist once riders have settled.",
   "slots": [
    {
     "label": "Warmup",
     "bpm": "65",
     "purpose": "Set intention. Find the beat. Form check, include beginners."
    },
    {
     "label": "Resistance build up",
     "bpm": "Low 70s",
     "purpose": "Build resistance. Comfortable pace."
    },
    {
     "label": "Endurance intro",
     "bpm": "75 to low 80s",
     "purpose": "First endurance track. Seated, if need be. Light gear. Breathe through it."
    },
    {
     "label": "Sprint, seated",
     "bpm": "120",
     "purpose": "Seated the whole time. Add gear if needed. Choreo on the beat drop. No standing yet."
    },
    {
     "label": "Heavy resistance",
     "bpm": "65",
     "purpose": "Drop back down. Add resistance."
    },
    {
     "label": "Resistance",
     "bpm": "Low 70s",
     "purpose": "Add on as much as possible. If riders can't catch the beat, help them catch it first, then add gear."
    },
    {
     "label": "Max resistance",
     "bpm": "55",
     "purpose": "As heavy as possible. 24 gears, aim high."
    },
    {
     "label": "Weights",
     "bpm": "Weights",
     "purpose": "Weights track. Always in the middle of the ride. Slow and controlled beats fast every time.",
     "kind": "weights"
    },
    {
     "label": "Endurance",
     "bpm": "85 to 90",
     "purpose": "In and out of the saddle. Scaled options offered. Ride with them."
    },
    {
     "label": "Sprint",
     "bpm": "120",
     "purpose": "2 up 2 down. Or 4 up 4 down. Or 8 up 8 down."
    },
    {
     "label": "Heavy resistance",
     "bpm": "65",
     "purpose": "Last chance to push as much as possible on the gear. Make it count."
    },
    {
     "label": "Sprint finale",
     "bpm": "120 to 130",
     "purpose": "30 second sprint only on the LAST beat drop. Before that, choose between 4 up 4 down or 8 up 8 down."
    },
    {
     "label": "Cool down",
     "bpm": "Cool down",
     "purpose": "Stretch and share. Honour every rider in that room.",
     "kind": "cooldown"
    }
   ]
  },
  {
   "id": "advanced",
   "name": "Advanced",
   "focus": "Only when your class is marked as Advanced on the app. Prior permission is required.",
   "slots": [
    {
     "label": "Warmup",
     "bpm": "65",
     "purpose": "Set intention. Find the beat. Form check, include beginners."
    },
    {
     "label": "Resistance",
     "bpm": "70",
     "purpose": "Make it heavy."
    },
    {
     "label": "Endurance",
     "bpm": "80",
     "purpose": "Light gear, out of the saddle."
    },
    {
     "label": "Tough endurance",
     "bpm": "105 to 110",
     "purpose": "Resistance in the saddle and sprint at the drop."
    },
    {
     "label": "Sprint",
     "bpm": "120 to 130",
     "purpose": "4 up 4 down or 8 up 8 down."
    },
    {
     "label": "Heavy resistance",
     "bpm": "65",
     "purpose": "Heavy, seated strength."
    },
    {
     "label": "Weights",
     "bpm": "Weights",
     "purpose": "Weights track. Always in the middle of the ride. Slow and controlled beats fast every time.",
     "kind": "weights"
    },
    {
     "label": "Endurance",
     "bpm": "95",
     "purpose": "Light gear, standing throughout. Provide scaled down options."
    },
    {
     "label": "Max resistance",
     "bpm": "55",
     "purpose": "Maximum resistance. 24 gears. This is strength."
    },
    {
     "label": "Endurance",
     "bpm": "80 to 88",
     "purpose": "Out of the saddle, light if needed."
    },
    {
     "label": "Last resistance push",
     "bpm": "70",
     "purpose": "Make it count."
    },
    {
     "label": "Sprint finale",
     "bpm": "130",
     "purpose": "Every sprint can be a 30 second standing push."
    },
    {
     "label": "Cool down",
     "bpm": "Cool down",
     "purpose": "Honour this ride. Share something real. Let it land.",
     "kind": "cooldown"
    }
   ]
  },
  {
   "id": "themed",
   "name": "Themed",
   "focus": "Weekends. Resistance songs stay in the 60 to 65 range. Lyric-heavy, vibe-first class.",
   "slots": [
    {
     "label": "Warmup",
     "bpm": "60 to 65",
     "purpose": "Set the vibe. Find the beat. Let the theme breathe from the first song."
    },
    {
     "label": "Resistance",
     "bpm": "60 to 65",
     "purpose": "Add gear. Stay in the saddle. Heavy but rhythmic."
    },
    {
     "label": "Seated sprint",
     "bpm": "120 to 125",
     "purpose": "Seated the whole sprint. No standing. Stay in the pocket."
    },
    {
     "label": "Heavy resistance",
     "bpm": "60 to 65",
     "purpose": "Make it count. This is the gear push."
    },
    {
     "label": "Isolation track",
     "bpm": "60 to 65",
     "purpose": "Upper body isolations, no more than 8 counts. Intentional, not filler."
    },
    {
     "label": "Power push",
     "bpm": "60 to 65",
     "purpose": "Drive through the resistance. Pure seated strength."
    },
    {
     "label": "Sprint",
     "bpm": "120 to 130",
     "purpose": "4 up 4 down or 8 up 8 down. Light gear, out of the saddle."
    },
    {
     "label": "Weights",
     "bpm": "Weights",
     "purpose": "Weights track. Always in the middle of the ride. Slow and controlled beats fast every time.",
     "kind": "weights"
    },
    {
     "label": "Sprint",
     "bpm": "120",
     "purpose": "4 up 4 down or 8 up 8 down. Build the energy."
    },
    {
     "label": "Resistance",
     "bpm": "60 to 65",
     "purpose": "Bring it back. Keep pushing on the gear."
    },
    {
     "label": "Heavier resistance",
     "bpm": "60 to 65",
     "purpose": "The last gear push before the finale. Make it heavy."
    },
    {
     "label": "Sprint finale",
     "bpm": "120 to 130",
     "purpose": "Only on the LAST beat drop, 30 seconds out of the saddle. Before that: 4 up 4 down or 8 up 8 down."
    },
    {
     "label": "Cool down",
     "bpm": "Cool down",
     "purpose": "Honour the vibe. Share something real. Let it land.",
     "kind": "cooldown"
    }
   ]
  }
 ],
 "bufferTip": "If songs are short and your playlist runs under 42 minutes, add buffer songs to keep the journey intact. For example, a 2.5 minute 65 BPM track gets another 65 right after it.",
 "bpmBands": [
  {
   "range": "50s",
   "name": "Max resistance",
   "text": "Push as heavy as possible. Remind riders there are 24 gears, aim high."
  },
  {
   "range": "60s",
   "name": "Warmup or active recovery",
   "text": "Warm up (first song) or active recovery. Quite heavy on the gear. Fun choreo welcome."
  },
  {
   "range": "70s",
   "name": "Resistance, endurance prep",
   "text": "Less gear than the 60s but still pushing. Lower 70s: more resistance. Higher 70s: ramp up for endurance tracks ahead."
  },
  {
   "range": "80s to 90s",
   "name": "Endurance",
   "text": "Building stamina. Always remind riders to lower their gears. Offer scaled-down options. Always ride with them."
  },
  {
   "range": "90 to 100",
   "name": "Tough endurance",
   "text": "Out of the saddle: light under the legs. Seated: heavier to make sure they are pushing. Combine resistance and sprint drills when the chorus hits."
  },
  {
   "range": "105 to 110",
   "name": "Tough endurance",
   "text": "Resistance in the saddle and sprinting when the chorus drops."
  },
  {
   "range": "120 to 130",
   "name": "Sprints",
   "text": "Always build up to the final sprint in the last song. Start seated, then 2 up 2 down. Progressively build until some riders can push 30 seconds out of the saddle to close."
  },
  {
   "range": "Cool down",
   "name": "Celebrate and reflect",
   "text": "Bring the energy down. Celebrate your riders. Share a personal anecdote. Body focus."
  }
 ],
 "form": [
  [
   "Core",
   "Engaged and tucked in. Your anchor. Stabilises weight, amplifies power. Cue it constantly."
  ],
  [
   "Spine",
   "Elongated. Stand tall, proud, long. Think: 'I own this room.'"
  ],
  [
   "Chin",
   "Up always, never down. Be proud. Own your ride."
  ],
  [
   "Knees",
   "Track forward, never in or out. Inward knees risk unclipping."
  ],
  [
   "Chest",
   "Open and out, never collapsed."
  ],
  [
   "Elbows",
   "Soft, never locked. Stability without rigidity."
  ]
 ],
 "magic": {
  "intro": "Every playlist must have one. Pre-planned. Deeply intentional. Feels completely organic. Longer magic moments work best in the second half of the ride.",
  "moments": [
   [
    "During a climb",
    "Building resilience",
    "Riders are physically pushing. Remind them of their inner power. Match the burn."
   ],
   [
    "Before the drop",
    "Breaking through limits",
    "They are breathless. Pushing past comfort. Reinforce their resilience before the beat hits."
   ],
   [
    "During recovery",
    "Self-reflection",
    "They are catching their breath. Plant something deeper. Give them a question to sit with."
   ],
   [
    "End of class",
    "A lasting message",
    "Solidify the emotional connection. Leave them with something to carry beyond the studio."
   ]
  ],
  "themes": [
   "60k thoughts",
   "Energy",
   "Believe in yourself",
   "Confidence",
   "True colours",
   "Honest work",
   "Dare to dream"
  ]
 },
 "moves": [
  {
   "id": "F01",
   "name": "Tap Backs",
   "family": "Foundation (manual)",
   "source": "Manual",
   "saddle": "Out",
   "saddleNote": "Out",
   "bpm": "60s to 90s",
   "range": [
    60,
    99
   ],
   "bars": "Both",
   "barsNote": "Outer or Inner",
   "counts": "1 tap = 2 counts (back on 1, forward on 2). Variations: every 4, every 2, singles, 2 fast 1 slow, halftime.",
   "steps": "Stand on the pedals with light weight in the hands. Push hips straight back until the back of the thighs brush the tip of the saddle. Return to a tall standing position over the pedals. Chest stays lifted and level throughout; the arms extend as the hips go back.",
   "keyframes": "(A) standing tall over pedals, elbows soft. (B) hips back over saddle tip, arms long, chest level, back flat.",
   "muscles": "Glutes, hamstrings, quads, lower abs",
   "tags": [
    "Core",
    "Glutes",
    "Quads",
    "Hamstrings"
   ],
   "beginner": "Stay seated and lean the chest back and forward on the same count.",
   "call": "Tap it back, chest stays proud."
  },
  {
   "id": "F02",
   "name": "Wide Press",
   "family": "Foundation (manual)",
   "source": "Manual",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 90s",
   "range": [
    60,
    99
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "1 press = 2 counts (down on 1, up on 2), or slow 4 counts (2 down, 2 up).",
   "steps": "Hands wide on the outer bar. Bend the elbows out to the sides and lower the chest toward the bars, like a push-up. Press back up to long arms with soft elbows. Hips stay still.",
   "keyframes": "(A) arms long, chest high. (B) elbows bent wide, chest low over the bars.",
   "muscles": "Chest, front shoulders, triceps, core",
   "tags": [
    "Chest",
    "Shoulders",
    "Triceps",
    "Core"
   ],
   "beginner": "Seated, a half-depth press.",
   "call": "Wide and down, chest to the bars."
  },
  {
   "id": "F03",
   "name": "Wide Pulse",
   "family": "Foundation (manual)",
   "source": "Manual",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "80s to 100 (endurance favourite)",
   "range": [
    80,
    100
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "1 pulse per count, in sets of 8.",
   "steps": "Lower into the bottom third of a wide press and hold there. Make tiny up-and-down pulses of about 5 cm on every beat. Never come all the way up.",
   "keyframes": "(A) low wide press. (B) a fraction higher, same shape.",
   "muscles": "Chest, shoulders, triceps (endurance)",
   "tags": [
    "Chest",
    "Shoulders",
    "Triceps"
   ],
   "beginner": "Seated, smaller range.",
   "call": "Stay low, tiny pulses, every beat."
  },
  {
   "id": "F04",
   "name": "Narrow Press",
   "family": "Foundation (manual)",
   "source": "Manual",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 90s",
   "range": [
    60,
    99
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "1 press = 2 counts.",
   "steps": "Hands close on the inner bar. Elbows squeeze into the ribs and point back. Bend the elbows to lower the chest straight down, crunching the abs. Press up to long arms.",
   "keyframes": "(A) tall, elbows by the ribs. (B) chest low, elbows pointing back, back flat.",
   "muscles": "Triceps, core, chest",
   "tags": [
    "Chest",
    "Triceps",
    "Core"
   ],
   "beginner": "Seated, half depth.",
   "call": "Elbows to ribs, crunch it down."
  },
  {
   "id": "F05",
   "name": "Diagonal Press",
   "family": "Foundation (manual)",
   "source": "Manual",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 90s",
   "range": [
    60,
    99
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "1 press = 2 counts; switch sides every 4 or 8.",
   "steps": "From wide hands, press the chest down toward the right corner of the bars, then return to centre. Repeat toward the right for the set, then switch to the left corner.",
   "keyframes": "(A) centre tall. (B) chest low toward right corner, left elbow bending more. (C) mirror to the left.",
   "muscles": "Obliques, chest, shoulders",
   "tags": [
    "Chest",
    "Shoulders",
    "Core",
    "Obliques"
   ],
   "beginner": "Seated, smaller angle.",
   "call": "To the corner, twist through the waist."
  },
  {
   "id": "F06",
   "name": "Shoulder Taps",
   "family": "Foundation (manual)",
   "source": "Manual",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Both",
   "barsNote": "Inner or Outer",
   "counts": "1 tap = 2 counts (tap on 1, hand back on 2). Alternate right, left.",
   "steps": "Lift one hand off the bar and tap the opposite shoulder, then return the hand. Switch hands. Hips and chest stay square to the bars.",
   "keyframes": "(A) both hands on bars. (B) right hand on left shoulder. (C) left hand on right shoulder.",
   "muscles": "Core (anti-rotation), shoulders, balance",
   "tags": [
    "Shoulders",
    "Core"
   ],
   "beginner": "Seated, or tap the bar instead of the shoulder.",
   "call": "Tap and back, hips don't move."
  },
  {
   "id": "F07",
   "name": "Sways",
   "family": "Foundation (manual)",
   "source": "Manual",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 90s",
   "range": [
    60,
    99
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "1 sway = 2 counts (right on 1, left on 2) or 4 counts slow.",
   "steps": "Keeping the arms long, shift the upper body side to side like a pendulum. Hips stay centred over the bike; the movement comes from the waist.",
   "keyframes": "(A) torso leaning right. (B) torso leaning left.",
   "muscles": "Obliques, lats",
   "tags": [
    "Back",
    "Core",
    "Obliques"
   ],
   "beginner": "Seated, smaller sway.",
   "call": "Side to side, control the sway."
  },
  {
   "id": "F08",
   "name": "Single Arm Sway",
   "family": "Foundation (manual)",
   "source": "Manual",
   "saddle": "Both",
   "saddleNote": "Both (seated preferred)",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "1 sweep = 4 counts; 4 reps one side, then switch.",
   "steps": "Keep one hand on the bar. Sweep the other arm back past the hip, extending the elbow fully, while the torso sways toward the working side. Bring the arm back to the bar.",
   "keyframes": "(A) both hands on bars. (B) right arm sweeping back by the hip, torso tilted right.",
   "muscles": "Triceps, core, obliques",
   "tags": [
    "Triceps",
    "Core",
    "Obliques"
   ],
   "beginner": "Seated, smaller arm sweep.",
   "call": "Sweep it back, squeeze the tricep."
  },
  {
   "id": "F09",
   "name": "Semi-Circles",
   "family": "Foundation (manual)",
   "source": "Manual",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "1 half-circle = 4 counts.",
   "steps": "Lower the chest to the right side of the bars, sweep it low across the front to the left side, then rise. Reverse the path.",
   "keyframes": "(A) chest low right. (B) chest low centre. (C) chest low left, then rising.",
   "muscles": "Upper core, obliques, shoulders",
   "tags": [
    "Shoulders",
    "Core",
    "Obliques"
   ],
   "beginner": "Seated, shallower arc.",
   "call": "Draw the half moon, slow and low."
  },
  {
   "id": "F10",
   "name": "Wood Chop",
   "family": "Foundation (manual)",
   "source": "Manual",
   "saddle": "In",
   "saddleNote": "In (or standing at 60s only)",
   "bpm": "60s to 70s",
   "range": [
    60,
    79
   ],
   "bars": "Hands off",
   "barsNote": "Hands off for the arm; the other hand on the bar",
   "counts": "1 chop = 2 counts.",
   "steps": "Raise one arm high and across to the opposite side. Pull it diagonally down across the body toward the hip, rotating through the ribs. Repeat, then switch arms.",
   "keyframes": "(A) right hand high over left shoulder. (B) right hand low by right hip, torso rotated.",
   "muscles": "Obliques, shoulders, lats",
   "tags": [
    "Shoulders",
    "Back",
    "Core",
    "Obliques"
   ],
   "beginner": "Keep both hands on the bars and rotate the chest only.",
   "call": "High to low, chop through the obliques."
  },
  {
   "id": "F11",
   "name": "Wave",
   "family": "Foundation (manual)",
   "source": "Manual",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "1 wave = 4 counts.",
   "steps": "Lower the chest toward the bars as in a press, then roll the chest forward and up in an arc so the spine ripples from chest to hips.",
   "keyframes": "(A) tall. (B) chest low to bars. (C) chest forward and rising. (D) tall again.",
   "muscles": "Chest, core, spinal muscles",
   "tags": [
    "Chest",
    "Core"
   ],
   "beginner": "Seated, slow wave.",
   "call": "Down, through and up, ride the wave."
  },
  {
   "id": "F12",
   "name": "Corners",
   "family": "Foundation (manual)",
   "source": "Manual",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 90s",
   "range": [
    60,
    99
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "1 corner per 2 counts; full cycle = 8 counts.",
   "steps": "Press chest down to the right low corner, then left low, then rise to right high (chest lifted right), then left high.",
   "keyframes": "right low, left low, right high, left high.",
   "muscles": "Obliques, chest, shoulders",
   "tags": [
    "Chest",
    "Shoulders",
    "Core",
    "Obliques"
   ],
   "beginner": "Low corners only.",
   "call": "Right low, left low, right high, left high."
  },
  {
   "id": "F13",
   "name": "Around the World",
   "family": "Foundation (manual)",
   "source": "Manual",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "1 count per position; full loop = 4 or 8 counts.",
   "steps": "Move the hands (or chest) around all four points of the bars in a circle: right outer, right inner, left inner, left outer. Smooth and continuous.",
   "keyframes": "four positions around the bar.",
   "muscles": "Shoulders, core, coordination",
   "tags": [
    "Shoulders",
    "Core",
    "Timing"
   ],
   "beginner": "Seated, half loop.",
   "call": "Around the world, every corner."
  },
  {
   "id": "F14",
   "name": "Isolations",
   "family": "Foundation (manual)",
   "source": "Manual",
   "saddle": "Out",
   "saddleNote": "Out",
   "bpm": "60s to 70s, heavy",
   "range": [
    60,
    79
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "Maximum 8 counts, then move on. Never filler.",
   "steps": "Out of the saddle, freeze the upper body like a statue. Only the legs move. Hips stay level; no bobbing.",
   "keyframes": "(A) one frozen standing pose, legs cycling.",
   "muscles": "Quads, glutes, core",
   "tags": [
    "Core",
    "Glutes",
    "Quads"
   ],
   "beginner": "Seated, upper body still.",
   "call": "Statue still, legs do the work, 8 counts."
  },
  {
   "id": "N01",
   "name": "Single Arm Press",
   "family": "Press variations",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Outer",
   "barsNote": "Outer, one hand",
   "counts": "1 press = 2 counts; 4 reps per side.",
   "steps": "Rest one hand on the thigh. With the other hand wide on the bar, bend that elbow to lower the chest, then press up. Chest stays square, not twisted.",
   "keyframes": "(A) tall, right hand on bar, left hand on thigh. (B) chest lowered toward right hand.",
   "muscles": "Chest, triceps, anti-rotation core",
   "tags": [
    "Chest",
    "Triceps",
    "Core"
   ],
   "beginner": "Both hands on, half press.",
   "call": "One hand, square hips, press."
  },
  {
   "id": "N02",
   "name": "Staggered Press",
   "family": "Press variations",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 90s",
   "range": [
    60,
    99
   ],
   "bars": "Both",
   "barsNote": "One hand Outer, one Inner",
   "counts": "1 press = 2 counts; swap hands every 8.",
   "steps": "Place the right hand on the outer bar and the left on the inner bar. Press down and up. The chest naturally tilts toward the wide hand.",
   "keyframes": "(A) tall, hands staggered. (B) chest low, tilted toward the wide hand.",
   "muscles": "Chest, triceps, obliques",
   "tags": [
    "Chest",
    "Triceps",
    "Core",
    "Obliques"
   ],
   "beginner": "Seated.",
   "call": "Stagger the hands, own both sides."
  },
  {
   "id": "N03",
   "name": "Press and Hold",
   "family": "Press variations",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Both",
   "barsNote": "Outer or Inner",
   "counts": "Down on 1, hold 2-3, up on 4.",
   "steps": "Lower into a press and freeze at the bottom for two counts while the legs keep riding. Press up on the fourth count.",
   "keyframes": "(A) tall. (B) low press held.",
   "muscles": "Chest, triceps, core (isometric)",
   "tags": [
    "Chest",
    "Triceps",
    "Core"
   ],
   "beginner": "Seated, hold halfway down.",
   "call": "Down... hold it... hold it... up."
  },
  {
   "id": "N04",
   "name": "Double-Time Press",
   "family": "Press variations",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 75 only",
   "range": [
    60,
    75
   ],
   "bars": "Both",
   "barsNote": "Outer or Inner",
   "counts": "1 press per count.",
   "steps": "A small, fast press, down and up within one beat. Use only on slow songs so the move stays controlled.",
   "keyframes": "(A) tall. (B) shallow press.",
   "muscles": "Chest, triceps (speed endurance)",
   "tags": [
    "Chest",
    "Triceps"
   ],
   "beginner": "Single-time presses.",
   "call": "Double time, every single beat."
  },
  {
   "id": "N05",
   "name": "Halftime Press",
   "family": "Press variations",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "80s to 100",
   "range": [
    80,
    100
   ],
   "bars": "Both",
   "barsNote": "Outer or Inner",
   "counts": "2 counts down, 2 counts up.",
   "steps": "A slow, deep press that lets riders breathe on faster songs.",
   "keyframes": "as Wide Press, slowed.",
   "muscles": "Chest, triceps",
   "tags": [
    "Chest",
    "Triceps"
   ],
   "beginner": "Seated.",
   "call": "Two down, two up, slow it right down."
  },
  {
   "id": "N06",
   "name": "Narrow Pulse",
   "family": "Press variations",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "80s to 100",
   "range": [
    80,
    100
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "1 pulse per count, sets of 8.",
   "steps": "Lower into the bottom of a narrow press, elbows grazing the ribs, and pulse a few centimetres on every beat.",
   "keyframes": "(A) low narrow press. (B) slightly higher.",
   "muscles": "Triceps, core",
   "tags": [
    "Triceps",
    "Core"
   ],
   "beginner": "Seated.",
   "call": "Elbows in, pulse it, tricep fire."
  },
  {
   "id": "N07",
   "name": "Zig-Zag Press",
   "family": "Press variations",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 90s",
   "range": [
    60,
    99
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "2 counts per press, pattern of 6: right, centre, left.",
   "steps": "Press toward the right corner, then the centre, then the left corner, then back the other way.",
   "keyframes": "right press, centre press, left press.",
   "muscles": "Chest, obliques",
   "tags": [
    "Chest",
    "Core",
    "Obliques"
   ],
   "beginner": "Centre presses only.",
   "call": "Right, centre, left, zig-zag."
  },
  {
   "id": "N08",
   "name": "Row on the Bars",
   "family": "Press variations",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 70s",
   "range": [
    60,
    79
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "2 counts (forward, pull back).",
   "steps": "Lean forward with long arms, then pull the chest up and back by squeezing the shoulder blades together, as if rowing. Elbows bend back past the ribs.",
   "keyframes": "(A) leaning forward, arms long. (B) chest up, elbows back, shoulder blades squeezed.",
   "muscles": "Lats, rhomboids, rear shoulders",
   "tags": [
    "Shoulders",
    "Back"
   ],
   "beginner": "Same, smaller range.",
   "call": "Pull your heart to the bars, squeeze the back."
  },
  {
   "id": "N09",
   "name": "Crunch",
   "family": "Core and crunch",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 90s",
   "range": [
    60,
    99
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "1 crunch = 2 counts.",
   "steps": "Draw the navel to the spine and round the upper back so the ribs fold toward the hips. Arms stay long; the work comes from the abs, not the arms. Then lengthen back up.",
   "keyframes": "(A) long spine. (B) rounded spine, ribs toward hips.",
   "muscles": "Rectus abdominis, transverse abdominis",
   "tags": [],
   "beginner": "Seated.",
   "call": "Belly to spine, crunch it in."
  },
  {
   "id": "N10",
   "name": "Oblique Crunch",
   "family": "Core and crunch",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 90s",
   "range": [
    60,
    99
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "1 crunch = 2 counts; 4 right, 4 left.",
   "steps": "Crunch the right ribs down toward the right hip, shortening the right side of the waist. Return, then repeat. Switch sides.",
   "keyframes": "(A) tall. (B) torso side-bent right, right elbow bent.",
   "muscles": "Obliques",
   "tags": [
    "Core",
    "Obliques"
   ],
   "beginner": "Seated.",
   "call": "Ribs to hip, squeeze that side."
  },
  {
   "id": "N11",
   "name": "Seated Knee-Drive Crunch",
   "family": "Core and crunch",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 70s, heavy",
   "range": [
    60,
    79
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "1 crunch per pedal stroke of the right leg (2 counts).",
   "steps": "As the right knee rises, crunch the chest down to meet it. Lengthen as the knee drops. Switch to the left knee after 8.",
   "keyframes": "(A) tall, knee low. (B) chest down, knee high.",
   "muscles": "Lower abs, hip flexors",
   "tags": [
    "Core",
    "Hips"
   ],
   "beginner": "Smaller crunch.",
   "call": "Meet the knee, crunch."
  },
  {
   "id": "N12",
   "name": "Cat-Cow Roll",
   "family": "Core and crunch",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 70s (recovery)",
   "range": [
    60,
    79
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "4 counts round, 4 counts arch.",
   "steps": "Round the spine and drop the chin (cat), then lift the chest forward and open (cow).",
   "keyframes": "(A) rounded back. (B) arched, chest forward.",
   "muscles": "Spinal mobility, core",
   "tags": [
    "Core"
   ],
   "beginner": "Same.",
   "call": "Round it out, open it up, breathe."
  },
  {
   "id": "N13",
   "name": "Side Hover",
   "family": "Core and crunch",
   "source": "New",
   "saddle": "Out",
   "saddleNote": "Out",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "4 counts right, 4 counts left (never longer than 8).",
   "steps": "Out of the saddle, shift the hips slightly right of the saddle's centre and hold, upper body still. Shift to the left.",
   "keyframes": "(A) hips right. (B) hips left.",
   "muscles": "Obliques, glute medius, quads",
   "tags": [
    "Core",
    "Obliques",
    "Glutes",
    "Quads"
   ],
   "beginner": "Seated sways.",
   "call": "Hips right, hold, hips left, hold."
  },
  {
   "id": "N14",
   "name": "Hover",
   "family": "Lower body and hips",
   "source": "New",
   "saddle": "Out",
   "saddleNote": "Out",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "Hold for 8 counts maximum.",
   "steps": "Lift a few centimetres off the saddle and hover there, hips just over the seat and chest level.",
   "keyframes": "(A) hips just over the saddle.",
   "muscles": "Quads, glutes",
   "tags": [
    "Glutes",
    "Quads"
   ],
   "beginner": "Seated, sit tall.",
   "call": "Hover over the saddle, quads on fire."
  },
  {
   "id": "N15",
   "name": "Double Tap Back",
   "family": "Lower body and hips",
   "source": "New",
   "saddle": "Out",
   "saddleNote": "Out",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "Tap, tap on 1-2, up on 3-4.",
   "steps": "Two quick tap backs to the saddle tip, then rise tall for two counts.",
   "keyframes": "(A) back. (B) slightly up. (C) back. (D) tall.",
   "muscles": "Glutes, hamstrings",
   "tags": [
    "Glutes",
    "Hamstrings"
   ],
   "beginner": "Single tap backs or seated.",
   "call": "Double tap, and rise."
  },
  {
   "id": "N16",
   "name": "Tap Back Hold",
   "family": "Lower body and hips",
   "source": "New",
   "saddle": "Out",
   "saddleNote": "Out",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "Back on 1, hold 2-3, up on 4.",
   "steps": "Tap back and hold the hips there, hinge long, for two counts, then rise.",
   "keyframes": "as Tap Backs, holding pose B.",
   "muscles": "Hamstrings, glutes, back",
   "tags": [
    "Back",
    "Glutes",
    "Hamstrings"
   ],
   "beginner": "Seated lean back.",
   "call": "Sit it back, hold, and up."
  },
  {
   "id": "N17",
   "name": "Side Tap Backs",
   "family": "Lower body and hips",
   "source": "New",
   "saddle": "Out",
   "saddleNote": "Out",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "2 counts each; right corner, left corner.",
   "steps": "Tap the hips back toward the right edge of the saddle, then the left.",
   "keyframes": "hips back right; hips back left.",
   "muscles": "Glutes, obliques",
   "tags": [
    "Core",
    "Obliques",
    "Glutes"
   ],
   "beginner": "Regular tap backs.",
   "call": "Right cheek, left cheek, tap it back."
  },
  {
   "id": "N18",
   "name": "Slow Lift",
   "family": "Lower body and hips",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 70s, heavy",
   "range": [
    60,
    79
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "4 counts to rise, 4 counts to sit.",
   "steps": "Rise out of the saddle very slowly over four counts, then lower over four, controlling the whole way.",
   "keyframes": "seated, half up, standing.",
   "muscles": "Quads, glutes",
   "tags": [
    "Glutes",
    "Quads"
   ],
   "beginner": "Stay seated, lean forward and back.",
   "call": "Rise in four... sit in four."
  },
  {
   "id": "N19",
   "name": "Seated Climb",
   "family": "Lower body and hips",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "50s to 70s",
   "range": [
    50,
    79
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "One stroke per beat.",
   "steps": "Heavy resistance, sit back, chest open, drive the heels down. Upper body still.",
   "keyframes": "seated, heavy push.",
   "muscles": "Quads, glutes, hamstrings",
   "tags": [
    "Glutes",
    "Quads",
    "Hamstrings"
   ],
   "beginner": "Same, lighter feel.",
   "call": "Sit back, heels heavy, climb."
  },
  {
   "id": "N20",
   "name": "Standing Climb",
   "family": "Lower body and hips",
   "source": "New",
   "saddle": "Out",
   "saddleNote": "Out",
   "bpm": "50s to 70s",
   "range": [
    50,
    79
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "One stroke per beat.",
   "steps": "Stand with hips over the saddle, weight in the legs not the arms, and push through heavy resistance.",
   "keyframes": "standing, hips back.",
   "muscles": "Quads, glutes, calves",
   "tags": [
    "Glutes",
    "Quads",
    "Calves"
   ],
   "beginner": "Seated climb.",
   "call": "Stand tall, push it down."
  },
  {
   "id": "N21",
   "name": "Run",
   "family": "Lower body and hips",
   "source": "New",
   "saddle": "Out",
   "saddleNote": "Out",
   "bpm": "80s to 100",
   "range": [
    80,
    100
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "One stroke per beat.",
   "steps": "Light under the legs, hips over the pedals, upper body quiet. Not so light that the legs bounce.",
   "keyframes": "standing over pedals.",
   "muscles": "Quads, calves, heart and lungs",
   "tags": [
    "Quads",
    "Calves",
    "Heart and lungs"
   ],
   "beginner": "Seated.",
   "call": "Light legs, quiet body, run."
  },
  {
   "id": "N22",
   "name": "Up-Downs (2, 4 and 8)",
   "family": "Lower body and hips",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "120 to 130 (sprint), 80s to 100 (endurance)",
   "range": [
    80,
    130
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "2 up 2 down, 4 up 4 down, or 8 up 8 down.",
   "steps": "Come out of the saddle for the count, then sit for the count. Smooth, no bouncing. No choreo during the sprint.",
   "keyframes": "seated, standing.",
   "muscles": "Quads, glutes, heart and lungs",
   "tags": [
    "Glutes",
    "Quads",
    "Heart and lungs"
   ],
   "beginner": "Stay seated the whole time.",
   "call": "Four up... four down."
  },
  {
   "id": "N23",
   "name": "Seated Sprint",
   "family": "Lower body and hips",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "120 to 130",
   "range": [
    120,
    130
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "One stroke per beat, never cut in half.",
   "steps": "Hold the saddle, stay quiet up top, keep enough resistance that the legs never bounce.",
   "keyframes": "seated, fast legs.",
   "muscles": "Legs, heart and lungs",
   "tags": [
    "Heart and lungs",
    "Legs"
   ],
   "beginner": "Same, lighter feel.",
   "call": "Sit and fly."
  },
  {
   "id": "N24",
   "name": "Climb Attack",
   "family": "Lower body and hips",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 70s",
   "range": [
    60,
    79
   ],
   "bars": "Both",
   "barsNote": "Inner then Outer",
   "counts": "Seated in the verse; stand for 8 at the drop.",
   "steps": "Ride a heavy seated climb, then at the beat drop stand and drive hard for 8 counts before sitting again.",
   "keyframes": "seated climb, standing climb.",
   "muscles": "Quads, glutes",
   "tags": [
    "Glutes",
    "Quads"
   ],
   "beginner": "Stay seated and push harder at the drop.",
   "call": "Wait for it... attack!"
  },
  {
   "id": "N25",
   "name": "Bodyweight Punches",
   "family": "Seated arm moves (one or both hands off the bars)",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Hands off",
   "barsNote": "No bars needed",
   "counts": "1 punch per count, alternating.",
   "steps": "Seated tall, fists by the chest, punch straight forward one arm at a time, rotating slightly through the ribs.",
   "keyframes": "right arm extended; left arm extended.",
   "muscles": "Shoulders, chest, obliques",
   "tags": [
    "Chest",
    "Shoulders",
    "Core",
    "Obliques"
   ],
   "beginner": "Slower punches every 2.",
   "call": "Punch it out, right, left."
  },
  {
   "id": "N26",
   "name": "Overhead Reach",
   "family": "Seated arm moves (one or both hands off the bars)",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 70s",
   "range": [
    60,
    79
   ],
   "bars": "Hands off",
   "barsNote": "No bars needed",
   "counts": "2 counts up, 2 down; one arm or both.",
   "steps": "Reach one arm straight up to the ceiling, lengthening through the side body. Bring it back to the bar.",
   "keyframes": "hand on bar; arm overhead.",
   "muscles": "Shoulders, lats, side core",
   "tags": [
    "Shoulders",
    "Back",
    "Core"
   ],
   "beginner": "Same.",
   "call": "Reach for the ceiling."
  },
  {
   "id": "N27",
   "name": "Lat Pull-Down",
   "family": "Seated arm moves (one or both hands off the bars)",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 70s",
   "range": [
    60,
    79
   ],
   "bars": "Hands off",
   "barsNote": "No bars needed",
   "counts": "2 counts (reach up, pull down).",
   "steps": "Both arms overhead, then pull the elbows down to the ribs as if pulling a bar, squeezing the shoulder blades down and together.",
   "keyframes": "arms overhead; elbows by ribs.",
   "muscles": "Lats, rhomboids",
   "tags": [
    "Back"
   ],
   "beginner": "Same.",
   "call": "Pull it down, back engaged."
  },
  {
   "id": "N28",
   "name": "Butterfly",
   "family": "Seated arm moves (one or both hands off the bars)",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 70s",
   "range": [
    60,
    79
   ],
   "bars": "Hands off",
   "barsNote": "No bars needed",
   "counts": "2 counts (open, close).",
   "steps": "Elbows bent at 90 degrees at shoulder height. Open the arms wide like a book, then bring the forearms together in front of the face.",
   "keyframes": "arms wide; forearms together.",
   "muscles": "Chest, rear shoulders",
   "tags": [
    "Chest",
    "Shoulders"
   ],
   "beginner": "Same.",
   "call": "Open the chest, close it."
  },
  {
   "id": "N29",
   "name": "Overhead Clap",
   "family": "Seated arm moves (one or both hands off the bars)",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 100 (hype move at the drop)",
   "range": [
    60,
    100
   ],
   "bars": "Hands off",
   "barsNote": "No bars needed",
   "counts": "Clap on 2 and 4 or on every count.",
   "steps": "Seated, clap overhead on the beat to bring the room together.",
   "keyframes": "hands apart overhead; hands together.",
   "muscles": "Shoulders, rhythm",
   "tags": [
    "Shoulders",
    "Timing"
   ],
   "beginner": "Clap at chest height.",
   "call": "Hands up, clap it on the 2 and 4."
  },
  {
   "id": "N30",
   "name": "Shoulder Rolls",
   "family": "Seated arm moves (one or both hands off the bars)",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s (recovery)",
   "range": [
    60,
    69
   ],
   "bars": "Hands off",
   "barsNote": "No bars needed",
   "counts": "4 counts per roll.",
   "steps": "Roll both shoulders up, back and down. Release the traps.",
   "keyframes": "shoulders up; shoulders back and down.",
   "muscles": "Traps (release)",
   "tags": [
    "Back"
   ],
   "beginner": "Same.",
   "call": "Roll it back, let it go."
  },
  {
   "id": "N31",
   "name": "Bodyweight Kickback",
   "family": "Seated arm moves (one or both hands off the bars)",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 70s",
   "range": [
    60,
    79
   ],
   "bars": "Hands off",
   "barsNote": "No bars needed",
   "counts": "2 counts.",
   "steps": "Hinge slightly forward, elbows pinned back by the ribs, and extend the forearms back. Squeeze the triceps.",
   "keyframes": "elbows bent; arms straight back.",
   "muscles": "Triceps",
   "tags": [
    "Triceps"
   ],
   "beginner": "One arm at a time.",
   "call": "Elbows pinned, kick it back."
  },
  {
   "id": "N32",
   "name": "Open Book Twist",
   "family": "Seated arm moves (one or both hands off the bars)",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s (recovery)",
   "range": [
    60,
    69
   ],
   "bars": "Hands off",
   "barsNote": "No bars needed",
   "counts": "4 counts each side.",
   "steps": "Right hand on the bar. Open the left arm out and back, rotating the chest to the left. Return and switch.",
   "keyframes": "square; chest rotated with arm open.",
   "muscles": "Spine rotation, chest stretch",
   "tags": [
    "Chest"
   ],
   "beginner": "Same.",
   "call": "Open the book, look back."
  },
  {
   "id": "N33",
   "name": "Body Roll",
   "family": "Flow and rhythm moves",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 70s",
   "range": [
    60,
    79
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "4 counts.",
   "steps": "Roll the body from the chest down to the hips in one ripple: chest forward, ribs, waist, hips.",
   "keyframes": "chest forward; waist forward; hips forward; tall.",
   "muscles": "Core, spinal muscles",
   "tags": [
    "Core"
   ],
   "beginner": "Small roll.",
   "call": "Roll it through, chest to hips."
  },
  {
   "id": "N34",
   "name": "Snake",
   "family": "Flow and rhythm moves",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "4 counts.",
   "steps": "Start with the chest high, sink back and down, then drive the chest forward and low toward the bars, finishing tall.",
   "keyframes": "tall; chest back; chest low and forward; tall.",
   "muscles": "Chest, core",
   "tags": [
    "Chest",
    "Core"
   ],
   "beginner": "Seated.",
   "call": "Back, down, through, snake it."
  },
  {
   "id": "N35",
   "name": "Figure-8",
   "family": "Flow and rhythm moves",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 70s",
   "range": [
    60,
    79
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "8 counts per figure.",
   "steps": "Trace a sideways figure-8 with the chest: low right, up through centre, low left, up through centre.",
   "keyframes": "low right; centre high; low left; centre high.",
   "muscles": "Obliques, shoulders",
   "tags": [
    "Shoulders",
    "Core",
    "Obliques"
   ],
   "beginner": "Semi-circles instead.",
   "call": "Draw the eight, smooth."
  },
  {
   "id": "N36",
   "name": "Pendulum Tap",
   "family": "Flow and rhythm moves",
   "source": "New",
   "saddle": "Out",
   "saddleNote": "Out",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "4 counts: tap back, sway right, tap back, sway left.",
   "steps": "Combine a tap back with a sway on the way up, alternating sides.",
   "keyframes": "hips back; standing swayed right; hips back; standing swayed left.",
   "muscles": "Glutes, obliques",
   "tags": [
    "Core",
    "Obliques",
    "Glutes"
   ],
   "beginner": "Seated sways.",
   "call": "Tap and swing."
  },
  {
   "id": "N37",
   "name": "Shimmy",
   "family": "Flow and rhythm moves",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s (themed rides)",
   "range": [
    60,
    69
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "4 or 8 counts.",
   "steps": "Shake the shoulders forward and back quickly while the hips stay still.",
   "keyframes": "right shoulder forward; left shoulder forward.",
   "muscles": "Shoulders, fun",
   "tags": [
    "Shoulders"
   ],
   "beginner": "Same.",
   "call": "Shake it out."
  },
  {
   "id": "N38",
   "name": "Rocking Horse",
   "family": "Flow and rhythm moves",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 70s",
   "range": [
    60,
    79
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "2 counts.",
   "steps": "Seated, rock the chest forward toward the bars and back to tall, hinging from the hips with a flat back.",
   "keyframes": "tall; hinged forward, back flat.",
   "muscles": "Core, back",
   "tags": [
    "Back",
    "Core"
   ],
   "beginner": "Same.",
   "call": "Forward, back, ride the rhythm."
  },
  {
   "id": "N39",
   "name": "Bar Switch",
   "family": "Flow and rhythm moves",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 90s",
   "range": [
    60,
    99
   ],
   "bars": "Both",
   "barsNote": "Outer to Inner",
   "counts": "Change on 1 every 4 or 8.",
   "steps": "Move the hands from outer to inner bar on the count, then back. Pair with presses to shift core activation.",
   "keyframes": "hands wide; hands narrow.",
   "muscles": "Core switches from obliques to deep core",
   "tags": [
    "Core",
    "Obliques"
   ],
   "beginner": "Same.",
   "call": "Wide... narrow... switch."
  },
  {
   "id": "N40",
   "name": "Shoulder Pops",
   "family": "Flow and rhythm moves",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 70s",
   "range": [
    60,
    79
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "1 count each, 8 counts maximum (an isolation).",
   "steps": "Lift one shoulder sharply on the beat, then the other.",
   "keyframes": "right shoulder up; left shoulder up.",
   "muscles": "Traps, coordination",
   "tags": [
    "Back",
    "Timing"
   ],
   "beginner": "Same.",
   "call": "Pop, pop, on the beat."
  },
  {
   "id": "N41",
   "name": "Sway Press",
   "family": "Flow and rhythm moves",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Outer",
   "barsNote": "Outer",
   "counts": "4 counts: sway right, press, sway left, press.",
   "steps": "Sway the torso right, press down at that side, rise, sway left and press.",
   "keyframes": "sway right; press right; sway left; press left.",
   "muscles": "Obliques, chest",
   "tags": [
    "Chest",
    "Core",
    "Obliques"
   ],
   "beginner": "Sways only.",
   "call": "Sway and press."
  },
  {
   "id": "N42",
   "name": "Crunch Wave",
   "family": "Flow and rhythm moves",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Inner",
   "barsNote": "Inner",
   "counts": "4 counts.",
   "steps": "Crunch on 1, lengthen forward on 2, press down on 3, rise on 4.",
   "keyframes": "rounded; long forward; low press; tall.",
   "muscles": "Abs, triceps",
   "tags": [
    "Triceps",
    "Core"
   ],
   "beginner": "Crunch only.",
   "call": "Crunch, long, press, up."
  },
  {
   "id": "N43",
   "name": "Count Ladder",
   "family": "Drills and timing plays",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 90s",
   "range": [
    60,
    99
   ],
   "bars": "Hands off",
   "barsNote": "No bars needed",
   "counts": "One move done every 4, then every 2, then every 1, then 2 fast 1 slow.",
   "steps": "Take any single move (press, tap back) and change its count each 8 or 16.",
   "keyframes": "as the chosen move.",
   "muscles": "Depends on the move",
   "tags": [],
   "beginner": "Stay at every 4.",
   "call": "Every four... every two... singles!"
  },
  {
   "id": "N44",
   "name": "Pedal Pull Drill",
   "family": "Drills and timing plays",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 70s",
   "range": [
    60,
    79
   ],
   "bars": "Hands off",
   "barsNote": "No bars needed",
   "counts": "One stroke per beat.",
   "steps": "Focus on pulling the pedal up and back through the bottom of each stroke, not only pushing down.",
   "keyframes": "seated, leg at the bottom of the stroke.",
   "muscles": "Hamstrings, hip flexors",
   "tags": [
    "Hamstrings",
    "Hips"
   ],
   "beginner": "Same.",
   "call": "Scrape the mud off your shoe, push AND pull."
  },
  {
   "id": "N45",
   "name": "Freeze Frame",
   "family": "Drills and timing plays",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 90s",
   "range": [
    60,
    99
   ],
   "bars": "Hands off",
   "barsNote": "No bars needed",
   "counts": "Freeze for 4 at the end of a phrase, then continue.",
   "steps": "Mid-move, stop the upper body completely for four counts while the legs keep riding, then carry on.",
   "keyframes": "any move's mid-pose, held.",
   "muscles": "Core (isometric)",
   "tags": [
    "Core"
   ],
   "beginner": "Same.",
   "call": "And... freeze... 3, 4, go."
  },
  {
   "id": "N46",
   "name": "Mirror Drop",
   "family": "Drills and timing plays",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 90s",
   "range": [
    60,
    99
   ],
   "bars": "Hands off",
   "barsNote": "No bars needed",
   "counts": "8 counts of silence, then the drop.",
   "steps": "Ride with no choreo through the build. At the beat drop, launch the planned move all together.",
   "keyframes": "still riding; the first move.",
   "muscles": "Depends on the move",
   "tags": [],
   "beginner": "Same.",
   "call": "Hold it... hold it... DROP."
  },
  {
   "id": "N47",
   "name": "Echo",
   "family": "Drills and timing plays",
   "source": "New",
   "saddle": "Both",
   "saddleNote": "Both",
   "bpm": "60s to 80s",
   "range": [
    60,
    89
   ],
   "bars": "Hands off",
   "barsNote": "No bars needed",
   "counts": "8 counts instructor, 8 counts room.",
   "steps": "The instructor shows 8 counts of a move alone, then the room repeats it. Builds confidence for new moves.",
   "keyframes": "as the move.",
   "muscles": "Depends on the move",
   "tags": [],
   "beginner": "Watch the first 8, join the second 8.",
   "call": "Watch me 8... now you 8."
  },
  {
   "id": "N48",
   "name": "Wave Pass",
   "family": "Drills and timing plays",
   "source": "New",
   "saddle": "In",
   "saddleNote": "In",
   "bpm": "60s to 70s",
   "range": [
    60,
    79
   ],
   "bars": "Hands off",
   "barsNote": "No bars needed",
   "counts": "One count per row.",
   "steps": "Row 1 presses on 1, row 2 on 2, and so on, so a press ripples from front to back of the room. Best on themed rides.",
   "keyframes": "one press, staggered across rows.",
   "muscles": "Chest, community",
   "tags": [
    "Chest"
   ],
   "beginner": "Same.",
   "call": "Front row on 1... pass it back."
  }
 ],
 "combo": {
  "intro": "Trainers build their own combos from the move cards above, and this toolkit gives them the method, the patterns and the limits.",
  "method": [
   "Teach the first move alone. Try it at different counts so riders find the rhythm.",
   "Teach the second move alone. Let riders settle before layering.",
   "Teach the third move alone, the same way.",
   "Combine moves one and two into a mini-combo. Run it for a full song.",
   "Combine moves two and three. Run it for a full song.",
   "Join everything into one long combo, late in the ride, when riders are warm and confident."
  ],
  "methodNote": "The manual's own example uses three moves: wide press, tap backs and shoulder taps.",
  "pairs": [
   [
    "Push then hinge",
    "The chest works, then the hips; the arms get a short rest",
    "Wide Press + Tap Backs; Narrow Press + Tap Back Hold"
   ],
   [
    "Wide then narrow",
    "Switches the core from obliques to deep abs",
    "Wide Press + Narrow Press with a Bar Switch between"
   ],
   [
    "Big then small",
    "A full-range move, then a pulse or hold for the burn",
    "Wide Press + Wide Pulse; Narrow Press + Narrow Pulse"
   ],
   [
    "Centre then side",
    "Straight work, then rotation for the obliques",
    "Crunch + Oblique Crunch; Wide Press + Diagonal Press"
   ],
   [
    "Move then freeze",
    "A dynamic move, then an isolation or freeze, 8 counts at most",
    "Tap Backs + Isolation; any move + Freeze Frame"
   ],
   [
    "Flow then sharp",
    "A smooth move, then a punchy one for contrast",
    "Wave + Shoulder Taps; Body Roll + Shoulder Pops"
   ],
   [
    "Same move, new count",
    "One move at different speeds. The manual's Day 5 drill shows how much 3 moves can do",
    "Tap Backs every 4, every 2, singles"
   ]
  ],
  "avoid": [
   "Two hands-off moves back to back out of the saddle. Any move with a hand off the bars stays seated.",
   "Two isolations in a row. That breaks the 8-count limit.",
   "Tap Backs straight into Side Tap Backs at speed, where the hips have no time to centre."
  ],
  "patterns": [
   [
    "Even split",
    "A for 8, B for 8",
    "4 Wide Press + 4 Sways"
   ],
   [
    "Reps of 2",
    "2 of A, 2 of B, repeat",
    "2 Wide Press + 2 Tap Backs"
   ],
   [
    "Build-up",
    "A, then A+B, then A+B+C, adding one move each chorus",
    "Press; Press + Tap; Press + Tap + Shoulder Taps"
   ],
   [
    "Pyramid",
    "4 of A, 2 of A, 1 of A, then the same for B",
    "Narrow Press, then Crunch"
   ],
   [
    "Call and answer",
    "Trainer does 8, the room repeats 8",
    "Echo (N47) with any new move"
   ],
   [
    "Drop combo",
    "Ride the build with no choreo, start the combo at the drop",
    "Mirror Drop (N46) into the combo"
   ],
   [
    "Mirror",
    "The combo on the right side, then the same on the left",
    "Diagonal Press right, Corners, then mirrored"
   ]
  ],
  "patternNote": "Keep a full combo to 16 or 32 counts so it repeats cleanly over a chorus. Count it out loud the first two rounds.",
  "bpmGuide": [
   [
    "50s",
    "In",
    "No combos. Pure resistance, or one slow move at most"
   ],
   [
    "60s",
    "In or Out",
    "Best for combos. Slow, heavy, full-range moves, flows, isolations"
   ],
   [
    "70s",
    "In or Out",
    "Combos with presses, tap backs and core moves at single or double counts"
   ],
   [
    "80s to 100",
    "In or Out",
    "Simple combos: pulses, halftime presses, runs. Fewer moves, longer blocks"
   ],
   [
    "Above 100",
    "In only",
    "No choreo out of the saddle. At sprints, ride the beat with Up-Downs only"
   ]
  ],
  "checklist": [
   "It starts on your LEFT, the riders' right.",
   "Every move has a seated beginner option, and you will say it out loud.",
   "No isolation lasts longer than 8 counts.",
   "No out-of-saddle choreo above 100 BPM.",
   "It fits 16 or 32 counts and lands on the chorus.",
   "You have a muscle cue ready for each move (see Muscle-group cues).",
   "You have practised it on the bike to the actual song."
  ]
 },
 "cueCats": [
  {
   "id": "motivational",
   "name": "Motivational",
   "group": "situation",
   "cues": [
    {
     "t": "You didn't come this far to stop now.",
     "m": true
    },
    {
     "t": "The version of you that shows up today shapes tomorrow.",
     "m": true
    },
    {
     "t": "Every rep you choose to push is a vote for who you're becoming.",
     "m": true
    },
    {
     "t": "You are stronger than the story you tell yourself.",
     "m": true
    },
    {
     "t": "This discomfort is temporary. What you're building is not.",
     "m": true
    },
    {
     "t": "Your body wants to stop. Your mind wants to stop. But you didn't come this far to stop now.",
     "m": true
    },
    {
     "t": "Your legs will quit long before you do. Prove it."
    },
    {
     "t": "The beat isn't slowing down for you. Rise to meet it."
    },
    {
     "t": "Nobody is coming to push this pedal for you. That's the best news you'll hear all day."
    },
    {
     "t": "You've done hard things before. This is just the next one."
    },
    {
     "t": "Strong isn't a feeling. It's a decision you make right now."
    },
    {
     "t": "The burn is the receipt. You're paying for strength."
    },
    {
     "t": "Look how far you've come since the first song."
    },
    {
     "t": "This is the part of the ride that changes you."
    },
    {
     "t": "One more push. Then one more. That's all strength ever is."
    },
    {
     "t": "Show this room what you're made of."
    },
    {
     "t": "Don't count the songs. Make the songs count."
    },
    {
     "t": "You were made for this beat."
    },
    {
     "t": "When it gets heavy, you get heavier."
    },
    {
     "t": "Ride like the best version of you is watching. Because they are."
    },
    {
     "t": "Your effort is louder than the music."
    },
    {
     "t": "Doubt is just a sound. Drown it out with the pedals."
    },
    {
     "t": "This is your hour. Nobody can take it from you."
    },
    {
     "t": "Tired is a signal, not a stop sign."
    },
    {
     "t": "Ten seconds of courage. That's all this chorus asks."
    }
   ]
  },
  {
   "id": "choreo-calls-and-counting",
   "name": "Choreo calls and counting",
   "group": "situation",
   "cues": [
    {
     "t": "Here we go on the left: 4, 3, 2, 1."
    },
    {
     "t": "Watch me for 8, then you've got it."
    },
    {
     "t": "Same move, double time... now."
    },
    {
     "t": "Halftime, slow it down, own every inch."
    },
    {
     "t": "Last 4! 4, 3, 2, 1, and back to the beat."
    },
    {
     "t": "Take it to the outer bars."
    },
    {
     "t": "Hands narrow, elbows in."
    },
    {
     "t": "Hold it, hold it, and release."
    },
    {
     "t": "Every 4... every 2... every single beat."
    },
    {
     "t": "On the drop we press. Wait for it."
    },
    {
     "t": "Same combo, from the top."
    },
    {
     "t": "Right side twice, left side twice."
    },
    {
     "t": "Mirror me. My left is your right."
    },
    {
     "t": "Freeze the upper body. Legs keep moving."
    },
    {
     "t": "Add the tap back... and the press... now put them together."
    },
    {
     "t": "Lose the move? Just ride the beat and jump back in on 1."
    },
    {
     "t": "One more round, make it the cleanest one yet."
    },
    {
     "t": "Choreo off. Hands on, now we ride."
    },
    {
     "t": "Feel where the 1 is: listen for the kick drum."
    },
    {
     "t": "Count it with me out loud: 1, 2, 3, 4!"
    }
   ]
  },
  {
   "id": "posture-and-form",
   "name": "Posture and form",
   "group": "situation",
   "cues": [
    {
     "t": "Core is your anchor. Draw your navel into your spine.",
     "m": true
    },
    {
     "t": "Spine long. Stand tall, proud, like you own this room."
    },
    {
     "t": "Chest open, never collapsed over the bars."
    },
    {
     "t": "Chin up. Eyes forward. Be proud of this ride."
    },
    {
     "t": "Soft elbows. Strong, never locked."
    },
    {
     "t": "Knees track straight forward, like headlights."
    },
    {
     "t": "Shoulders away from your ears."
    },
    {
     "t": "Light hands. The bars are for balance, not for holding you up."
    },
    {
     "t": "Hips stay level. No rocking side to side."
    },
    {
     "t": "Weight in your legs, not your hands."
    },
    {
     "t": "Heels down through the bottom of the stroke."
    },
    {
     "t": "Ankles firm. Toes not pointing."
    },
    {
     "t": "Hips back over the saddle when you stand."
    },
    {
     "t": "Relax your grip. Relax your jaw."
    },
    {
     "t": "Long neck. Don't drop your head."
    },
    {
     "t": "If your hips are bouncing, you need more feel under your legs."
    },
    {
     "t": "Flat back as you hinge."
    },
    {
     "t": "Quiet upper body. Everything happens from the waist down."
    },
    {
     "t": "Squeeze your shoulder blades down, not up."
    },
    {
     "t": "Imagine a string pulling the crown of your head to the ceiling."
    }
   ]
  },
  {
   "id": "breath",
   "name": "Breath",
   "group": "situation",
   "cues": [
    {
     "t": "Ground in through the breath.",
     "m": true
    },
    {
     "t": "Inhale strength, exhale everything else.",
     "m": true
    },
    {
     "t": "Let your breath lead the movement.",
     "m": true
    },
    {
     "t": "If you can breathe, you can go further.",
     "m": true
    },
    {
     "t": "Your breath is your reset button.",
     "m": true
    },
    {
     "t": "Slow the breath, steady the body.",
     "m": true
    },
    {
     "t": "In through the nose for 4, out through the mouth for 4."
    },
    {
     "t": "Breathe out on the push. Breathe in as you rise."
    },
    {
     "t": "Let your exhale be louder than the music."
    },
    {
     "t": "Your lungs are expanding. That's your engine growing."
    },
    {
     "t": "Fill your belly, not just your chest."
    },
    {
     "t": "Breath shifted? Good. That's where fitness is built."
    },
    {
     "t": "Steady oxygen, steady output."
    },
    {
     "t": "Don't hold your breath in the hold. Keep breathing through it."
    },
    {
     "t": "Three deep breaths. Let your heart rate come down."
    },
    {
     "t": "Long exhale. Drop your shoulders with it."
    },
    {
     "t": "Breathe into the burn. Don't fight it."
    },
    {
     "t": "When the breath gets short, slow the mind first."
    }
   ]
  },
  {
   "id": "beginner-inclusion",
   "name": "Beginner inclusion",
   "group": "situation",
   "cues": [
    {
     "t": "First ride? Welcome. Your only job today is to find the beat."
    },
    {
     "t": "Stay seated. Catching the rhythm in the saddle is the win."
    },
    {
     "t": "If you lose the beat, just listen. It always comes back on the 1."
    },
    {
     "t": "You don't have to do the arms. Your legs are already doing amazing work."
    },
    {
     "t": "Take the move smaller. Smaller is still strong."
    },
    {
     "t": "Make it feel lighter if you need to. You're always in control."
    },
    {
     "t": "Watch me for one round. Join the next."
    },
    {
     "t": "No one is watching you. Everyone is in their own ride."
    },
    {
     "t": "If it feels like a lot, that means you're doing it right."
    },
    {
     "t": "Ride for you. Not for the person next to you."
    },
    {
     "t": "Sit down anytime. Seated is never a step back."
    },
    {
     "t": "Beginners, this next song is yours. Stay with me."
    },
    {
     "t": "I see you in the back. You're doing great."
    },
    {
     "t": "It's your first ride and you're still here. That's huge."
    },
    {
     "t": "Option: hands on the bars, ride the beat, skip the move."
    },
    {
     "t": "Can you feel the beat now? That's what this whole class is built on."
    },
    {
     "t": "Every rider in this room started exactly where you are."
    },
    {
     "t": "If the standing part feels wobbly, add a little feel under your legs to steady you."
    },
    {
     "t": "Proud of you for walking through that door today."
    },
    {
     "t": "Next time will feel easier. I promise."
    }
   ]
  },
  {
   "id": "transitions-and-bpm-calls",
   "name": "Transitions and BPM calls",
   "group": "situation",
   "cues": [
    {
     "t": "Okay Chakra, we're flying now. Join me at a 127.",
     "m": true
    },
    {
     "t": "You just finished a 90. That was not easy. Now we ride slower and heavier.",
     "m": true
    },
    {
     "t": "We're in the 60s now. Find it heavy."
    },
    {
     "t": "We're in the 70s. Push with purpose."
    },
    {
     "t": "We're in the 80s. Light enough to move, heavy enough to feel it."
    },
    {
     "t": "We're in the 90s. Out of the saddle, light under the legs."
    },
    {
     "t": "Sprint at 120. Build it, don't blow it."
    },
    {
     "t": "Listen to the kick: 1, 2, 3, 4. That's our pace."
    },
    {
     "t": "The goal for this song is strength. Make every stroke count."
    },
    {
     "t": "The goal for this song is your breath. Find it again."
    },
    {
     "t": "This next song is the one you've been building for."
    },
    {
     "t": "Same energy, different speed. Let's go."
    },
    {
     "t": "Don't stop moving. The next song starts in your legs."
    },
    {
     "t": "Bring it back. Slower beat, heavier road."
    },
    {
     "t": "Take a sip, keep the legs moving, we go in 8."
    },
    {
     "t": "New song, new goal: we're climbing."
    },
    {
     "t": "Here comes the drop. Get ready to stand."
    },
    {
     "t": "Heavier than the last song. Feel the difference."
    },
    {
     "t": "We're halfway. Everything you've got left lives in the second half."
    },
    {
     "t": "Last song. Everything you saved, spend it here."
    }
   ]
  },
  {
   "id": "resistance-by-feel-never-by-number",
   "name": "Resistance by feel (never by number)",
   "group": "situation",
   "cues": [
    {
     "t": "It should be so heavy right now that your breath has shifted.",
     "m": true
    },
    {
     "t": "The number doesn't matter. The feeling does.",
     "m": true
    },
    {
     "t": "Heavy enough that you have to fight for every stroke."
    },
    {
     "t": "Like riding up a hill with someone pushing back."
    },
    {
     "t": "If it feels easy, it's not heavy enough yet."
    },
    {
     "t": "Enough under your legs that your hips stop bouncing."
    },
    {
     "t": "Add until it feels like the road just changed."
    },
    {
     "t": "Like pedalling through wet sand."
    },
    {
     "t": "Heavy, but you can still keep the beat. That's the spot."
    },
    {
     "t": "Take a little off. Find the beat first, then the weight."
    },
    {
     "t": "This is the heaviest it's been all class. Own it."
    },
    {
     "t": "Make it feel like a climb you're proud of."
    }
   ]
  },
  {
   "id": "sprints",
   "name": "Sprints",
   "group": "situation",
   "cues": [
    {
     "t": "Build it seated first. Then we fly."
    },
    {
     "t": "Legs fast, upper body quiet."
    },
    {
     "t": "Enough under you that you're in control, not spinning out."
    },
    {
     "t": "Four up, four down. Smooth on every change."
    },
    {
     "t": "Unleash your legs. Unlock your mind."
    },
    {
     "t": "This is the last song. Thirty seconds out of the saddle. Everything."
    },
    {
     "t": "Chase the beat. Don't let it get away."
    },
    {
     "t": "Your heart is pounding. That's it getting stronger."
    },
    {
     "t": "Ten more seconds. Nobody stops."
    },
    {
     "t": "Stay seated if you need. Speed is speed."
    }
   ]
  },
  {
   "id": "endurance",
   "name": "Endurance",
   "group": "situation",
   "cues": [
    {
     "t": "This is where we build stamina. Stay with it."
    },
    {
     "t": "Lighter under the legs, but not empty."
    },
    {
     "t": "Find a rhythm you can hold for the whole song."
    },
    {
     "t": "Endurance tracks are the hardest. That's why we do them."
    },
    {
     "t": "Your aerobic system is working: steady oxygen, steady output."
    },
    {
     "t": "Settle in. Long road. Strong legs."
    },
    {
     "t": "Every chorus, a little more."
    },
    {
     "t": "Out of the saddle if you've got it, seated if you need it."
    }
   ]
  },
  {
   "id": "magic-moment-starters",
   "name": "Magic moment starters",
   "group": "situation",
   "cues": [
    {
     "t": "During a climb: \"Your legs are burning, but so is everything holding you back...\""
    },
    {
     "t": "Before the drop: \"Fear and doubt are a choice. Right here, right now...\""
    },
    {
     "t": "During recovery: \"The universe gave you a blank canvas...\""
    },
    {
     "t": "End of class: \"You came in today as one version of yourself...\""
    },
    {
     "t": "\"Think of one person who believes in you. Ride this chorus for them.\""
    },
    {
     "t": "\"What is the one thing you've been putting off? Name it. Now ride toward it.\""
    },
    {
     "t": "\"Close your eyes for 4 counts. Notice your heartbeat. That is proof you are alive and fighting.\""
    },
    {
     "t": "\"Somebody in this room is going through something nobody knows about. If that's you, this song is yours.\""
    },
    {
     "t": "\"Remember the first time you thought you couldn't do this? Look at you now.\""
    },
    {
     "t": "\"Your 60,000 thoughts today. How many were kind to you? Make the next one kind.\" (theme from the manual)"
    },
    {
     "t": "\"Honest work doesn't always get seen. It always gets felt.\" (theme from the manual)"
    },
    {
     "t": "\"Dare to dream bigger than this room.\" (theme from the manual)"
    },
    {
     "t": "\"What would you do today if you knew you couldn't fail?\""
    },
    {
     "t": "\"Every drop of sweat is a promise you kept to yourself.\""
    },
    {
     "t": "\"You're not here to be perfect. You're here to show up. And you did.\""
    }
   ]
  },
  {
   "id": "intro-and-welcome",
   "name": "Intro and welcome",
   "group": "situation",
   "cues": [
    {
     "t": "Welcome to Chakra. This is a rhythm ride: we ride to the beat."
    },
    {
     "t": "If you lose the beat, just listen and settle back in."
    },
    {
     "t": "The red lever is yours. I'll tell you how it should feel; you decide where it sits."
    },
    {
     "t": "We'll do some upper-body moves. Here's one now, so nothing surprises you."
    },
    {
     "t": "Whatever you need from today is valid. You showed up. That's what matters."
    },
    {
     "t": "Look around. Everyone here chose to be strong today."
    }
   ]
  },
  {
   "id": "cool-down-and-closing",
   "name": "Cool-down and closing",
   "group": "situation",
   "cues": [
    {
     "t": "Bring it all the way down. Let your heart rate follow."
    },
    {
     "t": "That effort mattered, whether you crushed every sprint or just kept moving."
    },
    {
     "t": "Tell yourself: I did that."
    },
    {
     "t": "Notice how different you feel from when you walked in."
    },
    {
     "t": "Thank you for sharing your energy with this room."
    },
    {
     "t": "Carry this strength out of the studio. You'll need it more out there."
    },
    {
     "t": "First-timers, come find me after. I want to hear how that felt."
    }
   ]
  },
  {
   "id": "chest",
   "name": "Chest",
   "group": "muscle",
   "moves": "Wide Press, Wide Pulse, Wave, Snake, Butterfly, Staggered Press, weights chest press and squeeze.",
   "cues": [
    {
     "t": "Your pecs lower you down and press you back up. That's your chest doing a push-up on the bars.",
     "k": "Technical"
    },
    {
     "t": "Wide hands put the chest in charge. Narrow hands hand it to the triceps.",
     "k": "Technical"
    },
    {
     "t": "That tightness across your chest, open it.",
     "k": "Feel it",
     "m": true
    },
    {
     "t": "Feel the stretch across your chest at the bottom of every press.",
     "k": "Feel it"
    },
    {
     "t": "The burn sits right across the front, from armpit to armpit.",
     "k": "Feel it"
    },
    {
     "t": "Chest to the bars like you mean it.",
     "k": "Drive"
    },
    {
     "t": "Open the heart, press the world away.",
     "k": "Drive"
    },
    {
     "t": "Squeeze the chest at the top. Don't just come up, press up.",
     "k": "Drive"
    },
    {
     "t": "Lead with your heart.",
     "k": "Drive"
    },
    {
     "t": "Every press is your chest getting stronger than yesterday.",
     "k": "Drive"
    }
   ]
  },
  {
   "id": "shoulders",
   "name": "Shoulders",
   "group": "muscle",
   "moves": "Single Arm Press, Punches, Overhead Reach, Around the World, weights presses and raises.",
   "cues": [
    {
     "t": "Your delts hold your upper body steady every time you move off-centre.",
     "k": "Technical"
    },
    {
     "t": "The front of the shoulder lifts; the side of the shoulder spreads you wide.",
     "k": "Technical"
    },
    {
     "t": "Feel it in the round cap at the top of the arm.",
     "k": "Feel it"
    },
    {
     "t": "Shoulders burning? That's them holding your posture for you.",
     "k": "Feel it"
    },
    {
     "t": "Form: Shoulders down, away from the ears. Strong, not shrugged.",
     "k": ""
    },
    {
     "t": "Form:  Between the shoulder blades, squeeze, not shrug.",
     "k": ""
    },
    {
     "t": "Strong shoulders carry heavy days.",
     "k": "Drive"
    },
    {
     "t": "Lift with control. No swinging, no shortcuts.",
     "k": "Drive"
    },
    {
     "t": "Make your shoulders proud of you.",
     "k": "Drive"
    }
   ]
  },
  {
   "id": "triceps",
   "name": "Triceps",
   "group": "muscle",
   "moves": "Narrow Press, Narrow Pulse, Single Arm Sway, Bodyweight Kickback, weights kickbacks and extensions.",
   "cues": [
    {
     "t": "Elbows to ribs and your triceps take the load.",
     "k": "Technical"
    },
    {
     "t": "Your triceps straighten your arm. Every press up is them working.",
     "k": "Technical"
    },
    {
     "t": "Right at the back of the arm, just above the elbow.",
     "k": "Feel it"
    },
    {
     "t": "That shaky feeling at the back of the arm? That's the tricep waking up.",
     "k": "Feel it"
    },
    {
     "t": "Form: Elbows point back, not out.",
     "k": ""
    },
    {
     "t": "Form: Full extension, then soft. Never lock the elbow.",
     "k": ""
    },
    {
     "t": "Squeeze the back of the arm like you're cracking a walnut.",
     "k": "Drive"
    },
    {
     "t": "Ten more. Your triceps are tougher than they're telling you.",
     "k": "Drive"
    },
    {
     "t": "Sculpt it. Slow down. Make it count.",
     "k": "Drive"
    }
   ]
  },
  {
   "id": "biceps-and-forearms",
   "name": "Biceps and forearms",
   "group": "muscle",
   "moves": "Mostly the weights track: curls, hammer curls, reverse curls, side curls.",
   "cues": [
    {
     "t": "Your bicep bends the elbow. Keep it pinned so the bicep does all the work.",
     "k": "Technical"
    },
    {
     "t": "Palms facing in: the hammer curl brings in the forearm.",
     "k": "Technical"
    },
    {
     "t": "Feel the front of the arm fill up.",
     "k": "Feel it"
    },
    {
     "t": "The forearm burning? Grip lighter, keep the wrist straight.",
     "k": "Feel it"
    },
    {
     "t": "Form:  Elbows pinned to ribs. Full extension at the bottom. No swinging.",
     "k": ""
    },
    {
     "t": "Form: Slow on the way down. That's where strength is built.",
     "k": ""
    },
    {
     "t": "Curl it like you're lifting something that matters.",
     "k": "Drive"
    },
    {
     "t": "Your arms carry everything for you all day. Give them this.",
     "k": "Drive"
    }
   ]
  },
  {
   "id": "back-and-lats",
   "name": "Back and lats",
   "group": "muscle",
   "moves": "Row on the Bars, Lat Pull-Down, Tap Back Hold, Butterfly, weights rows and face pulls.",
   "cues": [
    {
     "t": "Your lats are the biggest muscles in your upper body. They connect your arms to your core.",
     "k": "Technical"
    },
    {
     "t": "Pull with the elbows, not the hands. That's your back doing the work.",
     "k": "Technical"
    },
    {
     "t": "Through the lats: back engaged, not slack.",
     "k": "Feel it",
     "m": true
    },
    {
     "t": "Feel it under your armpits and wrapping around your ribs.",
     "k": "Feel it"
    },
    {
     "t": "Squeeze between the shoulder blades like you're holding a pencil there.",
     "k": "Feel it"
    },
    {
     "t": "Form: Flat back. Hinge from the hips.",
     "k": ""
    },
    {
     "t": "Form: Proud chest, even when you lean forward.",
     "k": ""
    },
    {
     "t": "Strong back, strong posture, strong life.",
     "k": "Drive"
    },
    {
     "t": "Pull your heart forward, pull your shoulders back.",
     "k": "Drive"
    }
   ]
  },
  {
   "id": "core-and-obliques",
   "name": "Core and obliques",
   "group": "muscle",
   "moves": "Crunch, Oblique Crunch, Sways, Diagonal Press, Corners, Wood Chop, Shoulder Taps, Side Hover. Outer bars fire the obliques; inner bars fire the deep core.",
   "cues": [
    {
     "t": "Core is your anchor. Draw your navel into your spine.",
     "k": "Technical",
     "m": true
    },
    {
     "t": "Strong core equals smoother cadence.",
     "k": "Technical",
     "m": true
    },
    {
     "t": "Your obliques are fired up. Control the sway.",
     "k": "Technical",
     "m": true
    },
    {
     "t": "Hands wide: your obliques fire harder. Hands narrow: your deep abs take over.",
     "k": "Technical"
    },
    {
     "t": "Every time you stay still while your legs fly, that's your core.",
     "k": "Technical"
    },
    {
     "t": "Right into the lower abs: core is on.",
     "k": "Feel it",
     "m": true
    },
    {
     "t": "Feel the sides of your waist working like a corset.",
     "k": "Feel it"
    },
    {
     "t": "Feel the resistance travel up through your core.",
     "k": "Feel it",
     "m": true
    },
    {
     "t": "Extract energy from your core.",
     "k": "Drive",
     "m": true
    },
    {
     "t": "Zip it up. Everything starts from the centre.",
     "k": "Drive"
    },
    {
     "t": "Your core is the reason you don't bounce. Use it.",
     "k": "Drive"
    },
    {
     "t": "Twist through the waist, not the shoulders.",
     "k": "Drive"
    }
   ]
  },
  {
   "id": "glutes",
   "name": "Glutes",
   "group": "muscle",
   "moves": "Tap Backs and every variation, Standing Climb, Hover, Climb Attack.",
   "cues": [
    {
     "t": "Your glutes fire up out of the saddle. This is your powerhouse.",
     "k": "Technical",
     "m": true
    },
    {
     "t": "Hips back over the saddle switches your glutes on.",
     "k": "Technical"
    },
    {
     "t": "Feel it in the back pocket.",
     "k": "Feel it"
    },
    {
     "t": "Glutes are firing. This is your powerhouse.",
     "k": "Feel it",
     "m": true
    },
    {
     "t": "Form: Sit back, don't drop down.",
     "k": ""
    },
    {
     "t": "Squeeze at the top of every tap back.",
     "k": "Drive"
    },
    {
     "t": "Drive the pedal down from your glutes, not your knees.",
     "k": "Drive"
    },
    {
     "t": "Biggest muscle in the body. Use it.",
     "k": "Drive"
    }
   ]
  },
  {
   "id": "quads",
   "name": "Quads",
   "group": "muscle",
   "moves": "Isolations, Hover, Seated and Standing Climbs, Slow Lift, every heavy resistance song.",
   "cues": [
    {
     "t": "Drive through your quads. Power each stroke.",
     "k": "Technical",
     "m": true
    },
    {
     "t": "Feel your quads loading with every push.",
     "k": "Technical",
     "m": true
    },
    {
     "t": "Isolations are pure quad strength. The upper body is out of the conversation.",
     "k": "Technical"
    },
    {
     "t": "Feel it in the front of your thighs.",
     "k": "Feel it",
     "m": true
    },
    {
     "t": "That fire just above the knee? That's your quad working hardest.",
     "k": "Feel it"
    },
    {
     "t": "That burn in your legs? That's change happening.",
     "k": "Feel it",
     "m": true
    },
    {
     "t": "Push the pedal through the floor.",
     "k": "Drive"
    },
    {
     "t": "Heavy legs, strong legs.",
     "k": "Drive"
    },
    {
     "t": "Your quads are writing your strength story. Make it a long one.",
     "k": "Drive"
    }
   ]
  },
  {
   "id": "hamstrings",
   "name": "Hamstrings",
   "group": "muscle",
   "moves": "Pedal Pull Drill, Tap Back Hold, every seated climb.",
   "cues": [
    {
     "t": "Activate your hamstrings to pull the pedal up. Push AND pull.",
     "k": "Technical",
     "m": true
    },
    {
     "t": "Your hamstrings are pulling the pedal up.",
     "k": "Technical",
     "m": true
    },
    {
     "t": "Feel it at the back of the thigh as your foot comes up and over.",
     "k": "Feel it"
    },
    {
     "t": "Form: Drop the heel at the bottom, then sweep it back.",
     "k": ""
    },
    {
     "t": "Scrape the mud off your shoe on every stroke.",
     "k": "Drive"
    },
    {
     "t": "Two engines in each leg. Use both.",
     "k": "Drive"
    }
   ]
  },
  {
   "id": "calves",
   "name": "Calves",
   "group": "muscle",
   "moves": "Run, Standing Climb, Up-Downs.",
   "cues": [
    {
     "t": "Your calves stabilise every rotation. Ankles firm and strong.",
     "k": "Technical",
     "m": true
    },
    {
     "t": "Your calves are anchoring every rotation.",
     "k": "Technical",
     "m": true
    },
    {
     "t": "Feel the bottom of your legs working to keep you steady.",
     "k": "Feel it"
    },
    {
     "t": "Form: Flat foot. Don't point the toes.",
     "k": ""
    },
    {
     "t": "Strong ankles, strong ride.",
     "k": "Drive"
    }
   ]
  },
  {
   "id": "hip-flexors",
   "name": "Hip flexors",
   "group": "muscle",
   "moves": "Seated Knee-Drive Crunch, Pedal Pull Drill, sprints.",
   "cues": [
    {
     "t": "Your hip flexors lift the knee to the top of every stroke.",
     "k": "Technical"
    },
    {
     "t": "Deep in the hip flexor: release and push.",
     "k": "Feel it",
     "m": true
    },
    {
     "t": "Feel it right in the crease where your leg meets your hip.",
     "k": "Feel it"
    },
    {
     "t": "Form: Drive the knee up to the bars on every stroke.",
     "k": ""
    },
    {
     "t": "Lift the knee, own the stroke.",
     "k": "Drive"
    }
   ]
  },
  {
   "id": "heart-and-lungs",
   "name": "Heart and lungs",
   "group": "muscle",
   "moves": "",
   "cues": [
    {
     "t": "You're working your aerobic system: steady oxygen, steady output.",
     "k": "Technical",
     "m": true
    },
    {
     "t": "This climb builds muscular endurance: slow, controlled, powerful.",
     "k": "Technical",
     "m": true
    },
    {
     "t": "Your lungs are expanding, screaming for oxygen. This is where we improve your cardiovascular system.",
     "k": "Feel it",
     "m": true
    },
    {
     "t": "Feel your heart pounding. That's it learning to work less hard next time.",
     "k": "Feel it"
    },
    {
     "t": "Feel the burn? That's your body adapting to go further next time.",
     "k": "Drive",
     "m": true
    }
   ]
  }
 ],
 "weights": [
  {
   "id": "X01",
   "group": "Biceps and forearms",
   "name": "Bicep Curls",
   "source": "Manual",
   "how": "Palms up, curl both weights to the shoulders, lower fully.",
   "form": "Elbows pinned to ribs. Full extension at the bottom. No swinging.",
   "tags": [
    "Biceps"
   ]
  },
  {
   "id": "X02",
   "group": "Biceps and forearms",
   "name": "Hammer Curls",
   "source": "Manual",
   "how": "Palms facing each other, curl up and down.",
   "form": "No wrist bending. Elbows to ribs.",
   "tags": [
    "Biceps"
   ]
  },
  {
   "id": "X03",
   "group": "Biceps and forearms",
   "name": "Reverse Curls",
   "source": "Manual",
   "how": "Palms down, curl to 90 degrees.",
   "form": "Lift to 90 only. Neutral wrists. Control the lowering.",
   "tags": [
    "Biceps"
   ]
  },
  {
   "id": "X04",
   "group": "Biceps and forearms",
   "name": "Side / Wide Curls",
   "source": "Manual",
   "how": "Elbows slightly out from the torso, curl toward the shoulders.",
   "form": "No shrugging.",
   "tags": [
    "Biceps"
   ]
  },
  {
   "id": "X05",
   "group": "Biceps and forearms",
   "name": "Alternating Curls",
   "source": "New",
   "how": "Curl right, lower, curl left.",
   "form": "Torso stays still. Don't rock.",
   "tags": [
    "Biceps"
   ]
  },
  {
   "id": "X06",
   "group": "Biceps and forearms",
   "name": "Zottman Curl",
   "source": "New",
   "how": "Curl up palms up, rotate palms down at the top, lower slowly.",
   "form": "Slow on the way down. Wrists neutral.",
   "tags": [
    "Biceps"
   ]
  },
  {
   "id": "X07",
   "group": "Biceps and forearms",
   "name": "21s",
   "source": "New",
   "how": "7 reps bottom half, 7 top half, 7 full range.",
   "form": "Elbows fixed the whole set.",
   "tags": [
    "Biceps"
   ]
  },
  {
   "id": "X08",
   "group": "Biceps and forearms",
   "name": "Curl Pulse",
   "source": "New",
   "how": "Hold at 90 degrees and pulse a few centimetres on each beat.",
   "form": "Stay at the hardest range. No bouncing.",
   "tags": [
    "Biceps"
   ]
  },
  {
   "id": "X09",
   "group": "Biceps and forearms",
   "name": "Isometric Curl Hold",
   "source": "New",
   "how": "Hold both weights at 90 degrees for 8 to 16 counts.",
   "form": "Keep breathing. Shoulders down.",
   "tags": [
    "Biceps"
   ]
  },
  {
   "id": "X10",
   "group": "Shoulders",
   "name": "Shoulder Press",
   "source": "Manual",
   "how": "From shoulder height, press straight up.",
   "form": "Knuckles to the ceiling. Don't lock out. Don't arch the lower back.",
   "tags": [
    "Shoulders"
   ]
  },
  {
   "id": "X11",
   "group": "Shoulders",
   "name": "Front Raises",
   "source": "Manual",
   "how": "Lift straight arms forward to shoulder height.",
   "form": "Shoulder height only. Soft elbows. Controlled lowering.",
   "tags": [
    "Shoulders"
   ]
  },
  {
   "id": "X12",
   "group": "Shoulders",
   "name": "Lateral Raises",
   "source": "Manual",
   "how": "Lift arms out to the sides to shoulder height.",
   "form": "Lead with the elbows, not the wrists.",
   "tags": [
    "Shoulders",
    "Back"
   ]
  },
  {
   "id": "X13",
   "group": "Shoulders",
   "name": "Arnold Press",
   "source": "Manual",
   "how": "Start palms facing you, rotate palms out as you press up, reverse down.",
   "form": "Controlled throughout.",
   "tags": [
    "Shoulders"
   ]
  },
  {
   "id": "X14",
   "group": "Shoulders",
   "name": "Face Pull",
   "source": "Manual",
   "how": "Arms forward at shoulder height, pull elbows back toward the ears.",
   "form": "Squeeze the shoulder blades. Don't round the chest.",
   "tags": [
    "Shoulders"
   ]
  },
  {
   "id": "X15",
   "group": "Shoulders",
   "name": "Rear Delt Fly",
   "source": "New",
   "how": "Hinge forward slightly, open the arms out to the sides, soft elbows.",
   "form": "Flat back. Squeeze between the shoulder blades.",
   "tags": [
    "Shoulders"
   ]
  },
  {
   "id": "X16",
   "group": "Shoulders",
   "name": "Y Raise",
   "source": "New",
   "how": "Lift the arms up and out into a Y shape, thumbs up.",
   "form": "Shoulders away from ears. Light weight.",
   "tags": [
    "Shoulders"
   ]
  },
  {
   "id": "X17",
   "group": "Shoulders",
   "name": "Halo",
   "source": "New",
   "how": "Hold one weight with both hands and circle it around the head.",
   "form": "Core tight. Slow circles. Switch direction.",
   "tags": [
    "Shoulders"
   ]
  },
  {
   "id": "X18",
   "group": "Shoulders",
   "name": "Overhead Press Pulse",
   "source": "New",
   "how": "Press up, then pulse in the top third.",
   "form": "Don't lock the elbows. Ribs down.",
   "tags": [
    "Shoulders"
   ]
  },
  {
   "id": "X19",
   "group": "Shoulders",
   "name": "Front Raise Hold",
   "source": "New",
   "how": "Hold arms straight at shoulder height for 8 counts.",
   "form": "Keep breathing. No leaning back.",
   "tags": [
    "Shoulders"
   ]
  },
  {
   "id": "X20",
   "group": "Triceps",
   "name": "Tricep Kickbacks",
   "source": "Manual",
   "how": "Hinge forward, elbows high by the ribs, straighten the arms back.",
   "form": "Elbows fixed to ribs. Extend fully back.",
   "tags": [
    "Triceps",
    "Back"
   ]
  },
  {
   "id": "X21",
   "group": "Triceps",
   "name": "Overhead Extensions",
   "source": "Manual",
   "how": "One weight held overhead in both hands, lower behind the head, press up.",
   "form": "Elbows close to the head. Avoid flaring. Control the drop.",
   "tags": [
    "Triceps"
   ]
  },
  {
   "id": "X22",
   "group": "Triceps",
   "name": "Close-Grip Press",
   "source": "Manual",
   "how": "Weights pressed together in front of the chest, press up and down.",
   "form": "Straight up and down. Elbows tucked.",
   "tags": [
    "Triceps"
   ]
  },
  {
   "id": "X23",
   "group": "Triceps",
   "name": "Single-Arm Overhead Extension",
   "source": "New",
   "how": "One arm overhead, lower the weight behind the head, extend.",
   "form": "Support the working elbow with the other hand.",
   "tags": [
    "Triceps"
   ]
  },
  {
   "id": "X24",
   "group": "Triceps",
   "name": "Kickback Pulse",
   "source": "New",
   "how": "Hold the kickback at full extension and pulse.",
   "form": "Stay at the top. No swinging.",
   "tags": [
    "Triceps",
    "Back"
   ]
  },
  {
   "id": "X25",
   "group": "Triceps",
   "name": "Tricep Hold",
   "source": "New",
   "how": "Hold the kickback at full extension for 8 counts.",
   "form": "Squeeze the back of the arm. Keep breathing.",
   "tags": [
    "Triceps"
   ]
  },
  {
   "id": "X26",
   "group": "Chest",
   "name": "Punches / Chest Press",
   "source": "Manual",
   "how": "Press the weights straight forward from the chest, return.",
   "form": "Control the return. Don't round shoulders or hyperextend elbows.",
   "tags": [
    "Chest"
   ]
  },
  {
   "id": "X27",
   "group": "Chest",
   "name": "Isometric Chest Squeeze",
   "source": "Manual",
   "how": "Press the weights together in front of the chest and hold.",
   "form": "Elbows out. Hold tension. Keep breathing.",
   "tags": [
    "Chest"
   ]
  },
  {
   "id": "X28",
   "group": "Chest",
   "name": "Chest Fly (Pec Deck)",
   "source": "New",
   "how": "Elbows bent at shoulder height, open wide and close the forearms together in front.",
   "form": "Squeeze the chest as they close. Shoulders down.",
   "tags": [
    "Chest"
   ]
  },
  {
   "id": "X29",
   "group": "Chest",
   "name": "Uppercuts",
   "source": "New",
   "how": "Alternate short uppercuts from the hip to chin height.",
   "form": "Rotate slightly through the ribs. Soft elbows.",
   "tags": [
    "Chest"
   ]
  },
  {
   "id": "X30",
   "group": "Chest",
   "name": "Cross Punches",
   "source": "New",
   "how": "Punch across the body to the opposite side, alternating.",
   "form": "Rotate through the waist. Hips stay still.",
   "tags": [
    "Chest"
   ]
  },
  {
   "id": "X31",
   "group": "Back",
   "name": "Bent-Over Rows",
   "source": "Manual",
   "how": "Hinge forward, pull the elbows back past the ribs.",
   "form": "Flat back. Hinge from hips. Pull elbows back, not up.",
   "tags": [
    "Back"
   ]
  },
  {
   "id": "X32",
   "group": "Back",
   "name": "Upright Rows",
   "source": "Manual",
   "how": "Pull the weights up the front of the body to chest height.",
   "form": "Elbows higher than wrists. Controlled.",
   "tags": [
    "Back"
   ]
  },
  {
   "id": "X33",
   "group": "Back",
   "name": "Single-Arm Row",
   "source": "New",
   "how": "One hand on the bar, row with the other arm.",
   "form": "Don't twist the torso. Squeeze the shoulder blade.",
   "tags": [
    "Back"
   ]
  },
  {
   "id": "X34",
   "group": "Back",
   "name": "Reverse Fly Pulse",
   "source": "New",
   "how": "In the rear fly top position, pulse.",
   "form": "Shoulders down. Small range.",
   "tags": [
    "Back"
   ]
  },
  {
   "id": "X35",
   "group": "Back",
   "name": "Seated Pullover",
   "source": "New",
   "how": "One weight held in both hands overhead, lower slightly behind the head with long arms, pull back over.",
   "form": "Ribs down. Small range. Core tight.",
   "tags": [
    "Back"
   ]
  },
  {
   "id": "X36",
   "group": "Core (seated)",
   "name": "Weighted Twist",
   "source": "New",
   "how": "One weight at the chest, rotate right and left.",
   "form": "Rotate from the ribs. Hips stay square.",
   "tags": [
    "Core"
   ]
  },
  {
   "id": "X37",
   "group": "Core (seated)",
   "name": "Overhead Side Bend",
   "source": "New",
   "how": "Arms overhead with one weight, lean right then left.",
   "form": "Long spine. Small, controlled lean.",
   "tags": [
    "Core"
   ]
  }
 ],
 "weightsGuide": {
  "intro": "One weights track goes in the middle of every ride (song 7 or 8 in the manual's blueprints). It runs on a 60 to 70 BPM song, legs pedalling lightly in the saddle, and moves through 3 to 5 exercises for about 3.5 to 4.5 minutes.",
  "rules": "Neutral spine always. No shrugging. On single-arm moves, keep the torso stable and don't twist hard. Slow and controlled beats fast, every time.",
  "about": "There are 37 exercises here: the manual's 16 plus 21 new ones. All are done seated on the bike with light dumbbells (about 0.5 to 2 kg), legs pedalling lightly on the beat. Weights are seated only. That is the Chakra rule, because a dropped weight or a lost balance on a moving bike is a real risk.",
  "tempo": [
   [
    "Single time",
    "1 up, 1 down",
    "Warming into an exercise; light, quick moves such as punches"
   ],
   [
    "Tempo",
    "2 up, 2 down",
    "The default for curls, presses and rows"
   ],
   [
    "Slow tempo",
    "4 up, 4 down or 2 up, 4 down",
    "Building control; slow lowering builds strength"
   ],
   [
    "Pulses",
    "1 pulse per count at the hardest point",
    "Burnout at the end of an exercise. No bouncing"
   ],
   [
    "Isometric hold",
    "8 to 16 counts",
    "A finisher. Hold under tension and keep breathing"
   ],
   [
    "Ladder",
    "8 slow, 8 tempo, 8 singles",
    "One exercise that speeds up across a chorus"
   ]
  ],
  "steps": [
   "Pick one muscle focus (arms, shoulders, chest and back) or a full upper-body sweep.",
   "Open with the biggest, easiest exercise on tempo, so beginners find the rhythm.",
   "Change exercise every 16 or 32 counts, on the start of a musical phrase.",
   "Finish each block with pulses or a hold, then shake out for 4 counts.",
   "Pair push and pull: a press, then a row.",
   "Tell riders the muscle and the feeling on every change (see Muscle-group cues).",
   "Beginners: no weights, or the same moves with empty hands. Injured shoulders skip the track and just ride."
  ],
  "sampleNote": "Sample tracks. Numbers in brackets are counts. Each sequence is about 145 counts, roughly 2.3 minutes at 64 BPM, so run it twice for a full song:",
  "samples": [
   {
    "id": "W1",
    "name": "Arms Starter",
    "level": "Beginner",
    "items": [
     {
      "text": "Bicep Curls tempo",
      "counts": 32
     },
     {
      "text": "Tricep Kickbacks tempo",
      "counts": 32
     },
     {
      "text": "Hammer Curls tempo",
      "counts": 32
     },
     {
      "text": "Overhead Extensions tempo",
      "counts": 32
     },
     {
      "text": "Curl Hold",
      "counts": 16
     }
    ]
   },
   {
    "id": "W2",
    "name": "Shoulder Sculpt",
    "level": "Intermediate",
    "items": [
     {
      "text": "Shoulder Press tempo",
      "counts": 32
     },
     {
      "text": "Lateral Raises slow",
      "counts": 32
     },
     {
      "text": "Front Raises tempo",
      "counts": 32
     },
     {
      "text": "Arnold Press slow",
      "counts": 32
     },
     {
      "text": "Overhead Press Pulse",
      "counts": 16
     },
     {
      "text": "Front Raise Hold",
      "counts": 8
     }
    ]
   },
   {
    "id": "W3",
    "name": "Push and Pull",
    "level": "Intermediate",
    "items": [
     {
      "text": "Chest Press singles",
      "counts": 32
     },
     {
      "text": "Bent-Over Rows tempo",
      "counts": 32
     },
     {
      "text": "Chest Fly tempo",
      "counts": 32
     },
     {
      "text": "Rear Delt Fly tempo",
      "counts": 32
     },
     {
      "text": "Isometric Chest Squeeze",
      "counts": 16
     }
    ]
   },
   {
    "id": "W4",
    "name": "Burnout Ladder",
    "level": "Advanced",
    "items": [
     {
      "text": "Bicep Curls ladder",
      "counts": 24
     },
     {
      "text": "21s",
      "counts": 42
     },
     {
      "text": "Kickbacks ladder",
      "counts": 24
     },
     {
      "text": "Kickback Pulse",
      "counts": 16
     },
     {
      "text": "Upright Rows tempo",
      "counts": 32
     },
     {
      "text": "Tricep Hold",
      "counts": 8
     }
    ]
   },
   {
    "id": "W5",
    "name": "Fight Club",
    "level": "All levels",
    "items": [
     {
      "text": "Punches singles",
      "counts": 32
     },
     {
      "text": "Cross Punches",
      "counts": 32
     },
     {
      "text": "Uppercuts",
      "counts": 32
     },
     {
      "text": "Weighted Twist",
      "counts": 32
     },
     {
      "text": "Punches double time to finish",
      "counts": 16
     }
    ]
   },
   {
    "id": "W6",
    "name": "Posture Reset",
    "level": "Beginner",
    "items": [
     {
      "text": "Face Pulls tempo",
      "counts": 32
     },
     {
      "text": "Rear Delt Fly slow",
      "counts": 32
     },
     {
      "text": "Y Raise tempo",
      "counts": 32
     },
     {
      "text": "Single-Arm Row each side",
      "counts": 32
     },
     {
      "text": "Halo",
      "counts": 16
     }
    ]
   }
  ]
 },
 "anims": {
  "F01": {
   "v": "S",
   "frames": [
    {
     "h": "stand",
     "lean": 28,
     "b": 1
    },
    {
     "h": "back",
     "lean": 52,
     "b": 1
    }
   ]
  },
  "F02": {
   "v": "F",
   "frames": [
    {
     "h": "seat",
     "low": 0.1,
     "b": 1
    },
    {
     "h": "seat",
     "low": 0.72,
     "b": 1
    }
   ]
  },
  "F03": {
   "v": "F",
   "bpm": 84,
   "frames": [
    {
     "low": 0.62,
     "b": 0.5
    },
    {
     "low": 0.52,
     "b": 0.5
    }
   ]
  },
  "F04": {
   "v": "S",
   "frames": [
    {
     "h": "seat",
     "lean": 34,
     "hn": "i",
     "hf": "i",
     "b": 1
    },
    {
     "h": "seat",
     "lean": 66,
     "curve": 0.5,
     "hn": "i",
     "hf": "i",
     "b": 1
    }
   ]
  },
  "F05": {
   "v": "F",
   "frames": [
    {
     "low": 0.1,
     "b": 1
    },
    {
     "low": 0.68,
     "tilt": 14,
     "x": 6,
     "b": 1
    },
    {
     "low": 0.1,
     "b": 1
    },
    {
     "low": 0.68,
     "tilt": 14,
     "x": 6,
     "b": 1
    },
    {
     "low": 0.1,
     "b": 1
    },
    {
     "low": 0.68,
     "tilt": -14,
     "x": -6,
     "b": 1
    },
    {
     "low": 0.1,
     "b": 1
    },
    {
     "low": 0.68,
     "tilt": -14,
     "x": -6,
     "b": 1
    }
   ]
  },
  "F06": {
   "v": "F",
   "frames": [
    {
     "low": 0.15,
     "b": 1
    },
    {
     "low": 0.15,
     "R": "shL",
     "b": 1
    },
    {
     "low": 0.15,
     "b": 1
    },
    {
     "low": 0.15,
     "L": "shR",
     "b": 1
    }
   ]
  },
  "F07": {
   "v": "F",
   "frames": [
    {
     "low": 0.2,
     "tilt": 16,
     "x": 3,
     "b": 1
    },
    {
     "low": 0.2,
     "tilt": -16,
     "x": -3,
     "b": 1
    }
   ]
  },
  "F08": {
   "v": "F",
   "frames": [
    {
     "low": 0.15,
     "b": 1
    },
    {
     "low": 0.15,
     "tilt": 12,
     "R": [
      26,
      34
     ],
     "b": 1
    },
    {
     "low": 0.15,
     "b": 1
    },
    {
     "low": 0.15,
     "tilt": -12,
     "L": [
      -26,
      34
     ],
     "b": 1
    }
   ]
  },
  "F09": {
   "v": "F",
   "frames": [
    {
     "low": 0.65,
     "tilt": 16,
     "x": 6,
     "b": 1
    },
    {
     "low": 0.75,
     "b": 1
    },
    {
     "low": 0.65,
     "tilt": -16,
     "x": -6,
     "b": 1
    },
    {
     "low": 0.1,
     "b": 1
    }
   ]
  },
  "F10": {
   "v": "F",
   "frames": [
    {
     "low": 0.05,
     "tw": -0.4,
     "R": [
      -40,
      -34
     ],
     "b": 1
    },
    {
     "low": 0.2,
     "tw": 0.4,
     "tilt": 8,
     "R": [
      24,
      46
     ],
     "b": 1
    }
   ]
  },
  "F11": {
   "v": "S",
   "frames": [
    {
     "h": "seat",
     "lean": 30,
     "b": 1
    },
    {
     "h": "seat",
     "lean": 68,
     "curve": 0.4,
     "b": 1
    },
    {
     "h": "seat",
     "lean": 48,
     "curve": -0.6,
     "hx": 6,
     "b": 1
    },
    {
     "h": "seat",
     "lean": 30,
     "b": 1
    }
   ]
  },
  "F12": {
   "v": "F",
   "frames": [
    {
     "low": 0.7,
     "tilt": 14,
     "x": 5,
     "b": 1
    },
    {
     "low": 0.7,
     "tilt": -14,
     "x": -5,
     "b": 1
    },
    {
     "low": 0.05,
     "tilt": 12,
     "x": 5,
     "b": 1
    },
    {
     "low": 0.05,
     "tilt": -12,
     "x": -5,
     "b": 1
    }
   ]
  },
  "F13": {
   "v": "F",
   "frames": [
    {
     "low": 0.3,
     "tilt": 16,
     "x": 7,
     "b": 1
    },
    {
     "low": 0.75,
     "b": 1
    },
    {
     "low": 0.3,
     "tilt": -16,
     "x": -7,
     "b": 1
    },
    {
     "low": 0,
     "b": 1
    }
   ]
  },
  "F14": {
   "v": "S",
   "frames": [
    {
     "h": "hover",
     "lean": 36,
     "hn": "i",
     "hf": "i",
     "b": 8
    }
   ]
  },
  "N01": {
   "v": "F",
   "frames": [
    {
     "h": "seat",
     "low": 0.1,
     "L": "thigh",
     "tilt": 6,
     "b": 1
    },
    {
     "h": "seat",
     "low": 0.66,
     "L": "thigh",
     "tilt": 6,
     "b": 1
    }
   ]
  },
  "N02": {
   "v": "F",
   "frames": [
    {
     "h": "seat",
     "low": 0.1,
     "R": "i",
     "tilt": -6,
     "b": 1
    },
    {
     "h": "seat",
     "low": 0.66,
     "R": "i",
     "tilt": -6,
     "b": 1
    }
   ]
  },
  "N03": {
   "v": "F",
   "frames": [
    {
     "low": 0.1,
     "b": 1
    },
    {
     "low": 0.72,
     "b": 1
    },
    {
     "low": 0.72,
     "b": 6
    }
   ]
  },
  "N04": {
   "v": "F",
   "bpm": 72,
   "frames": [
    {
     "h": "seat",
     "low": 0.1,
     "b": 0.5
    },
    {
     "h": "seat",
     "low": 0.4,
     "b": 0.5
    }
   ]
  },
  "N05": {
   "v": "F",
   "bpm": 88,
   "frames": [
    {
     "h": "seat",
     "low": 0.1,
     "b": 2
    },
    {
     "h": "seat",
     "low": 0.72,
     "b": 2
    }
   ]
  },
  "N06": {
   "v": "S",
   "bpm": 86,
   "frames": [
    {
     "h": "seat",
     "lean": 62,
     "curve": 0.4,
     "hn": "i",
     "hf": "i",
     "b": 0.5
    },
    {
     "h": "seat",
     "lean": 55,
     "curve": 0.3,
     "hn": "i",
     "hf": "i",
     "b": 0.5
    }
   ]
  },
  "N07": {
   "v": "F",
   "frames": [
    {
     "low": 0.66,
     "tilt": 14,
     "x": 6,
     "b": 1
    },
    {
     "low": 0.1,
     "b": 1
    },
    {
     "low": 0.72,
     "b": 1
    },
    {
     "low": 0.1,
     "b": 1
    },
    {
     "low": 0.66,
     "tilt": -14,
     "x": -6,
     "b": 1
    },
    {
     "low": 0.1,
     "b": 1
    }
   ]
  },
  "N08": {
   "v": "S",
   "frames": [
    {
     "h": "seat",
     "lean": 58,
     "b": 1
    },
    {
     "h": "seat",
     "lean": 22,
     "curve": -0.3,
     "b": 1
    }
   ]
  },
  "N09": {
   "v": "S",
   "frames": [
    {
     "h": "seat",
     "lean": 34,
     "hn": "i",
     "hf": "i",
     "b": 1
    },
    {
     "h": "seat",
     "lean": 54,
     "curve": 1,
     "hn": "i",
     "hf": "i",
     "b": 1
    }
   ]
  },
  "N10": {
   "v": "F",
   "frames": [
    {
     "low": 0.1,
     "b": 1
    },
    {
     "low": 0.35,
     "tilt": 22,
     "x": 4,
     "b": 1
    },
    {
     "low": 0.1,
     "b": 1
    },
    {
     "low": 0.35,
     "tilt": -22,
     "x": -4,
     "b": 1
    }
   ]
  },
  "N11": {
   "v": "S",
   "frames": [
    {
     "h": "seat",
     "lean": 30,
     "hn": "i",
     "hf": "i",
     "b": 1
    },
    {
     "h": "seat",
     "lean": 62,
     "curve": 1,
     "hn": "i",
     "hf": "i",
     "b": 1
    }
   ]
  },
  "N12": {
   "v": "S",
   "frames": [
    {
     "h": "seat",
     "lean": 44,
     "curve": 1,
     "hn": "i",
     "hf": "i",
     "b": 2
    },
    {
     "h": "seat",
     "lean": 44,
     "curve": -0.8,
     "hn": "i",
     "hf": "i",
     "b": 2
    }
   ]
  },
  "N13": {
   "v": "F",
   "frames": [
    {
     "h": "hover",
     "low": 0.3,
     "x": 10,
     "b": 1
    },
    {
     "h": "hover",
     "low": 0.3,
     "x": -10,
     "b": 1
    }
   ]
  },
  "N14": {
   "v": "S",
   "frames": [
    {
     "h": "hover",
     "lean": 40,
     "hn": "i",
     "hf": "i",
     "b": 8
    }
   ]
  },
  "N15": {
   "v": "S",
   "frames": [
    {
     "h": "back",
     "lean": 52,
     "b": 0.5
    },
    {
     "h": "half",
     "lean": 44,
     "b": 0.5
    },
    {
     "h": "back",
     "lean": 52,
     "b": 0.5
    },
    {
     "h": "stand",
     "lean": 28,
     "b": 0.5
    }
   ]
  },
  "N16": {
   "v": "S",
   "frames": [
    {
     "h": "stand",
     "lean": 28,
     "b": 1
    },
    {
     "h": "back",
     "lean": 52,
     "b": 1
    },
    {
     "h": "back",
     "lean": 52,
     "b": 6
    }
   ]
  },
  "N17": {
   "v": "F",
   "frames": [
    {
     "h": "stand",
     "low": 0.2,
     "b": 1
    },
    {
     "h": "back",
     "low": 0.45,
     "x": 12,
     "tilt": -4,
     "b": 1
    },
    {
     "h": "stand",
     "low": 0.2,
     "b": 1
    },
    {
     "h": "back",
     "low": 0.45,
     "x": -12,
     "tilt": 4,
     "b": 1
    }
   ]
  },
  "N18": {
   "v": "S",
   "frames": [
    {
     "h": "seat",
     "lean": 34,
     "b": 2
    },
    {
     "h": "half",
     "lean": 36,
     "b": 2
    },
    {
     "h": "stand",
     "lean": 30,
     "b": 2
    },
    {
     "h": "seat",
     "lean": 34,
     "b": 2
    }
   ]
  },
  "N19": {
   "v": "S",
   "bpm": 58,
   "frames": [
    {
     "h": "seat",
     "lean": 30,
     "hn": "i",
     "hf": "i",
     "b": 8
    }
   ]
  },
  "N20": {
   "v": "S",
   "bpm": 62,
   "frames": [
    {
     "h": "climb",
     "lean": 34,
     "b": 8
    }
   ]
  },
  "N21": {
   "v": "S",
   "bpm": 90,
   "frames": [
    {
     "h": "stand",
     "lean": 16,
     "hn": "i",
     "hf": "i",
     "b": 8
    }
   ]
  },
  "N22": {
   "v": "S",
   "bpm": 120,
   "frames": [
    {
     "h": "seat",
     "lean": 36,
     "hn": "i",
     "hf": "i",
     "b": 1
    },
    {
     "h": "seat",
     "lean": 36,
     "hn": "i",
     "hf": "i",
     "b": 3
    },
    {
     "h": "stand",
     "lean": 26,
     "hn": "i",
     "hf": "i",
     "b": 1
    },
    {
     "h": "stand",
     "lean": 26,
     "hn": "i",
     "hf": "i",
     "b": 3
    }
   ]
  },
  "N23": {
   "v": "S",
   "bpm": 120,
   "frames": [
    {
     "h": "seat",
     "lean": 38,
     "hn": "i",
     "hf": "i",
     "b": 8
    }
   ]
  },
  "N24": {
   "v": "S",
   "bpm": 64,
   "frames": [
    {
     "h": "seat",
     "lean": 30,
     "hn": "i",
     "hf": "i",
     "b": 1
    },
    {
     "h": "seat",
     "lean": 30,
     "hn": "i",
     "hf": "i",
     "b": 7
    },
    {
     "h": "climb",
     "lean": 34,
     "b": 1
    },
    {
     "h": "climb",
     "lean": 34,
     "b": 7
    }
   ]
  },
  "N25": {
   "v": "S",
   "frames": [
    {
     "h": "seat",
     "lean": 8,
     "hn": [
      44,
      2
     ],
     "hf": [
      12,
      16
     ],
     "b": 1
    },
    {
     "h": "seat",
     "lean": 8,
     "hn": [
      12,
      16
     ],
     "hf": [
      44,
      2
     ],
     "b": 1
    }
   ]
  },
  "N26": {
   "v": "F",
   "frames": [
    {
     "low": 0.05,
     "b": 1
    },
    {
     "low": 0,
     "tilt": -6,
     "R": [
      6,
      -46
     ],
     "b": 1
    },
    {
     "low": 0.05,
     "b": 1
    },
    {
     "low": 0,
     "tilt": 6,
     "L": [
      -6,
      -46
     ],
     "b": 1
    }
   ]
  },
  "N27": {
   "v": "F",
   "frames": [
    {
     "low": 0,
     "L": [
      -14,
      -44
     ],
     "R": [
      14,
      -44
     ],
     "b": 1
    },
    {
     "low": 0,
     "L": [
      -24,
      2
     ],
     "R": [
      24,
      2
     ],
     "b": 1
    }
   ]
  },
  "N28": {
   "v": "F",
   "frames": [
    {
     "low": 0,
     "L": [
      -40,
      -18
     ],
     "R": [
      40,
      -18
     ],
     "b": 1
    },
    {
     "low": 0,
     "L": [
      -6,
      -24
     ],
     "R": [
      6,
      -24
     ],
     "b": 1
    }
   ]
  },
  "N29": {
   "v": "F",
   "frames": [
    {
     "low": 0,
     "L": [
      -22,
      -42
     ],
     "R": [
      22,
      -42
     ],
     "b": 1
    },
    {
     "low": 0,
     "L": [
      -1,
      -48
     ],
     "R": [
      1,
      -48
     ],
     "b": 1
    }
   ]
  },
  "N30": {
   "v": "F",
   "frames": [
    {
     "low": 0,
     "L": "thigh",
     "R": "thigh",
     "sL": -7,
     "sR": -7,
     "b": 2
    },
    {
     "low": 0.04,
     "L": "thigh",
     "R": "thigh",
     "sL": 3,
     "sR": 3,
     "b": 2
    }
   ]
  },
  "N31": {
   "v": "S",
   "frames": [
    {
     "h": "seat",
     "lean": 46,
     "hn": [
      -4,
      20
     ],
     "hf": [
      -4,
      20
     ],
     "b": 1
    },
    {
     "h": "seat",
     "lean": 46,
     "hn": [
      -46,
      10
     ],
     "hf": [
      -46,
      10
     ],
     "b": 1
    }
   ]
  },
  "N32": {
   "v": "F",
   "frames": [
    {
     "low": 0.1,
     "b": 2
    },
    {
     "low": 0.05,
     "tw": 0.7,
     "R": [
      44,
      -8
     ],
     "b": 2
    },
    {
     "low": 0.1,
     "b": 2
    },
    {
     "low": 0.05,
     "tw": -0.7,
     "L": [
      -44,
      -8
     ],
     "b": 2
    }
   ]
  },
  "N33": {
   "v": "S",
   "frames": [
    {
     "h": "seat",
     "lean": 22,
     "curve": -0.6,
     "hx": 4,
     "b": 1
    },
    {
     "h": "seat",
     "lean": 34,
     "curve": -0.2,
     "hx": 6,
     "b": 1
    },
    {
     "h": "seat",
     "lean": 46,
     "curve": 0.6,
     "hx": 2,
     "b": 1
    },
    {
     "h": "seat",
     "lean": 30,
     "b": 1
    }
   ]
  },
  "N34": {
   "v": "S",
   "frames": [
    {
     "h": "seat",
     "lean": 30,
     "b": 1
    },
    {
     "h": "seat",
     "lean": 14,
     "curve": -0.3,
     "b": 1
    },
    {
     "h": "seat",
     "lean": 66,
     "curve": 0.2,
     "hx": 4,
     "b": 1
    },
    {
     "h": "seat",
     "lean": 30,
     "b": 1
    }
   ]
  },
  "N35": {
   "v": "F",
   "frames": [
    {
     "low": 0.65,
     "tilt": 16,
     "x": 6,
     "b": 1
    },
    {
     "low": 0.05,
     "b": 1
    },
    {
     "low": 0.65,
     "tilt": -16,
     "x": -6,
     "b": 1
    },
    {
     "low": 0.05,
     "b": 1
    }
   ]
  },
  "N36": {
   "v": "F",
   "frames": [
    {
     "h": "back",
     "low": 0.45,
     "b": 1
    },
    {
     "h": "stand",
     "low": 0.2,
     "tilt": 12,
     "x": 6,
     "b": 1
    },
    {
     "h": "back",
     "low": 0.45,
     "b": 1
    },
    {
     "h": "stand",
     "low": 0.2,
     "tilt": -12,
     "x": -6,
     "b": 1
    }
   ]
  },
  "N37": {
   "v": "F",
   "frames": [
    {
     "low": 0.2,
     "tw": 0.35,
     "b": 0.5
    },
    {
     "low": 0.2,
     "tw": -0.35,
     "b": 0.5
    }
   ]
  },
  "N38": {
   "v": "S",
   "frames": [
    {
     "h": "seat",
     "lean": 24,
     "hn": "i",
     "hf": "i",
     "b": 1
    },
    {
     "h": "seat",
     "lean": 62,
     "hn": "i",
     "hf": "i",
     "b": 1
    }
   ]
  },
  "N39": {
   "v": "F",
   "frames": [
    {
     "low": 0.2,
     "b": 4
    },
    {
     "low": 0.2,
     "L": "i",
     "R": "i",
     "b": 4
    }
   ]
  },
  "N40": {
   "v": "F",
   "frames": [
    {
     "low": 0.15,
     "sR": -8,
     "b": 1
    },
    {
     "low": 0.15,
     "b": 1
    },
    {
     "low": 0.15,
     "sL": -8,
     "b": 1
    },
    {
     "low": 0.15,
     "b": 1
    }
   ]
  },
  "N41": {
   "v": "F",
   "frames": [
    {
     "low": 0.2,
     "tilt": 16,
     "x": 3,
     "b": 1
    },
    {
     "low": 0.68,
     "tilt": 10,
     "x": 4,
     "b": 1
    },
    {
     "low": 0.2,
     "tilt": -16,
     "x": -3,
     "b": 1
    },
    {
     "low": 0.68,
     "tilt": -10,
     "x": -4,
     "b": 1
    }
   ]
  },
  "N42": {
   "v": "S",
   "frames": [
    {
     "h": "seat",
     "lean": 44,
     "curve": 1,
     "hn": "i",
     "hf": "i",
     "b": 1
    },
    {
     "h": "seat",
     "lean": 50,
     "curve": -0.4,
     "hx": 6,
     "hn": "i",
     "hf": "i",
     "b": 1
    },
    {
     "h": "seat",
     "lean": 66,
     "curve": 0.4,
     "hn": "i",
     "hf": "i",
     "b": 1
    },
    {
     "h": "seat",
     "lean": 30,
     "hn": "i",
     "hf": "i",
     "b": 1
    }
   ]
  },
  "N43": {
   "v": "F",
   "frames": [
    {
     "h": "seat",
     "low": 0.1,
     "b": 2
    },
    {
     "h": "seat",
     "low": 0.72,
     "b": 2
    },
    {
     "h": "seat",
     "low": 0.1,
     "b": 1
    },
    {
     "h": "seat",
     "low": 0.72,
     "b": 1
    },
    {
     "h": "seat",
     "low": 0.1,
     "b": 1
    },
    {
     "h": "seat",
     "low": 0.72,
     "b": 1
    },
    {
     "h": "seat",
     "low": 0.1,
     "b": 0.5
    },
    {
     "h": "seat",
     "low": 0.72,
     "b": 0.5
    },
    {
     "h": "seat",
     "low": 0.1,
     "b": 0.5
    },
    {
     "h": "seat",
     "low": 0.72,
     "b": 0.5
    },
    {
     "h": "seat",
     "low": 0.1,
     "b": 0.5
    },
    {
     "h": "seat",
     "low": 0.72,
     "b": 0.5
    },
    {
     "h": "seat",
     "low": 0.1,
     "b": 0.5
    },
    {
     "h": "seat",
     "low": 0.72,
     "b": 0.5
    }
   ]
  },
  "N44": {
   "v": "S",
   "bpm": 56,
   "frames": [
    {
     "h": "seat",
     "lean": 30,
     "hn": "i",
     "hf": "i",
     "b": 8
    }
   ]
  },
  "N45": {
   "v": "F",
   "frames": [
    {
     "h": "seat",
     "low": 0.1,
     "b": 1
    },
    {
     "h": "seat",
     "low": 0.72,
     "b": 1
    },
    {
     "h": "seat",
     "low": 0.1,
     "b": 1
    },
    {
     "h": "seat",
     "low": 0.72,
     "b": 1
    },
    {
     "low": 0.72,
     "b": 4
    }
   ]
  },
  "N46": {
   "v": "S",
   "frames": [
    {
     "h": "seat",
     "lean": 32,
     "b": 8
    },
    {
     "h": "stand",
     "lean": 28,
     "b": 1
    },
    {
     "h": "back",
     "lean": 52,
     "b": 1
    },
    {
     "h": "stand",
     "lean": 28,
     "b": 1
    },
    {
     "h": "back",
     "lean": 52,
     "b": 1
    }
   ]
  },
  "N47": {
   "v": "F",
   "frames": [
    {
     "h": "seat",
     "low": 0.1,
     "b": 1
    },
    {
     "h": "seat",
     "low": 0.72,
     "b": 1
    },
    {
     "h": "seat",
     "low": 0.1,
     "b": 1
    },
    {
     "h": "seat",
     "low": 0.72,
     "b": 1
    },
    {
     "low": 0.1,
     "b": 4
    }
   ]
  },
  "N48": {
   "v": "F",
   "frames": [
    {
     "low": 0.1,
     "b": 3
    },
    {
     "low": 0.72,
     "b": 1
    },
    {
     "low": 0.1,
     "b": 1
    },
    {
     "low": 0.1,
     "b": 3
    }
   ]
  },
  "X01": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      4,
      42
     ],
     "hf": [
      4,
      42
     ],
     "b": 2
    },
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      14,
      4
     ],
     "hf": [
      14,
      4
     ],
     "b": 2
    }
   ]
  },
  "X02": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      4,
      42
     ],
     "hf": [
      4,
      42
     ],
     "b": 2
    },
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      14,
      4
     ],
     "hf": [
      14,
      4
     ],
     "b": 2
    }
   ]
  },
  "X03": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      4,
      42
     ],
     "hf": [
      4,
      42
     ],
     "b": 2
    },
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      26,
      18
     ],
     "hf": [
      26,
      18
     ],
     "b": 2
    }
   ]
  },
  "X04": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -20,
      40
     ],
     "R": [
      20,
      40
     ],
     "b": 2
    },
    {
     "low": 0,
     "L": [
      -30,
      4
     ],
     "R": [
      30,
      4
     ],
     "b": 2
    }
   ]
  },
  "X05": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      14,
      4
     ],
     "hf": [
      4,
      42
     ],
     "b": 1
    },
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      4,
      42
     ],
     "hf": [
      4,
      42
     ],
     "b": 1
    },
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      4,
      42
     ],
     "hf": [
      14,
      4
     ],
     "b": 1
    },
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      4,
      42
     ],
     "hf": [
      4,
      42
     ],
     "b": 1
    }
   ]
  },
  "X06": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      4,
      42
     ],
     "hf": [
      4,
      42
     ],
     "b": 2
    },
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      14,
      4
     ],
     "hf": [
      14,
      4
     ],
     "b": 2
    }
   ]
  },
  "X07": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      4,
      42
     ],
     "hf": [
      4,
      42
     ],
     "b": 2
    },
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      14,
      4
     ],
     "hf": [
      14,
      4
     ],
     "b": 2
    }
   ]
  },
  "X08": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      22,
      16
     ],
     "hf": [
      22,
      16
     ],
     "b": 0.5
    },
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      20,
      10
     ],
     "hf": [
      20,
      10
     ],
     "b": 0.5
    }
   ]
  },
  "X09": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      22,
      14
     ],
     "hf": [
      22,
      14
     ],
     "b": 8
    }
   ]
  },
  "X10": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -24,
      0
     ],
     "R": [
      24,
      0
     ],
     "b": 2
    },
    {
     "low": 0,
     "L": [
      -8,
      -44
     ],
     "R": [
      8,
      -44
     ],
     "b": 2
    }
   ]
  },
  "X11": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      8,
      42
     ],
     "hf": [
      8,
      42
     ],
     "b": 2
    },
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      44,
      0
     ],
     "hf": [
      44,
      0
     ],
     "b": 2
    }
   ]
  },
  "X12": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -16,
      40
     ],
     "R": [
      16,
      40
     ],
     "b": 2
    },
    {
     "low": 0,
     "L": [
      -44,
      0
     ],
     "R": [
      44,
      0
     ],
     "b": 2
    }
   ]
  },
  "X13": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -24,
      0
     ],
     "R": [
      24,
      0
     ],
     "b": 2
    },
    {
     "low": 0,
     "L": [
      -8,
      -44
     ],
     "R": [
      8,
      -44
     ],
     "b": 2
    }
   ]
  },
  "X14": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -8,
      -4
     ],
     "R": [
      8,
      -4
     ],
     "b": 2
    },
    {
     "low": 0,
     "L": [
      -34,
      -10
     ],
     "R": [
      34,
      -10
     ],
     "b": 2
    }
   ]
  },
  "X15": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0.35,
     "L": [
      -8,
      30
     ],
     "R": [
      8,
      30
     ],
     "b": 2
    },
    {
     "low": 0.35,
     "L": [
      -42,
      6
     ],
     "R": [
      42,
      6
     ],
     "b": 2
    }
   ]
  },
  "X16": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -16,
      40
     ],
     "R": [
      16,
      40
     ],
     "b": 2
    },
    {
     "low": 0,
     "L": [
      -30,
      -36
     ],
     "R": [
      30,
      -36
     ],
     "b": 2
    }
   ]
  },
  "X17": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -4,
      -30
     ],
     "R": [
      4,
      -30
     ],
     "b": 1
    },
    {
     "low": 0,
     "L": [
      10,
      -40
     ],
     "R": [
      18,
      -40
     ],
     "b": 1
    },
    {
     "low": 0,
     "L": [
      -4,
      -48
     ],
     "R": [
      4,
      -48
     ],
     "b": 1
    },
    {
     "low": 0,
     "L": [
      -18,
      -40
     ],
     "R": [
      -10,
      -40
     ],
     "b": 1
    }
   ]
  },
  "X18": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -10,
      -38
     ],
     "R": [
      10,
      -38
     ],
     "b": 0.5
    },
    {
     "low": 0,
     "L": [
      -14,
      -30
     ],
     "R": [
      14,
      -30
     ],
     "b": 0.5
    }
   ]
  },
  "X19": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      44,
      0
     ],
     "hf": [
      44,
      0
     ],
     "b": 8
    }
   ]
  },
  "X20": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 40,
     "curve": 0,
     "hn": [
      -4,
      22
     ],
     "hf": [
      -4,
      22
     ],
     "b": 2
    },
    {
     "h": "seat",
     "lean": 40,
     "curve": 0,
     "hn": [
      -44,
      10
     ],
     "hf": [
      -44,
      10
     ],
     "b": 2
    }
   ]
  },
  "X21": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -3,
      -46
     ],
     "R": [
      3,
      -46
     ],
     "b": 2
    },
    {
     "low": 0,
     "L": [
      -6,
      -18
     ],
     "R": [
      6,
      -18
     ],
     "b": 2
    }
   ]
  },
  "X22": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -3,
      8
     ],
     "R": [
      3,
      8
     ],
     "b": 2
    },
    {
     "low": 0,
     "L": [
      -3,
      -40
     ],
     "R": [
      3,
      -40
     ],
     "b": 2
    }
   ]
  },
  "X23": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": "o",
     "R": [
      6,
      -44
     ],
     "b": 2
    },
    {
     "low": 0,
     "L": "o",
     "R": [
      -10,
      -16
     ],
     "b": 2
    }
   ]
  },
  "X24": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 40,
     "curve": 0,
     "hn": [
      -44,
      12
     ],
     "hf": [
      -44,
      12
     ],
     "b": 0.5
    },
    {
     "h": "seat",
     "lean": 40,
     "curve": 0,
     "hn": [
      -42,
      6
     ],
     "hf": [
      -42,
      6
     ],
     "b": 0.5
    }
   ]
  },
  "X25": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 40,
     "curve": 0,
     "hn": [
      -44,
      10
     ],
     "hf": [
      -44,
      10
     ],
     "b": 8
    }
   ]
  },
  "X26": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      44,
      2
     ],
     "hf": [
      12,
      14
     ],
     "b": 1
    },
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      12,
      14
     ],
     "hf": [
      44,
      2
     ],
     "b": 1
    }
   ]
  },
  "X27": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -4,
      6
     ],
     "R": [
      4,
      6
     ],
     "b": 8
    }
   ]
  },
  "X28": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -40,
      -16
     ],
     "R": [
      40,
      -16
     ],
     "b": 2
    },
    {
     "low": 0,
     "L": [
      -6,
      -22
     ],
     "R": [
      6,
      -22
     ],
     "b": 2
    }
   ]
  },
  "X29": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      30,
      -6
     ],
     "hf": [
      10,
      22
     ],
     "b": 1
    },
    {
     "h": "seat",
     "lean": 6,
     "curve": 0,
     "hn": [
      10,
      22
     ],
     "hf": [
      30,
      -6
     ],
     "b": 1
    }
   ]
  },
  "X30": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -10,
      10
     ],
     "R": [
      -30,
      -4
     ],
     "tw": -0.4,
     "b": 1
    },
    {
     "low": 0,
     "L": [
      30,
      -4
     ],
     "R": [
      10,
      10
     ],
     "tw": 0.4,
     "b": 1
    }
   ]
  },
  "X31": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 40,
     "curve": 0,
     "hn": [
      16,
      40
     ],
     "hf": [
      16,
      40
     ],
     "b": 2
    },
    {
     "h": "seat",
     "lean": 40,
     "curve": 0,
     "hn": [
      -10,
      18
     ],
     "hf": [
      -10,
      18
     ],
     "b": 2
    }
   ]
  },
  "X32": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -6,
      40
     ],
     "R": [
      6,
      40
     ],
     "b": 2
    },
    {
     "low": 0,
     "L": [
      -8,
      2
     ],
     "R": [
      8,
      2
     ],
     "b": 2
    }
   ]
  },
  "X33": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 40,
     "curve": 0,
     "hn": [
      12,
      40
     ],
     "hf": "o",
     "b": 2
    },
    {
     "h": "seat",
     "lean": 40,
     "curve": 0,
     "hn": [
      -8,
      18
     ],
     "hf": "o",
     "b": 2
    }
   ]
  },
  "X34": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0.35,
     "L": [
      -38,
      10
     ],
     "R": [
      38,
      10
     ],
     "b": 0.5
    },
    {
     "low": 0.35,
     "L": [
      -42,
      4
     ],
     "R": [
      42,
      4
     ],
     "b": 0.5
    }
   ]
  },
  "X35": {
   "v": "S",
   "db": true,
   "frames": [
    {
     "h": "seat",
     "lean": 4,
     "curve": 0,
     "hn": [
      10,
      -44
     ],
     "hf": [
      10,
      -44
     ],
     "b": 2
    },
    {
     "h": "seat",
     "lean": 4,
     "curve": 0,
     "hn": [
      -6,
      -36
     ],
     "hf": [
      -6,
      -36
     ],
     "b": 2
    }
   ]
  },
  "X36": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -6,
      8
     ],
     "R": [
      6,
      8
     ],
     "tw": 0.5,
     "b": 2
    },
    {
     "low": 0,
     "L": [
      -6,
      8
     ],
     "R": [
      6,
      8
     ],
     "tw": -0.5,
     "b": 2
    }
   ]
  },
  "X37": {
   "v": "F",
   "db": true,
   "frames": [
    {
     "low": 0,
     "L": [
      -4,
      -44
     ],
     "R": [
      4,
      -44
     ],
     "tilt": 14,
     "b": 2
    },
    {
     "low": 0,
     "L": [
      -4,
      -44
     ],
     "R": [
      4,
      -44
     ],
     "tilt": -14,
     "b": 2
    }
   ]
  }
 }
};
