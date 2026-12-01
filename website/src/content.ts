// Site content. Edit text here; every page reads from this file.
export type ServiceItem = { title: string; body: string };
export type Service = {
  slug: string; nav: string; name: string; headline: string; intro: string; photo: string;
  items: ServiceItem[]; note: string; related: string[];
  cta: { title: string; body: string; button: string };
};
export type Scene = { slug: string; title: string; line: string; label: string; svg: string };

export const COMPANY = {
  name: 'Vivanet Solutions',
  since: 2013,
  address: ['Madonna House, 3rd Floor', 'Westlands Road, Nairobi'],
  hours: 'Mon–Fri, 8am–5pm',
  phone: '0769 404 537',
  phoneHref: 'tel:+254769404537',
  email: 'info@vivanetsolutions.com',
  instagram: 'https://www.instagram.com/vivanetsolutions/',
  platforms: 'Microsoft Teams · Zoom · Google Meet · Webex',
};

export const STEPS = [
  { title: 'Consultation & site survey', body: 'We visit, listen and measure.' },
  { title: 'System design', body: 'Built around your needs and budget.' },
  { title: 'Installation & integration', body: 'Clean work, tested end to end.' },
  { title: 'Training & support', body: 'Your team trained, Vivanet Care behind it.' },
];

export const SERVICES: Service[] = [
  {
    "slug": "av-video-conferencing",
    "nav": "AV & conferencing",
    "name": "AV & video conferencing",
    "headline": "Boardrooms and meeting rooms that start on time.",
    "intro": "Cameras, microphones, displays and control systems designed around your rooms and your meeting platform, then installed, tested and supported by Vivanet.",
    "photo": "a Vivanet-installed boardroom with video bar and large display",
    "items": [
      {
        "title": "Boardrooms",
        "body": "Full-room systems: camera, ceiling or table microphones, speakers, displays and one-touch control."
      },
      {
        "title": "Meeting & huddle rooms",
        "body": "Compact video bars and displays sized for small teams."
      },
      {
        "title": "Microsoft Teams & Zoom Rooms",
        "body": "Certified room kits set up for the platform you already use."
      },
      {
        "title": "Displays & projection",
        "body": "Screens, video walls and projectors matched to the room and viewing distance."
      },
      {
        "title": "Room control & scheduling",
        "body": "Touch panels, booking screens and simple controls anyone can use."
      },
      {
        "title": "Training rooms & halls",
        "body": "Sound reinforcement, presentation and hybrid-class set-ups."
      }
    ],
    "note": "Works with Microsoft Teams, Zoom, Google Meet and Webex.",
    "related": [
      "unified-communications",
      "vivanet-care",
      "event-av-rental"
    ],
    "cta": {
      "title": "Planning a new boardroom?",
      "body": "We will survey the room and design a system around how you meet.",
      "button": "Book a free site survey"
    }
  },
  {
    "slug": "unified-communications",
    "nav": "Unified comms",
    "name": "Unified communications",
    "headline": "Calls, chat and meetings working as one system.",
    "intro": "Integrated platforms that bring your organisation's communication together: phone systems, Microsoft Teams and Zoom, set up so people can reach each other from any room or device.",
    "photo": "desk phones and a Teams meeting on a laptop in a Nairobi office",
    "items": [
      {
        "title": "Phone systems",
        "body": "IP phone systems and handsets for offices and branches."
      },
      {
        "title": "Microsoft Teams set-up",
        "body": "Teams calling and meetings configured for your organisation."
      },
      {
        "title": "Zoom set-up",
        "body": "Zoom meetings, rooms and phone configured and connected."
      },
      {
        "title": "Room-to-desk connection",
        "body": "Meeting rooms and personal devices on the same platform."
      },
      {
        "title": "Headsets & personal devices",
        "body": "Certified headsets, webcams and speakerphones for staff."
      },
      {
        "title": "Migration & training",
        "body": "Moving from an old system to a new one, with staff trained to use it."
      }
    ],
    "note": "One partner for the rooms and the platform behind them.",
    "related": [
      "av-video-conferencing",
      "software-digital",
      "vivanet-care"
    ],
    "cta": {
      "title": "Bringing your communication together?",
      "body": "Tell us what you use today and we will map the next step.",
      "button": "Book a free site survey"
    }
  },
  {
    "slug": "cctv-surveillance",
    "nav": "CCTV",
    "name": "CCTV & surveillance",
    "headline": "Eyes on your premises, around the clock.",
    "intro": "Security camera systems designed for your site, installed cleanly and kept recording, so you can see what is happening, live or after the fact.",
    "photo": "CCTV cameras installed at an office entrance",
    "items": [
      {
        "title": "Site survey & design",
        "body": "Camera positions planned to cover entrances, perimeters and key areas."
      },
      {
        "title": "IP cameras",
        "body": "Indoor, outdoor and low-light cameras for each location."
      },
      {
        "title": "Recording & storage",
        "body": "Network video recorders sized for the footage you need to keep."
      },
      {
        "title": "Remote viewing",
        "body": "Watch live and recorded footage from your phone or office."
      },
      {
        "title": "Access control",
        "body": "Door and gate access that works alongside your cameras."
      },
      {
        "title": "Maintenance",
        "body": "Checks and repairs so cameras keep recording when it matters."
      }
    ],
    "note": "Designed, installed and supported by the same team.",
    "related": [
      "vivanet-care",
      "av-video-conferencing",
      "unified-communications"
    ],
    "cta": {
      "title": "Need to secure a site?",
      "body": "Book a survey and we will propose camera positions and storage.",
      "button": "Book a free site survey"
    }
  },
  {
    "slug": "event-av-rental",
    "nav": "Event AV",
    "name": "Event AV & equipment rental",
    "headline": "Sound, screens and crew for events of any size.",
    "intro": "AV equipment for hire and on-site technical support for corporate conferences, launches, trainings and special occasions.",
    "photo": "a conference stage with screens, lighting and a sound desk",
    "items": [
      {
        "title": "Sound & PA",
        "body": "Speakers, microphones and mixing for rooms, halls and outdoor events."
      },
      {
        "title": "Screens & projection",
        "body": "LED screens, displays and projectors for stages and breakout rooms."
      },
      {
        "title": "Live streaming & hybrid",
        "body": "Cameras and streaming so remote guests can join and speak."
      },
      {
        "title": "Conference systems",
        "body": "Delegate microphones and interpretation-ready set-ups."
      },
      {
        "title": "Lighting",
        "body": "Stage and room lighting to match the occasion."
      },
      {
        "title": "Technicians on site",
        "body": "A Vivanet crew to set up, run the show and pack down."
      }
    ],
    "note": "Equipment and people from one booking.",
    "related": [
      "av-video-conferencing",
      "unified-communications",
      "vivanet-care"
    ],
    "cta": {
      "title": "Have an event coming up?",
      "body": "Send the date, venue and guest numbers for a quote.",
      "button": "Get an event quote"
    }
  },
  {
    "slug": "software-digital",
    "nav": "Software",
    "name": "Software & digital transformation",
    "headline": "From video conferencing to custom software.",
    "intro": "We design digital processes for organisations, whether you already have one that needs improving or want to build one from scratch, and build the software to run them.",
    "photo": "a custom web dashboard on a laptop and phone",
    "items": [
      {
        "title": "Process design",
        "body": "Mapping how work flows today and how a digital process should run."
      },
      {
        "title": "Custom web systems",
        "body": "Portals, dashboards and internal tools built for your workflow."
      },
      {
        "title": "Mobile apps",
        "body": "Apps for staff, members or customers."
      },
      {
        "title": "Integrations",
        "body": "Connecting the systems you already use so data moves without retyping."
      },
      {
        "title": "Booking & room systems",
        "body": "Room booking and scheduling tied into your meeting rooms."
      },
      {
        "title": "Support & hosting",
        "body": "Updates, fixes and hosting after launch."
      }
    ],
    "note": "[Add one or two real software projects here.]",
    "related": [
      "unified-communications",
      "av-video-conferencing",
      "vivanet-care"
    ],
    "cta": {
      "title": "Have a process to digitise?",
      "body": "Tell us how it works today and we will propose how to build it.",
      "button": "Discuss your project"
    }
  },
  {
    "slug": "vivanet-care",
    "nav": "Vivanet Care",
    "name": "Vivanet Care",
    "headline": "Your own AV department, without hiring one.",
    "intro": "Vivanet Care is continuing support after installation. Our engineers look after your rooms, cameras and systems so your people can just walk in and start the meeting.",
    "photo": "a Vivanet engineer checking a meeting-room system",
    "items": [
      {
        "title": "Preventive maintenance",
        "body": "[Number] scheduled check-ups a year to catch problems early."
      },
      {
        "title": "Helpdesk",
        "body": "Call, email or WhatsApp us Mon–Fri, 8am–5pm."
      },
      {
        "title": "Remote support",
        "body": "Many issues fixed remotely within [response time]."
      },
      {
        "title": "On-site visits",
        "body": "An engineer at your premises when a fix needs hands on site."
      },
      {
        "title": "Firmware & updates",
        "body": "Systems kept current and secure."
      },
      {
        "title": "Equipment on loan",
        "body": "[If offered] replacement kit while an item is repaired."
      }
    ],
    "note": "Covers AV, video conferencing, unified communications and CCTV systems.",
    "related": [
      "av-video-conferencing",
      "cctv-surveillance",
      "unified-communications"
    ],
    "cta": {
      "title": "Want us to look after your rooms?",
      "body": "Ask for a Vivanet Care plan for your sites.",
      "button": "Ask about Vivanet Care"
    }
  }
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

// Animated "What we do" showcase. SVG markup is trusted, written by us; colours use CSS variables.
export const SCENES: Scene[] = [
  {
    "slug": "av-video-conferencing",
    "title": "AV & video conferencing",
    "line": "Boardrooms with cameras, microphones and displays, ready the moment you walk in.",
    "label": "A boardroom display lighting up with four video-call participants while the camera tally light turns on.",
    "svg": "<rect x=\"70\" y=\"28\" width=\"420\" height=\"250\" rx=\"14\" fill=\"var(--text)\"/>\n<rect x=\"84\" y=\"42\" width=\"392\" height=\"222\" rx=\"8\" fill=\"var(--bg)\"/>\n<g class=\"sc-pop\" style=\"animation-delay:0.15s\"><rect x=\"96\" y=\"56\" width=\"120\" height=\"78\" rx=\"8\" fill=\"var(--surface)\" stroke=\"var(--border2)\"/><circle cx=\"156\" cy=\"88\" r=\"13\" fill=\"#F4B183\"/><path d=\"M132 126 q24 -26 48 0\" fill=\"var(--accent)\" opacity=\"0.85\"/></g><g class=\"sc-pop\" style=\"animation-delay:0.3s\"><rect x=\"222\" y=\"56\" width=\"120\" height=\"78\" rx=\"8\" fill=\"var(--surface)\" stroke=\"var(--border2)\"/><circle cx=\"282\" cy=\"88\" r=\"13\" fill=\"#C68642\"/><path d=\"M258 126 q24 -26 48 0\" fill=\"var(--accent)\" opacity=\"0.85\"/></g><g class=\"sc-pop\" style=\"animation-delay:0.45s\"><rect x=\"348\" y=\"56\" width=\"120\" height=\"78\" rx=\"8\" fill=\"var(--surface)\" stroke=\"var(--border2)\"/><circle cx=\"408\" cy=\"88\" r=\"13\" fill=\"#8D5524\"/><path d=\"M384 126 q24 -26 48 0\" fill=\"var(--accent)\" opacity=\"0.85\"/></g>\n<g class=\"sc-pop\" style=\"animation-delay:0.6s\"><rect x=\"96\" y=\"150\" width=\"120\" height=\"78\" rx=\"8\" fill=\"var(--surface)\" stroke=\"var(--border2)\"/><circle cx=\"156\" cy=\"182\" r=\"13\" fill=\"#E0AC69\"/><path d=\"M132 220 q24 -26 48 0\" fill=\"var(--accent)\" opacity=\"0.85\"/></g><g class=\"sc-pop\" style=\"animation-delay:0.75s\"><rect x=\"222\" y=\"150\" width=\"120\" height=\"78\" rx=\"8\" fill=\"var(--surface)\" stroke=\"var(--border2)\"/><circle cx=\"282\" cy=\"182\" r=\"13\" fill=\"#F1C27D\"/><path d=\"M258 220 q24 -26 48 0\" fill=\"var(--accent)\" opacity=\"0.85\"/></g>\n<g class=\"sc-pop\" style=\"animation-delay:.9s\"><rect x=\"348\" y=\"150\" width=\"120\" height=\"78\" rx=\"8\" fill=\"var(--accent)\"/><text x=\"408\" y=\"195\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"var(--on-accent)\" font-family=\"Inter,sans-serif\">+6 joined</text></g>\n<rect x=\"230\" y=\"10\" width=\"100\" height=\"16\" rx=\"8\" fill=\"var(--text)\"/><circle cx=\"280\" cy=\"18\" r=\"4\" fill=\"#E3342F\" class=\"sc-blink\"/>\n<rect x=\"150\" y=\"300\" width=\"260\" height=\"40\" rx=\"20\" fill=\"var(--surface)\" stroke=\"var(--border2)\"/>\n<circle cx=\"200\" cy=\"320\" r=\"8\" fill=\"var(--accent)\" class=\"sc-pulse\"/><circle cx=\"280\" cy=\"320\" r=\"8\" fill=\"var(--accent)\" class=\"sc-pulse\" style=\"animation-delay:.4s\"/><circle cx=\"360\" cy=\"320\" r=\"8\" fill=\"var(--accent)\" class=\"sc-pulse\" style=\"animation-delay:.8s\"/>\n<g class=\"sc-pop\" style=\"animation-delay:1.1s\"><rect x=\"346\" y=\"6\" width=\"62\" height=\"24\" rx=\"12\" fill=\"#E3342F\"/><text x=\"377\" y=\"23\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#fff\" font-family=\"Inter,sans-serif\">LIVE</text></g>"
  },
  {
    "slug": "unified-communications",
    "title": "Unified communications",
    "line": "Phones, Teams and Zoom on one system, so everyone can reach everyone.",
    "label": "A desk phone, laptop and mobile phone connected to one hub, with messages travelling between them.",
    "svg": "<path d=\"M140 110 L280 190 L420 110 M280 190 L280 320\" stroke=\"var(--border2)\" stroke-width=\"3\" fill=\"none\"/>\n<path d=\"M140 110 L280 190 L420 110 M280 190 L280 320\" stroke=\"var(--accent)\" stroke-width=\"4\" fill=\"none\" stroke-dasharray=\"14 260\" class=\"sc-flow\"/>\n<circle cx=\"280\" cy=\"190\" r=\"34\" fill=\"var(--accent)\" class=\"sc-pop\" style=\"animation-delay:.2s\"/><circle cx=\"280\" cy=\"190\" r=\"34\" fill=\"none\" stroke=\"var(--accent)\" class=\"sc-ring\"/>\n<text x=\"280\" y=\"196\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"var(--on-accent)\" font-family=\"Inter,sans-serif\">UC</text>\n<g class=\"sc-pop\" style=\"animation-delay:.35s\"><rect x=\"80\" y=\"60\" width=\"120\" height=\"86\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--border2)\"/><rect x=\"96\" y=\"74\" width=\"50\" height=\"58\" rx=\"6\" fill=\"var(--text)\"/><g fill=\"var(--faint)\"><circle cx=\"164\" cy=\"84\" r=\"5\"/><circle cx=\"182\" cy=\"84\" r=\"5\"/><circle cx=\"164\" cy=\"102\" r=\"5\"/><circle cx=\"182\" cy=\"102\" r=\"5\"/><circle cx=\"164\" cy=\"120\" r=\"5\"/><circle cx=\"182\" cy=\"120\" r=\"5\"/></g></g>\n<g class=\"sc-pop\" style=\"animation-delay:.5s\"><rect x=\"356\" y=\"58\" width=\"128\" height=\"84\" rx=\"8\" fill=\"var(--text)\"/><rect x=\"364\" y=\"66\" width=\"112\" height=\"66\" rx=\"4\" fill=\"var(--bg)\"/><rect x=\"372\" y=\"74\" width=\"46\" height=\"24\" rx=\"4\" fill=\"var(--accent)\" opacity=\".85\"/><rect x=\"422\" y=\"74\" width=\"46\" height=\"24\" rx=\"4\" fill=\"var(--surface)\"/><rect x=\"372\" y=\"102\" width=\"96\" height=\"24\" rx=\"4\" fill=\"var(--surface)\"/><rect x=\"340\" y=\"142\" width=\"160\" height=\"10\" rx=\"5\" fill=\"var(--text)\"/></g>\n<g class=\"sc-pop\" style=\"animation-delay:.65s\"><rect x=\"252\" y=\"290\" width=\"56\" height=\"86\" rx=\"12\" fill=\"var(--text)\"/><rect x=\"258\" y=\"300\" width=\"44\" height=\"64\" rx=\"6\" fill=\"var(--bg)\"/></g>\n<g class=\"sc-bubble\" style=\"animation-delay:1s\"><rect x=\"40\" y=\"200\" width=\"150\" height=\"40\" rx=\"20\" fill=\"var(--surface)\" stroke=\"var(--border2)\"/><text x=\"115\" y=\"225\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">Join the call?</text></g>\n<g class=\"sc-bubble\" style=\"animation-delay:1.6s\"><rect x=\"370\" y=\"210\" width=\"150\" height=\"40\" rx=\"20\" fill=\"var(--accent)\"/><text x=\"445\" y=\"235\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"var(--on-accent)\" font-family=\"Inter,sans-serif\">On my way</text></g>"
  },
  {
    "slug": "cctv-surveillance",
    "title": "CCTV & surveillance",
    "line": "Cameras that watch your premises around the clock, live on any screen.",
    "label": "A live gate camera feed: a person walks in, is outlined by a detection box, and a motion alert slides in while a panning camera and two more feeds stay on watch.",
    "svg": "<defs><clipPath id=\"cctv-feed\"><rect x=\"24\" y=\"24\" width=\"352\" height=\"262\" rx=\"14\"/></clipPath><linearGradient id=\"cctv-sky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#16233A\"/><stop offset=\"1\" stop-color=\"#0B1322\"/></linearGradient><radialGradient id=\"cctv-glow\"><stop offset=\"0\" stop-color=\"#F6C453\" stop-opacity=\".55\"/><stop offset=\"1\" stop-color=\"#F6C453\" stop-opacity=\"0\"/></radialGradient></defs><g class=\"sc-pop\" style=\"animation-delay:.05s\"><rect x=\"24\" y=\"24\" width=\"352\" height=\"262\" rx=\"14\" fill=\"url(#cctv-sky)\"/><g clip-path=\"url(#cctv-feed)\"><rect x=\"24\" y=\"232\" width=\"352\" height=\"54\" fill=\"#0A111E\"/><path d=\"M24 232 H376\" stroke=\"#2A3A55\" stroke-width=\"2\"/><rect x=\"224\" y=\"104\" width=\"136\" height=\"128\" fill=\"#1B2840\"/><path d=\"M216 106 L292 74 L368 106 Z\" fill=\"#22314C\"/><rect x=\"240\" y=\"126\" width=\"18\" height=\"16\" rx=\"2\" fill=\"#F6C453\" opacity=\".85\"/><rect x=\"270\" y=\"126\" width=\"18\" height=\"16\" rx=\"2\" fill=\"#2E3F5E\"/><rect x=\"300\" y=\"126\" width=\"18\" height=\"16\" rx=\"2\" fill=\"#F6C453\" opacity=\".6\"/><rect x=\"330\" y=\"126\" width=\"18\" height=\"16\" rx=\"2\" fill=\"#2E3F5E\"/><rect x=\"240\" y=\"160\" width=\"18\" height=\"16\" rx=\"2\" fill=\"#2E3F5E\"/><rect x=\"270\" y=\"160\" width=\"18\" height=\"16\" rx=\"2\" fill=\"#F6C453\" opacity=\".7\"/><rect x=\"300\" y=\"160\" width=\"18\" height=\"16\" rx=\"2\" fill=\"#2E3F5E\"/><rect x=\"330\" y=\"160\" width=\"18\" height=\"16\" rx=\"2\" fill=\"#2E3F5E\"/><rect x=\"282\" y=\"196\" width=\"22\" height=\"36\" rx=\"2\" fill=\"#0E1828\"/><circle cx=\"196\" cy=\"128\" r=\"46\" fill=\"url(#cctv-glow)\"/><path d=\"M196 232 V132 h-10\" stroke=\"#3A4B68\" stroke-width=\"3\" fill=\"none\"/><circle cx=\"185\" cy=\"134\" r=\"5\" fill=\"#F6C453\"/><path d=\"M44 232 V176 M64 232 V176 M84 232 V176 M104 232 V176 M124 232 V176 M144 232 V176 M164 232 V176\" stroke=\"#33445F\" stroke-width=\"3\"/><path d=\"M38 176 H170 M38 200 H170\" stroke=\"#33445F\" stroke-width=\"3\"/><g class=\"sc-walk\"><g transform=\"translate(20 232)\"><ellipse cx=\"0\" cy=\"1\" rx=\"16\" ry=\"3\" fill=\"#000\" opacity=\".35\"/><g class=\"sc-bob\"><g transform=\"translate(0 -38)\"><g class=\"sc-legB\"><rect x=\"-3.2\" y=\"0\" width=\"6.4\" height=\"35\" rx=\"3\" fill=\"#4B5A73\"/><path d=\"M-3.5 33 h9 a2.5 2.5 0 0 1 0 5 h-9 Z\" fill=\"#1E293B\"/></g></g><g transform=\"translate(0 -63)\"><g class=\"sc-armB\"><rect x=\"-2.4\" y=\"0\" width=\"4.8\" height=\"25\" rx=\"2.4\" fill=\"#7C8CA6\"/><circle cx=\"0\" cy=\"25\" r=\"2.6\" fill=\"#B89478\"/></g></g><g transform=\"translate(0 -38)\"><g class=\"sc-legA\"><rect x=\"-3.2\" y=\"0\" width=\"6.4\" height=\"35\" rx=\"3\" fill=\"#64748B\"/><path d=\"M-3.5 33 h9 a2.5 2.5 0 0 1 0 5 h-9 Z\" fill=\"#273449\"/></g></g><path d=\"M-8.5 -62 Q0 -66 8.5 -62 L9.5 -36 Q0 -34 -9.5 -36 Z\" fill=\"#94A3B8\"/><path d=\"M-9.5 -40 H9.5 V-36 Q0 -34 -9.5 -36 Z\" fill=\"#475569\"/><rect x=\"-2.2\" y=\"-67\" width=\"4.4\" height=\"5\" fill=\"#B89478\"/><circle cx=\"0.5\" cy=\"-72\" r=\"6.4\" fill=\"#C9A385\"/><path d=\"M-6 -73 Q-5.5 -79.5 1 -79.2 Q7 -79 7 -73.5 Q3 -76 -6 -73 Z\" fill=\"#2B2420\"/><g transform=\"translate(0 -63)\"><g class=\"sc-armA\"><rect x=\"-2.6\" y=\"0\" width=\"5.2\" height=\"25\" rx=\"2.6\" fill=\"#A7B4C8\"/><circle cx=\"0\" cy=\"25\" r=\"2.8\" fill=\"#C9A385\"/></g></g></g><g class=\"sc-pop\" style=\"animation-delay:1.1s\"><rect x=\"-21\" y=\"-86\" width=\"42\" height=\"90\" rx=\"3\" fill=\"none\" stroke=\"#22C55E\" stroke-width=\"2\"/><rect x=\"-21\" y=\"-102\" width=\"66\" height=\"14\" rx=\"3\" fill=\"#22C55E\"/><text x=\"-17\" y=\"-92\" font-size=\"8.5\" font-weight=\"600\" fill=\"#05210F\" font-family=\"IBM Plex Mono,monospace\">PERSON 98%</text></g></g></g><rect x=\"24\" y=\"24\" width=\"352\" height=\"2\" fill=\"#FFFFFF\" opacity=\".18\" class=\"sc-scan\"/></g><path d=\"M36 52 V36 H52 M348 36 H364 V52 M364 258 V274 H348 M52 274 H36 V258\" stroke=\"#FFFFFF\" stroke-opacity=\".55\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"50\" cy=\"52\" r=\"4.5\" fill=\"#EF4444\" class=\"sc-blink\"/><text x=\"60\" y=\"56\" font-size=\"10.5\" font-weight=\"600\" fill=\"#FFFFFF\" font-family=\"IBM Plex Mono,monospace\">REC  CAM 02 \u00b7 MAIN GATE</text><rect x=\"318\" y=\"42\" width=\"40\" height=\"17\" rx=\"8.5\" fill=\"#EF4444\"/><text x=\"338\" y=\"54\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">LIVE</text><text x=\"44\" y=\"268\" font-size=\"10\" fill=\"#FFFFFF\" opacity=\".7\" font-family=\"IBM Plex Mono,monospace\">02:14:07</text></g><g class=\"sc-pop\" style=\"animation-delay:.2s\"><path d=\"M520 30 V64\" stroke=\"var(--border2)\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"506\" y=\"24\" width=\"28\" height=\"12\" rx=\"3\" fill=\"var(--faint)\"/><g class=\"sc-pan\" style=\"transform-origin:520px 62px\"><path d=\"M441 69 L382 52 L382 128 Z\" fill=\"var(--accent)\" opacity=\".18\"/><rect x=\"446\" y=\"54\" width=\"78\" height=\"30\" rx=\"9\" fill=\"var(--text)\"/><rect x=\"440\" y=\"58\" width=\"14\" height=\"22\" rx=\"4\" fill=\"var(--text)\"/><circle cx=\"447\" cy=\"69\" r=\"7\" fill=\"var(--accent)\"/><circle cx=\"447\" cy=\"69\" r=\"3\" fill=\"#FFFFFF\" opacity=\".8\"/><circle cx=\"512\" cy=\"64\" r=\"2.5\" fill=\"#EF4444\" class=\"sc-blink\"/></g></g><g class=\"sc-pop\" style=\"animation-delay:.45s\"><rect x=\"396\" y=\"112\" width=\"140\" height=\"78\" rx=\"10\" fill=\"#0E1726\"/><path d=\"M396 172 h140 v8 a10 10 0 0 1 -10 10 h-120 a10 10 0 0 1 -10 -10 Z\" fill=\"#0A111E\"/><rect x=\"420\" y=\"138\" width=\"44\" height=\"34\" fill=\"#1B2840\"/><rect x=\"474\" y=\"148\" width=\"50\" height=\"24\" fill=\"#22314C\"/><circle cx=\"409\" cy=\"125\" r=\"3\" fill=\"#22C55E\"/><text x=\"417\" y=\"128\" font-size=\"8.5\" fill=\"#FFFFFF\" opacity=\".85\" font-family=\"IBM Plex Mono,monospace\">CAM 01 \u00b7 ENTRANCE</text></g><g class=\"sc-pop\" style=\"animation-delay:.6s\"><rect x=\"396\" y=\"200\" width=\"140\" height=\"78\" rx=\"10\" fill=\"#0E1726\"/><path d=\"M406 262 h28 v-10 h-28 Z M446 262 h28 v-10 h-28 Z M486 262 h28 v-10 h-28 Z\" fill=\"#2E3F5E\"/><path d=\"M402 268 H530\" stroke=\"#33445F\" stroke-width=\"2\" stroke-dasharray=\"10 8\"/><circle cx=\"409\" cy=\"213\" r=\"3\" fill=\"#22C55E\"/><text x=\"417\" y=\"216\" font-size=\"8.5\" fill=\"#FFFFFF\" opacity=\".85\" font-family=\"IBM Plex Mono,monospace\">CAM 03 \u00b7 PARKING</text></g><g class=\"sc-fadeup\" style=\"animation-delay:.8s\"><circle cx=\"34\" cy=\"322\" r=\"5\" fill=\"#22C55E\"/><text x=\"48\" y=\"327\" font-size=\"14\" font-weight=\"600\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">8 cameras online</text><text x=\"48\" y=\"350\" font-size=\"12.5\" fill=\"var(--faint)\" font-family=\"Inter,sans-serif\">Recording 24/7 \u00b7 30 days stored</text></g><g class=\"sc-alert\" style=\"animation-delay:1.7s\"><rect x=\"292\" y=\"300\" width=\"244\" height=\"74\" rx=\"14\" fill=\"var(--surface)\" stroke=\"var(--border)\"/><circle cx=\"324\" cy=\"337\" r=\"15\" fill=\"#EF4444\" opacity=\".14\"/><circle cx=\"324\" cy=\"337\" r=\"12\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"2\" class=\"sc-ring\" style=\"animation-delay:2.1s\"/><path d=\"M324 329 V339\" stroke=\"#EF4444\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"324\" cy=\"345\" r=\"1.8\" fill=\"#EF4444\"/><text x=\"350\" y=\"332\" font-size=\"13.5\" font-weight=\"700\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">Motion at main gate</text><text x=\"350\" y=\"352\" font-size=\"12\" fill=\"var(--faint)\" font-family=\"Inter,sans-serif\">Person detected \u00b7 just now</text><text x=\"520\" y=\"332\" text-anchor=\"end\" font-size=\"11\" font-weight=\"600\" fill=\"var(--accent)\" font-family=\"Inter,sans-serif\">View</text></g>"
  },
  {
    "slug": "event-av-rental",
    "title": "Event AV & rental",
    "line": "Sound, screens, lights and crew for conferences and special occasions.",
    "label": "A conference stage with a large screen, speakers pulsing with sound and stage lights sweeping.",
    "svg": "<path d=\"M120 0 L60 300 L180 300 Z\" fill=\"var(--accent)\" opacity=\".18\" class=\"sc-sweep\" style=\"transform-origin:120px 0\"/>\n<path d=\"M440 0 L380 300 L500 300 Z\" fill=\"var(--accent)\" opacity=\".18\" class=\"sc-sweep\" style=\"transform-origin:440px 0;animation-delay:-1.2s\"/>\n<rect x=\"150\" y=\"50\" width=\"260\" height=\"146\" rx=\"10\" fill=\"var(--text)\" class=\"sc-pop\"/>\n<rect x=\"162\" y=\"62\" width=\"236\" height=\"122\" rx=\"6\" fill=\"var(--accent)\" class=\"sc-pop\" style=\"animation-delay:.25s\"/>\n<text x=\"280\" y=\"120\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"var(--on-accent)\" font-family=\"Inter,sans-serif\" class=\"sc-pop\" style=\"animation-delay:.45s\">Annual Summit</text>\n<text x=\"280\" y=\"146\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--on-accent)\" font-family=\"Inter,sans-serif\" class=\"sc-pop\" style=\"animation-delay:.6s\">Live · streamed online</text>\n<rect x=\"60\" y=\"300\" width=\"440\" height=\"28\" rx=\"4\" fill=\"var(--text)\"/>\n<g class=\"sc-pop\" style=\"animation-delay:.3s\"><rect x=\"62\" y=\"190\" width=\"56\" height=\"108\" rx=\"8\" fill=\"var(--text)\"/><circle cx=\"90\" cy=\"222\" r=\"14\" fill=\"var(--faint)\" class=\"sc-thump\"/><circle cx=\"90\" cy=\"268\" r=\"18\" fill=\"var(--faint)\" class=\"sc-thump\" style=\"animation-delay:.2s\"/></g>\n<g class=\"sc-pop\" style=\"animation-delay:.3s\"><rect x=\"442\" y=\"190\" width=\"56\" height=\"108\" rx=\"8\" fill=\"var(--text)\"/><circle cx=\"470\" cy=\"222\" r=\"14\" fill=\"var(--faint)\" class=\"sc-thump\"/><circle cx=\"470\" cy=\"268\" r=\"18\" fill=\"var(--faint)\" class=\"sc-thump\" style=\"animation-delay:.2s\"/></g>\n<rect x=\"262\" y=\"230\" width=\"36\" height=\"70\" rx=\"4\" fill=\"var(--surface)\" stroke=\"var(--border2)\"/>\n<g fill=\"var(--accent)\"><rect x=\"180\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.00s;transform-origin:187px 375px\"/><rect x=\"204\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.15s;transform-origin:211px 375px\"/><rect x=\"228\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.30s;transform-origin:235px 375px\"/><rect x=\"252\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.45s;transform-origin:259px 375px\"/><rect x=\"276\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.60s;transform-origin:283px 375px\"/><rect x=\"300\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.00s;transform-origin:307px 375px\"/><rect x=\"324\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.15s;transform-origin:331px 375px\"/><rect x=\"348\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.30s;transform-origin:355px 375px\"/><rect x=\"372\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.45s;transform-origin:379px 375px\"/></g>"
  },
  {
    "slug": "software-digital",
    "title": "Software & digital",
    "line": "Custom software and digital processes, from first sketch to everyday tool.",
    "label": "A web dashboard building itself: sidebar, bar chart growing and a line chart drawing across.",
    "svg": "<rect x=\"40\" y=\"24\" width=\"480\" height=\"330\" rx=\"14\" fill=\"var(--surface)\" stroke=\"var(--border2)\" class=\"sc-pop\"/>\n<rect x=\"40\" y=\"24\" width=\"480\" height=\"34\" rx=\"14\" fill=\"var(--text)\"/><rect x=\"40\" y=\"44\" width=\"480\" height=\"14\" fill=\"var(--text)\"/>\n<circle cx=\"62\" cy=\"41\" r=\"5\" fill=\"#E3342F\"/><circle cx=\"80\" cy=\"41\" r=\"5\" fill=\"#FFB020\"/><circle cx=\"98\" cy=\"41\" r=\"5\" fill=\"#3DDC84\"/>\n<g class=\"sc-slide\" style=\"animation-delay:.2s\"><rect x=\"56\" y=\"74\" width=\"90\" height=\"264\" rx=\"8\" fill=\"var(--bg)\"/><rect x=\"68\" y=\"90\" width=\"66\" height=\"10\" rx=\"5\" fill=\"var(--accent)\"/><rect x=\"68\" y=\"112\" width=\"56\" height=\"8\" rx=\"4\" fill=\"var(--faint)\" opacity=\".5\"/><rect x=\"68\" y=\"130\" width=\"62\" height=\"8\" rx=\"4\" fill=\"var(--faint)\" opacity=\".5\"/><rect x=\"68\" y=\"148\" width=\"48\" height=\"8\" rx=\"4\" fill=\"var(--faint)\" opacity=\".5\"/></g>\n<g class=\"sc-pop\" style=\"animation-delay:.35s\"><rect x=\"162\" y=\"74\" width=\"106\" height=\"60\" rx=\"8\" fill=\"var(--bg)\"/><text x=\"176\" y=\"100\" font-size=\"11\" fill=\"var(--faint)\" font-family=\"Inter,sans-serif\">Requests</text><text x=\"176\" y=\"122\" font-size=\"20\" font-weight=\"800\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">128</text></g>\n<g class=\"sc-pop\" style=\"animation-delay:.45s\"><rect x=\"280\" y=\"74\" width=\"106\" height=\"60\" rx=\"8\" fill=\"var(--bg)\"/><text x=\"294\" y=\"100\" font-size=\"11\" fill=\"var(--faint)\" font-family=\"Inter,sans-serif\">Approved</text><text x=\"294\" y=\"122\" font-size=\"20\" font-weight=\"800\" fill=\"var(--accent)\" font-family=\"Inter,sans-serif\">96%</text></g>\n<g class=\"sc-pop\" style=\"animation-delay:.55s\"><rect x=\"398\" y=\"74\" width=\"106\" height=\"60\" rx=\"8\" fill=\"var(--bg)\"/><text x=\"412\" y=\"100\" font-size=\"11\" fill=\"var(--faint)\" font-family=\"Inter,sans-serif\">Time saved</text><text x=\"412\" y=\"122\" font-size=\"20\" font-weight=\"800\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">4 h/wk</text></g>\n<rect x=\"162\" y=\"148\" width=\"342\" height=\"190\" rx=\"8\" fill=\"var(--bg)\"/><rect x=\"184\" y=\"258\" width=\"26\" height=\"60\" rx=\"4\" fill=\"var(--accent)\" opacity=\".35\" class=\"sc-grow\" style=\"animation-delay:0.60s;transform-origin:197px 318px\"/><rect x=\"228\" y=\"228\" width=\"26\" height=\"90\" rx=\"4\" fill=\"var(--accent)\" opacity=\".35\" class=\"sc-grow\" style=\"animation-delay:0.68s;transform-origin:241px 318px\"/><rect x=\"272\" y=\"244\" width=\"26\" height=\"74\" rx=\"4\" fill=\"var(--accent)\" opacity=\".35\" class=\"sc-grow\" style=\"animation-delay:0.76s;transform-origin:285px 318px\"/><rect x=\"316\" y=\"198\" width=\"26\" height=\"120\" rx=\"4\" fill=\"var(--accent)\" opacity=\".35\" class=\"sc-grow\" style=\"animation-delay:0.84s;transform-origin:329px 318px\"/><rect x=\"360\" y=\"214\" width=\"26\" height=\"104\" rx=\"4\" fill=\"var(--accent)\" opacity=\".35\" class=\"sc-grow\" style=\"animation-delay:0.92s;transform-origin:373px 318px\"/><rect x=\"404\" y=\"178\" width=\"26\" height=\"140\" rx=\"4\" fill=\"var(--accent)\" opacity=\".35\" class=\"sc-grow\" style=\"animation-delay:1.00s;transform-origin:417px 318px\"/><rect x=\"448\" y=\"168\" width=\"26\" height=\"150\" rx=\"4\" fill=\"var(--accent)\" opacity=\".35\" class=\"sc-grow\" style=\"animation-delay:1.08s;transform-origin:461px 318px\"/><path d=\"M184 280 L228 250 L272 262 L316 214 L360 226 L404 180 L448 168 L484 150\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"sc-draw\" pathLength=\"1\"/>"
  },
  {
    "slug": "vivanet-care",
    "title": "Vivanet Care",
    "line": "After installation, we stay on as your AV department.",
    "label": "A support checklist ticking off one item at a time until every system shows green.",
    "svg": "<rect x=\"60\" y=\"30\" width=\"300\" height=\"320\" rx=\"16\" fill=\"var(--surface)\" stroke=\"var(--border2)\" class=\"sc-pop\"/>\n<text x=\"84\" y=\"70\" font-size=\"17\" font-weight=\"800\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">Monthly check · Westlands HQ</text><g class=\"sc-slide\" style=\"animation-delay:0.20s\"><rect x=\"84\" y=\"92\" width=\"252\" height=\"46\" rx=\"10\" fill=\"var(--bg)\"/><circle cx=\"108\" cy=\"115\" r=\"12\" fill=\"var(--accent)\" class=\"sc-pop\" style=\"animation-delay:0.55s\"/><path d=\"M102 115 l5 5 l9 -10\" stroke=\"var(--on-accent)\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\" class=\"sc-draw\" pathLength=\"1\" style=\"animation-delay:0.65s\"/><text x=\"132\" y=\"120\" font-size=\"14\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">Boardroom cameras & mics</text></g><g class=\"sc-slide\" style=\"animation-delay:0.55s\"><rect x=\"84\" y=\"152\" width=\"252\" height=\"46\" rx=\"10\" fill=\"var(--bg)\"/><circle cx=\"108\" cy=\"175\" r=\"12\" fill=\"var(--accent)\" class=\"sc-pop\" style=\"animation-delay:0.90s\"/><path d=\"M102 175 l5 5 l9 -10\" stroke=\"var(--on-accent)\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\" class=\"sc-draw\" pathLength=\"1\" style=\"animation-delay:1.00s\"/><text x=\"132\" y=\"180\" font-size=\"14\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">Displays & room control</text></g><g class=\"sc-slide\" style=\"animation-delay:0.90s\"><rect x=\"84\" y=\"212\" width=\"252\" height=\"46\" rx=\"10\" fill=\"var(--bg)\"/><circle cx=\"108\" cy=\"235\" r=\"12\" fill=\"var(--accent)\" class=\"sc-pop\" style=\"animation-delay:1.25s\"/><path d=\"M102 235 l5 5 l9 -10\" stroke=\"var(--on-accent)\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\" class=\"sc-draw\" pathLength=\"1\" style=\"animation-delay:1.35s\"/><text x=\"132\" y=\"240\" font-size=\"14\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">CCTV recording</text></g><g class=\"sc-slide\" style=\"animation-delay:1.25s\"><rect x=\"84\" y=\"272\" width=\"252\" height=\"46\" rx=\"10\" fill=\"var(--bg)\"/><circle cx=\"108\" cy=\"295\" r=\"12\" fill=\"var(--accent)\" class=\"sc-pop\" style=\"animation-delay:1.60s\"/><path d=\"M102 295 l5 5 l9 -10\" stroke=\"var(--on-accent)\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\" class=\"sc-draw\" pathLength=\"1\" style=\"animation-delay:1.70s\"/><text x=\"132\" y=\"300\" font-size=\"14\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">Firmware updates</text></g><g class=\"sc-pop\" style=\"animation-delay:1.9s\"><rect x=\"384\" y=\"120\" width=\"140\" height=\"140\" rx=\"70\" fill=\"var(--accent)\"/><path d=\"M424 190 l20 20 l40 -44\" stroke=\"var(--on-accent)\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"sc-draw\" pathLength=\"1\" style=\"animation-delay:2.1s\"/></g>\n<text x=\"454\" y=\"296\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\" class=\"sc-pop\" style=\"animation-delay:2.2s\">All systems OK</text>"
  }
];
