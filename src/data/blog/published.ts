import type { Post } from "./types";

export const published: Post[] = [
  {
    "slug": "previz-first",
    "cover": "/media/blog/film_p04.jpg",
    "description": "How we use 3D previz to control camera and layout in AI filmmaking, what the model copied by mistake, and what the previz does not control.",
    "title": "Previz first: how we keep AI from moving our camera",
    "date": "2026-12-30",
    "summary": "We block every shot in 3D before we generate it. The previz tells the model where the camera is and what goes where. It does not tell it how to act or how to light.",
    "blocks": [
      {
        "pair": [
          {
            "src": "/media/blog/previz_p04.jpg",
            "alt": "3D previz: a low angle on a figure jumping rope",
            "caption": "Previz"
          },
          {
            "src": "/media/blog/film_p04.jpg",
            "alt": "Film frame: a girl in a yellow coat jumping rope in the snow",
            "caption": "Film"
          }
        ]
      },
      {
        "h": "Why not just describe the shot?"
      },
      {
        "p": "“Low angle, under the jump rope” means one thing to a director and many things to a model. So we build the set with simple figures, pick the lens, and render one frame per shot. That frame goes in as a reference."
      },
      {
        "pair": [
          {
            "src": "/media/blog/blok-araba.jpg",
            "alt": "Previz: a steering wheel at the bottom of the frame",
            "caption": "Previz"
          },
          {
            "src": "/media/blog/direksiyon.jpg",
            "alt": "Film frame: a gloved hand on a toy car steering wheel",
            "caption": "Film"
          }
        ]
      },
      {
        "h": "What did the previz do that we didn’t ask for?"
      },
      {
        "p": "It copied the mannequin. In one shot our stand-in had a hand curled on a bed rail, and the model carried that hand into the finished frame. Now the prompt says to ignore the poses of the previz figures."
      },
      {
        "p": "A previz video was worse: on a multishot sequence, shot nine came back with grey mannequins and puppet hands."
      },
      {
        "pair": [
          {
            "src": "/media/blog/previz_p17.jpg",
            "alt": "Previz: a figure on top of a giant bear",
            "caption": "Previz"
          },
          {
            "src": "/media/blog/film_p17.jpg",
            "alt": "Film frame: a boy sliding off a giant teddy bear",
            "caption": "Film"
          }
        ]
      },
      {
        "h": "Does the previz light the shot?"
      },
      {
        "p": "We ran the same prompt twice, once with moody previz lighting and once with flat lighting. The two results were lit almost the same. In that one test, the light came from the prompt."
      },
      {
        "h": "Does the model always follow?"
      },
      {
        "p": "No. Here the layout held, but the camera ended up much higher."
      },
      {
        "pair": [
          {
            "src": "/media/blog/previz_p19.jpg",
            "alt": "Previz: an armchair and a seated figure at eye level",
            "caption": "Previz"
          },
          {
            "src": "/media/blog/film_p19.jpg",
            "alt": "Film frame: Santa beside a red armchair, seen from above",
            "caption": "Film"
          }
        ]
      },
      {
        "p": "And for one shot we wanted the camera right under a pile of crisps. After 14 tries we settled for a flatter angle."
      },
      {
        "pair": [
          {
            "src": "/media/blog/p02_istenen.jpg",
            "alt": "A steep low angle on a toddler above a pile of crisps",
            "caption": "The angle we wanted"
          },
          {
            "src": "/media/blog/ilk.jpg",
            "alt": "A toddler sitting in a pile of crisps, seen more level",
            "caption": "The frame we used"
          }
        ]
      },
      {
        "h": "Try this on your next shot"
      },
      {
        "ol": [
          "Block the room with boxes. Ugly is fine.",
          "Choose a lens and render one frame per shot.",
          "Tell the model what to ignore.",
          "Compare the result with the previz before you fall in love with it."
        ]
      }
    ]
  },
  {
    "slug": "what-we-stopped-writing",
    "cover": "/media/blog/bahce.jpg",
    "description": "AI video prompt tips from our own films: stop naming off-frame things, lamps and 3D helpers, avoid the word freeze, and watch prompt length.",
    "title": "Four things we stopped writing in our video prompts",
    "date": "2026-12-30",
    "summary": "A video model tries to show what you name. Most of our fixes were deletions.",
    "blocks": [
      {
        "img": {
          "src": "/media/blog/bahce.jpg",
          "alt": "The snowy garden of the film with a giant teddy bear and a chocolate fountain"
        }
      },
      {
        "h": "Things the camera can’t see"
      },
      {
        "p": "In a pan on our Christmas short, the parents look at the garden behind the camera. We named what was there: the giant teddy bear, the chocolate fountain. The model moved both across the street, in front of the neighbor’s house."
      },
      {
        "p": "Now we write the direction of the look and leave the thing unnamed."
      },
      {
        "pair": [
          {
            "src": "/media/blog/blok-pug.jpg",
            "alt": "Previz of the gate shot with a small figure for the dog",
            "caption": "Previz of the gate shot"
          },
          {
            "src": "/media/blog/pug.jpg",
            "alt": "Film frame: a pug at the gate beside the parents’ legs",
            "caption": "Film"
          }
        ]
      },
      {
        "h": "Lamps outside the frame"
      },
      {
        "p": "Name a lamp or a heater and it walks into the shot, even with “out of frame” next to it. We describe the direction, color and landing place of the light instead."
      },
      {
        "img": {
          "src": "/media/blog/ev.jpg",
          "alt": "Santa’s workshop lit by warm lamps"
        }
      },
      {
        "h": "Our own scaffolding"
      },
      {
        "p": "We once used a glass pane in the 3D scene to place a figure, mentioned it in the prompt, and got a glass table. Helpers are for us, not for the model."
      },
      {
        "h": "The word “freeze”"
      },
      {
        "p": "A model can read “freeze” as a freeze frame and stop the whole picture. We write who holds still and who turns their head."
      },
      {
        "h": "Check what was actually sent"
      },
      {
        "p": "CapCut shortened our prompts on its own. In one try, 6,300 characters became 1,982 on the card, and the word “freeze” we had removed came back."
      },
      {
        "img": {
          "src": "/media/blog/kanvas.jpg",
          "alt": "CapCut workspace with location references and character sheets",
          "caption": "The CapCut workspace with our references."
        }
      }
    ]
  }
];
