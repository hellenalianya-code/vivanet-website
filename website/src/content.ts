// Site content. Edit text here; every page reads from this file.
export type ServiceItem = { title: string; body: string };
export type Service = {
  slug: string; nav: string; name: string; headline: string; intro: string; photo: string;
  /** Search-result description (about 150 characters). Falls back to `intro`. */
  description?: string;
  items: ServiceItem[]; note: string; related: string[];
  cta: { title: string; body: string; button: string };
};
/** A scene is either an animated SVG illustration (svg) or a full-width photo (photo). */
/** `seconds`: how long the showcase stays on this scene (default 5.5). */
export type Scene = { slug: string; title: string; line: string; label: string; svg: string; photo?: string; seconds?: number };

export const COMPANY = {
  name: 'Vivanet Solutions',
  since: 2013,
  address: ['Madonna House, 3rd Floor', 'Westlands Road, Nairobi'],
  hours: 'Mon–Fri, 8am–5pm',
  phone: '0769 404 537',
  phoneHref: 'tel:+254769404537',
  /** WhatsApp chat with a greeting already typed (wa.me works on phones and WhatsApp Web). */
  whatsapp: `https://wa.me/254769404537?text=${encodeURIComponent('Hello Vivanet, I found you on your website and would like to ask about ')}`,
  email: 'hellenalianya@gmail.com',
  instagram: 'https://www.instagram.com/vivanetsolutions/',
  platforms: 'Microsoft Teams · Zoom · Google Meet · Webex',
  /** Google Maps: Vivanet's own business listing (Third Floor, Madonna House, Westlands Rd). */
  map: {
    embed: 'https://maps.google.com/maps?q=Vivanet+Solutions+Ltd,+Madonna+House,+Westlands+Rd,+Nairobi&t=&z=16&ie=UTF8&iwloc=&output=embed',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=Vivanet+Solutions+Ltd,+Madonna+House,+Westlands+Rd,+Nairobi&destination_place_id=ChIJ9RwWqO8XLxgRCgWpS0j7NR4',
    open: 'https://www.google.com/maps/search/?api=1&query=Vivanet+Solutions+Ltd&query_place_id=ChIJ9RwWqO8XLxgRCgWpS0j7NR4',
  },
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
    "description": "Video conferencing for boardrooms and meeting rooms in Nairobi: cameras, microphones, displays and control for Teams and Zoom, installed and supported.",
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
    "description": "Unified communications in Kenya: phone systems, Microsoft Teams and Zoom set up as one system so your people can reach each other from any room or device.",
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
    "description": "CCTV installation in Nairobi: security camera systems designed for your site, installed cleanly and kept recording, with live and recorded viewing.",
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
    "description": "Event AV hire in Nairobi: sound, screens, microphones and on-site technicians for corporate conferences, launches, trainings and special occasions.",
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
    "description": "Custom software and digital transformation in Kenya: we design digital processes for your organisation and build the software that runs them.",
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
    "note": "We build systems around how your organisation works. Our own platform, LearnReach, is below.",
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
    "description": "Vivanet Care: ongoing AV support in Nairobi. Our engineers look after your meeting rooms, cameras and systems so every meeting starts on time.",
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
    "seconds": 9,
    "title": "AV & video conferencing",
    "line": "Boardrooms with cameras, microphones and displays, ready the moment you walk in.",
    "label": "A live video meeting on a boardroom screen: five participants on camera taking turns to speak, the active speaker highlighted, a LIVE badge and call controls.",
    "svg": "<defs><linearGradient id=\"av-bot\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#000\" stop-opacity=\".5\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"av-join\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2F5BEA\"/><stop offset=\"1\" stop-color=\"#1E3FAE\"/></linearGradient><filter id=\"av-glow\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"140%\"><feGaussianBlur stdDeviation=\"3.5\"/></filter><clipPath id=\"av-tclip\"><rect x=\"190\" y=\"30\" width=\"16\" height=\"11.5\"/></clipPath><clipPath id=\"av-c0\"><rect x=\"32\" y=\"60\" width=\"160\" height=\"112\" rx=\"8\"/></clipPath><clipPath id=\"av-c1\"><rect x=\"200\" y=\"60\" width=\"160\" height=\"112\" rx=\"8\"/></clipPath><clipPath id=\"av-c2\"><rect x=\"368\" y=\"60\" width=\"160\" height=\"112\" rx=\"8\"/></clipPath><clipPath id=\"av-c3\"><rect x=\"32\" y=\"180\" width=\"160\" height=\"112\" rx=\"8\"/></clipPath><clipPath id=\"av-c4\"><rect x=\"200\" y=\"180\" width=\"160\" height=\"112\" rx=\"8\"/></clipPath><clipPath id=\"av-c5\"><rect x=\"368\" y=\"180\" width=\"160\" height=\"112\" rx=\"8\"/></clipPath></defs><g class=\"sc-pop\" style=\"animation-delay:.02s\"><path fill-rule=\"evenodd\" fill=\"#0F1A2E\" d=\"M36,16h488a16,16 0 0 1 16,16v262a16,16 0 0 1 -16,16h-488a16,16 0 0 1 -16,-16v-262a16,16 0 0 1 16,-16z M40,60h144a8,8 0 0 1 8,8v96a8,8 0 0 1 -8,8h-144a8,8 0 0 1 -8,-8v-96a8,8 0 0 1 8,-8z M208,60h144a8,8 0 0 1 8,8v96a8,8 0 0 1 -8,8h-144a8,8 0 0 1 -8,-8v-96a8,8 0 0 1 8,-8z M376,60h144a8,8 0 0 1 8,8v96a8,8 0 0 1 -8,8h-144a8,8 0 0 1 -8,-8v-96a8,8 0 0 1 8,-8z M40,180h144a8,8 0 0 1 8,8v96a8,8 0 0 1 -8,8h-144a8,8 0 0 1 -8,-8v-96a8,8 0 0 1 8,-8z M208,180h144a8,8 0 0 1 8,8v96a8,8 0 0 1 -8,8h-144a8,8 0 0 1 -8,-8v-96a8,8 0 0 1 8,-8z\"/><g transform=\"translate(40,35)\"><rect x=\"-7\" y=\"-5\" width=\"10\" height=\"10\" rx=\"2\" fill=\"#22C55E\"/><path d=\"M3,-2 8,-5 8,5 3,2z\" fill=\"#22C55E\"/></g><text x=\"56\" y=\"39\" font-size=\"11\" font-weight=\"600\" fill=\"#E5E9F2\" font-family=\"Inter,sans-serif\">Meeting in progress <tspan fill-opacity=\".6\">\u00b7</tspan></text><g font-size=\"10.5\" fill=\"#E5E9F2\" font-family=\"IBM Plex Mono,monospace\"><text x=\"173\" y=\"39\">00:</text><g clip-path=\"url(#av-tclip)\"><g class=\"sc-tick6\"><text x=\"191.5\" y=\"39\">0</text><text x=\"191.5\" y=\"50\">1</text><text x=\"191.5\" y=\"61\">2</text><text x=\"191.5\" y=\"72\">3</text><text x=\"191.5\" y=\"83\">4</text><text x=\"191.5\" y=\"94\">5</text></g><g class=\"sc-tick10\"><text x=\"197.8\" y=\"39\">0</text><text x=\"197.8\" y=\"50\">1</text><text x=\"197.8\" y=\"61\">2</text><text x=\"197.8\" y=\"72\">3</text><text x=\"197.8\" y=\"83\">4</text><text x=\"197.8\" y=\"94\">5</text><text x=\"197.8\" y=\"105\">6</text><text x=\"197.8\" y=\"116\">7</text><text x=\"197.8\" y=\"127\">8</text><text x=\"197.8\" y=\"138\">9</text></g></g></g><rect x=\"470\" y=\"26\" width=\"56\" height=\"22\" rx=\"11\" fill=\"#EF4444\"/><circle cx=\"483\" cy=\"37\" r=\"4\" fill=\"#FFFFFF\" class=\"sc-rec\"/><text x=\"491\" y=\"41\" font-size=\"11\" font-weight=\"800\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">LIVE</text></g><g class=\"sc-pop av-tile is-spk\" data-turn=\"0\" style=\"animation-delay:0.10s\"><g clip-path=\"url(#av-c0)\"><image href=\"/av/v1.jpg\" x=\"32\" y=\"60\" width=\"160\" height=\"112\" preserveAspectRatio=\"xMidYMid slice\" class=\"av-poster\"/><rect class=\"av-vslot\" data-src=\"/av/v1\" data-r=\"8\" x=\"32\" y=\"60\" width=\"160\" height=\"112\" fill=\"none\"/><rect x=\"32\" y=\"142\" width=\"160\" height=\"30\" fill=\"url(#av-bot)\"/></g><g class=\"av-on\"><rect x=\"31\" y=\"59\" width=\"162\" height=\"114\" rx=\"9\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"4\" filter=\"url(#av-glow)\" opacity=\".9\"/><rect x=\"32\" y=\"60\" width=\"160\" height=\"112\" rx=\"8\" fill=\"none\" stroke=\"#7DB4FF\" stroke-width=\"2.2\"/><circle cx=\"177\" cy=\"75\" r=\"9.5\" fill=\"#2F6BFF\"/><rect x=\"171.4\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.00s\"/><rect x=\"174.2\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.13s\"/><rect x=\"177.0\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.26s\"/><rect x=\"179.8\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.39s\"/><rect x=\"182.6\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.52s\"/></g><g transform=\"translate(38,150)\"><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#000\" fill-opacity=\".55\"/><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#2F6BFF\" class=\"av-on\"/><g transform=\"translate(10,8) scale(.95)\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.1\" stroke-linecap=\"round\"><path d=\"M0,-4.2a1.9,1.9 0 0 1 1.9,1.9v2.4a1.9,1.9 0 0 1-3.8,0v-2.4A1.9,1.9 0 0 1 0,-4.2zM-3.2,0.4a3.2,3.2 0 0 0 6.4,0M0,3.6v1.8\"/><path d=\"M-4,-4 4,4\" class=\"av-off\"/></g><text x=\"19\" y=\"11.4\" font-size=\"8.6\" font-weight=\"600\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">Sarah Kimani</text></g></g><g class=\"sc-pop av-tile\" data-turn=\"1\" style=\"animation-delay:0.18s\"><g clip-path=\"url(#av-c1)\"><image href=\"/av/v2.jpg\" x=\"200\" y=\"60\" width=\"160\" height=\"112\" preserveAspectRatio=\"xMidYMid slice\" class=\"av-poster\"/><rect class=\"av-vslot\" data-src=\"/av/v2\" data-r=\"8\" x=\"200\" y=\"60\" width=\"160\" height=\"112\" fill=\"none\"/><rect x=\"200\" y=\"142\" width=\"160\" height=\"30\" fill=\"url(#av-bot)\"/></g><g class=\"av-on\"><rect x=\"199\" y=\"59\" width=\"162\" height=\"114\" rx=\"9\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"4\" filter=\"url(#av-glow)\" opacity=\".9\"/><rect x=\"200\" y=\"60\" width=\"160\" height=\"112\" rx=\"8\" fill=\"none\" stroke=\"#7DB4FF\" stroke-width=\"2.2\"/><circle cx=\"345\" cy=\"75\" r=\"9.5\" fill=\"#2F6BFF\"/><rect x=\"339.4\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.00s\"/><rect x=\"342.2\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.13s\"/><rect x=\"345.0\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.26s\"/><rect x=\"347.8\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.39s\"/><rect x=\"350.6\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.52s\"/></g><g transform=\"translate(206,150)\"><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#000\" fill-opacity=\".55\"/><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#2F6BFF\" class=\"av-on\"/><g transform=\"translate(10,8) scale(.95)\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.1\" stroke-linecap=\"round\"><path d=\"M0,-4.2a1.9,1.9 0 0 1 1.9,1.9v2.4a1.9,1.9 0 0 1-3.8,0v-2.4A1.9,1.9 0 0 1 0,-4.2zM-3.2,0.4a3.2,3.2 0 0 0 6.4,0M0,3.6v1.8\"/><path d=\"M-4,-4 4,4\" class=\"av-off\"/></g><text x=\"19\" y=\"11.4\" font-size=\"8.6\" font-weight=\"600\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">James Mwangi</text></g></g><g class=\"sc-pop av-tile\" data-turn=\"3\" style=\"animation-delay:0.26s\"><g clip-path=\"url(#av-c2)\"><image href=\"/av/v3.jpg\" x=\"368\" y=\"60\" width=\"160\" height=\"112\" preserveAspectRatio=\"xMidYMid slice\" class=\"av-poster\"/><rect class=\"av-vslot\" data-src=\"/av/v3\" data-r=\"8\" x=\"368\" y=\"60\" width=\"160\" height=\"112\" fill=\"none\"/><rect x=\"368\" y=\"142\" width=\"160\" height=\"30\" fill=\"url(#av-bot)\"/></g><g class=\"av-on\"><rect x=\"367\" y=\"59\" width=\"162\" height=\"114\" rx=\"9\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"4\" filter=\"url(#av-glow)\" opacity=\".9\"/><rect x=\"368\" y=\"60\" width=\"160\" height=\"112\" rx=\"8\" fill=\"none\" stroke=\"#7DB4FF\" stroke-width=\"2.2\"/><circle cx=\"513\" cy=\"75\" r=\"9.5\" fill=\"#2F6BFF\"/><rect x=\"507.4\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.00s\"/><rect x=\"510.2\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.13s\"/><rect x=\"513.0\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.26s\"/><rect x=\"515.8\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.39s\"/><rect x=\"518.6\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.52s\"/></g><g transform=\"translate(374,150)\"><rect width=\"75.7\" height=\"16\" rx=\"8\" fill=\"#000\" fill-opacity=\".55\"/><rect width=\"75.7\" height=\"16\" rx=\"8\" fill=\"#2F6BFF\" class=\"av-on\"/><g transform=\"translate(10,8) scale(.95)\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.1\" stroke-linecap=\"round\"><path d=\"M0,-4.2a1.9,1.9 0 0 1 1.9,1.9v2.4a1.9,1.9 0 0 1-3.8,0v-2.4A1.9,1.9 0 0 1 0,-4.2zM-3.2,0.4a3.2,3.2 0 0 0 6.4,0M0,3.6v1.8\"/><path d=\"M-4,-4 4,4\" class=\"av-off\"/></g><text x=\"19\" y=\"11.4\" font-size=\"8.6\" font-weight=\"600\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">Grace Njeri</text></g></g><g class=\"sc-pop av-tile\" data-turn=\"4\" style=\"animation-delay:0.34s\"><g clip-path=\"url(#av-c3)\"><image href=\"/av/v4.jpg\" x=\"32\" y=\"180\" width=\"160\" height=\"112\" preserveAspectRatio=\"xMidYMid slice\" class=\"av-poster\"/><rect class=\"av-vslot\" data-src=\"/av/v4\" data-r=\"8\" x=\"32\" y=\"180\" width=\"160\" height=\"112\" fill=\"none\"/><rect x=\"32\" y=\"262\" width=\"160\" height=\"30\" fill=\"url(#av-bot)\"/></g><g class=\"av-on\"><rect x=\"31\" y=\"179\" width=\"162\" height=\"114\" rx=\"9\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"4\" filter=\"url(#av-glow)\" opacity=\".9\"/><rect x=\"32\" y=\"180\" width=\"160\" height=\"112\" rx=\"8\" fill=\"none\" stroke=\"#7DB4FF\" stroke-width=\"2.2\"/><circle cx=\"177\" cy=\"195\" r=\"9.5\" fill=\"#2F6BFF\"/><rect x=\"171.4\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.00s\"/><rect x=\"174.2\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.13s\"/><rect x=\"177.0\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.26s\"/><rect x=\"179.8\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.39s\"/><rect x=\"182.6\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.52s\"/></g><g transform=\"translate(38,270)\"><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#000\" fill-opacity=\".55\"/><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#2F6BFF\" class=\"av-on\"/><g transform=\"translate(10,8) scale(.95)\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.1\" stroke-linecap=\"round\"><path d=\"M0,-4.2a1.9,1.9 0 0 1 1.9,1.9v2.4a1.9,1.9 0 0 1-3.8,0v-2.4A1.9,1.9 0 0 1 0,-4.2zM-3.2,0.4a3.2,3.2 0 0 0 6.4,0M0,3.6v1.8\"/><path d=\"M-4,-4 4,4\" class=\"av-off\"/></g><text x=\"19\" y=\"11.4\" font-size=\"8.6\" font-weight=\"600\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">Peter Otieno</text></g></g><g class=\"sc-pop av-tile\" data-turn=\"2\" style=\"animation-delay:0.42s\"><g clip-path=\"url(#av-c4)\"><image href=\"/av/v5.jpg\" x=\"200\" y=\"180\" width=\"160\" height=\"112\" preserveAspectRatio=\"xMidYMid slice\" class=\"av-poster\"/><rect class=\"av-vslot\" data-src=\"/av/v5\" data-r=\"8\" x=\"200\" y=\"180\" width=\"160\" height=\"112\" fill=\"none\"/><rect x=\"200\" y=\"262\" width=\"160\" height=\"30\" fill=\"url(#av-bot)\"/></g><g class=\"av-on\"><rect x=\"199\" y=\"179\" width=\"162\" height=\"114\" rx=\"9\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"4\" filter=\"url(#av-glow)\" opacity=\".9\"/><rect x=\"200\" y=\"180\" width=\"160\" height=\"112\" rx=\"8\" fill=\"none\" stroke=\"#7DB4FF\" stroke-width=\"2.2\"/><circle cx=\"345\" cy=\"195\" r=\"9.5\" fill=\"#2F6BFF\"/><rect x=\"339.4\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.00s\"/><rect x=\"342.2\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.13s\"/><rect x=\"345.0\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.26s\"/><rect x=\"347.8\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.39s\"/><rect x=\"350.6\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.52s\"/></g><g transform=\"translate(206,270)\"><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#000\" fill-opacity=\".55\"/><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#2F6BFF\" class=\"av-on\"/><g transform=\"translate(10,8) scale(.95)\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.1\" stroke-linecap=\"round\"><path d=\"M0,-4.2a1.9,1.9 0 0 1 1.9,1.9v2.4a1.9,1.9 0 0 1-3.8,0v-2.4A1.9,1.9 0 0 1 0,-4.2zM-3.2,0.4a3.2,3.2 0 0 0 6.4,0M0,3.6v1.8\"/><path d=\"M-4,-4 4,4\" class=\"av-off\"/></g><text x=\"19\" y=\"11.4\" font-size=\"8.6\" font-weight=\"600\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">Mary Wanjiku</text></g></g><g class=\"sc-pop\" style=\"animation-delay:0.50s\"><rect x=\"368\" y=\"180\" width=\"160\" height=\"112\" rx=\"8\" fill=\"url(#av-join)\"/><g transform=\"translate(448.0,224)\"><g fill=\"#FFFFFF\" fill-opacity=\".75\"><circle cx=\"-12\" cy=\"-6\" r=\"5\"/><path d=\"M-21,9c0-6 4-9.5 9-9.5s9,3.5 9,9.5z\"/><circle cx=\"12\" cy=\"-6\" r=\"5\"/><path d=\"M3,9c0-6 4-9.5 9-9.5s9,3.5 9,9.5z\"/></g><g fill=\"#FFFFFF\" stroke=\"#2647C4\" stroke-width=\"2.2\"><circle cx=\"0\" cy=\"-8\" r=\"6.5\"/><path d=\"M-12,12c0-8 5.4-12.5 12-12.5s12,4.5 12,12.5z\"/></g></g><text x=\"448.0\" y=\"263\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">+6 joined</text></g><g class=\"sc-fadeup\" style=\"animation-delay:.6s\"><g transform=\"translate(196,334)\"><circle r=\"16\" fill=\"#1F2A3D\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" transform=\"scale(1.35)\"><path d=\"M0,-4.2a1.9,1.9 0 0 1 1.9,1.9v2.4a1.9,1.9 0 0 1-3.8,0v-2.4A1.9,1.9 0 0 1 0,-4.2zM-3.2,0.4a3.2,3.2 0 0 0 6.4,0M0,3.6v1.8\"/></g></g><g transform=\"translate(238,334)\"><circle r=\"16\" fill=\"#1F2A3D\"/><g fill=\"#fff\"><rect x=\"-8\" y=\"-5\" width=\"11\" height=\"10\" rx=\"2\"/><path d=\"M4,-2 9,-5 9,5 4,2z\"/></g></g><g transform=\"translate(280,334)\"><circle r=\"16\" fill=\"#1F2A3D\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"><rect x=\"-8\" y=\"-6\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M-3,2 0,-2 3,2M0,-2v5\" stroke-linecap=\"round\"/></g></g><g transform=\"translate(322,334)\"><circle r=\"16\" fill=\"#4B5563\"/><g fill=\"#fff\"><circle cx=\"-5\" r=\"1.7\"/><circle r=\"1.7\"/><circle cx=\"5\" r=\"1.7\"/></g></g><g transform=\"translate(364,334)\"><circle r=\"16\" fill=\"#EF4444\"/><path d=\"M-9,1c5-5 13-5 18,0l-2,3-4-1v-2c-2-1-4-1-6,0v2l-4,1z\" fill=\"#fff\"/></g></g><g class=\"sc-fadeup\" style=\"animation-delay:.8s\"><rect x=\"190\" y=\"360\" width=\"180\" height=\"30\" rx=\"15\" fill=\"var(--surface)\" stroke=\"var(--border)\"/><circle cx=\"208\" cy=\"375\" r=\"2.6\" fill=\"var(--faint, #A3AEC2)\"/><circle cx=\"220\" cy=\"375\" r=\"2.6\" fill=\"var(--faint, #A3AEC2)\"/><circle cx=\"340\" cy=\"375\" r=\"2.6\" fill=\"var(--faint, #A3AEC2)\"/><circle cx=\"352\" cy=\"375\" r=\"2.6\" fill=\"var(--faint, #A3AEC2)\"/><rect x=\"248\" y=\"372.0\" width=\"4\" height=\"6\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.00s\"/><rect x=\"256\" y=\"370.0\" width=\"4\" height=\"10\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.14s\"/><rect x=\"264\" y=\"368.0\" width=\"4\" height=\"14\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.28s\"/><rect x=\"272\" y=\"366.0\" width=\"4\" height=\"18\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.42s\"/><rect x=\"280\" y=\"364.0\" width=\"4\" height=\"22\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.56s\"/><rect x=\"288\" y=\"366.0\" width=\"4\" height=\"18\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.00s\"/><rect x=\"296\" y=\"368.0\" width=\"4\" height=\"14\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.14s\"/><rect x=\"304\" y=\"370.0\" width=\"4\" height=\"10\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.28s\"/><rect x=\"312\" y=\"372.0\" width=\"4\" height=\"6\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.42s\"/></g>"
  },
  {
    "slug": "unified-communications",
    "seconds": 9,
    "title": "Unified communications",
    "line": "Phones, Teams and Zoom on one system, so everyone can reach everyone.",
    "label": "A call reaches a desk phone, travels through the UC hub to a mobile phone, then opens as a Teams meeting on a laptop; status cards show each device connecting.",
    "svg": "<defs><linearGradient id=\"uc-bg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#F7F9FE\"/><stop offset=\"1\" stop-color=\"#E6EDFB\"/></linearGradient><radialGradient id=\"uc-hub\" cx=\".4\" cy=\".35\" r=\".75\"><stop offset=\"0\" stop-color=\"#3D7BFF\"/><stop offset=\".7\" stop-color=\"#1F4FE0\"/><stop offset=\"1\" stop-color=\"#1638B8\"/></radialGradient><radialGradient id=\"uc-halo\"><stop offset=\".55\" stop-color=\"#5B8CFF\" stop-opacity=\".35\"/><stop offset=\"1\" stop-color=\"#5B8CFF\" stop-opacity=\"0\"/></radialGradient><filter id=\"uc-sh\" x=\"-20%\" y=\"-30%\" width=\"140%\" height=\"170%\"><feDropShadow dx=\"0\" dy=\"3\" stdDeviation=\"4\" flood-color=\"#1E3A8A\" flood-opacity=\".14\"/></filter><filter id=\"uc-glow\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\"><feGaussianBlur stdDeviation=\"2.2\"/></filter><clipPath id=\"uc-scr\"><rect x=\"376.2\" y=\"67.5\" width=\"151\" height=\"92\" rx=\"2\"/></clipPath></defs><path fill-rule=\"evenodd\" fill=\"url(#uc-bg)\" d=\"M30,4h500a22,22 0 0 1 22,22v348a22,22 0 0 1 -22,22h-500a22,22 0 0 1 -22,-22v-348a22,22 0 0 1 22,-22z M376.7,68h150v91h-150z\"/><path d=\"M168,116 C196,118 212,138 232,152\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-dasharray=\"2.5 5\" class=\"uc-flow\"/><path d=\"M303,150 C318,140 326,132 340,126\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-dasharray=\"2.5 5\" class=\"uc-flow\"/><path d=\"M267,197 C268,210 270,222 275,236\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-dasharray=\"2.5 5\" class=\"uc-flow\"/><path d=\"M190,297 C210,298 225,294 240,292\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-dasharray=\"2.5 5\" class=\"uc-flow\"/><path d=\"M326,290 C330,289 333,288 336,288\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-dasharray=\"2.5 5\" class=\"uc-flow\"/><g class=\"uc-win4\"><path d=\"M168,116 C196,118 212,138 232,152\" fill=\"none\" stroke=\"#3B82F6\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".55\" filter=\"url(#uc-glow)\"/><path d=\"M303,150 C318,140 326,132 340,126\" fill=\"none\" stroke=\"#3B82F6\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".55\" filter=\"url(#uc-glow)\"/><path d=\"M267,197 C268,210 270,222 275,236\" fill=\"none\" stroke=\"#3B82F6\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".55\" filter=\"url(#uc-glow)\"/><path d=\"M190,297 C210,298 225,294 240,292\" fill=\"none\" stroke=\"#3B82F6\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".55\" filter=\"url(#uc-glow)\"/><path d=\"M326,290 C330,289 333,288 336,288\" fill=\"none\" stroke=\"#3B82F6\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".55\" filter=\"url(#uc-glow)\"/></g><path d=\"M168,116 C196,118 212,138 232,152\" pathLength=\"100\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"14 200\" class=\"uc-pk1\" filter=\"url(#uc-glow)\"/><path d=\"M168,116 C196,118 212,138 232,152\" pathLength=\"100\" fill=\"none\" stroke=\"#2563EB\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"14 200\" class=\"uc-pk1\"/><path d=\"M267,197 C268,210 270,222 275,236\" pathLength=\"100\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"14 200\" class=\"uc-pk2\" filter=\"url(#uc-glow)\"/><path d=\"M267,197 C268,210 270,222 275,236\" pathLength=\"100\" fill=\"none\" stroke=\"#2563EB\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"14 200\" class=\"uc-pk2\"/><path d=\"M303,150 C318,140 326,132 340,126\" pathLength=\"100\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"14 200\" class=\"uc-pk3\" filter=\"url(#uc-glow)\"/><path d=\"M303,150 C318,140 326,132 340,126\" pathLength=\"100\" fill=\"none\" stroke=\"#2563EB\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"14 200\" class=\"uc-pk3\"/><image href=\"/uc/phone.webp\" x=\"24\" y=\"72\" width=\"146\" height=\"117\" class=\"sc-pop\" style=\"animation-delay:.05s\"/><g class=\"uc-win1\"><rect x=\"98\" y=\"94\" width=\"42\" height=\"27\" rx=\"3\" fill=\"#7DB4FF\" opacity=\".45\" class=\"uc-blink\" filter=\"url(#uc-glow)\"/><g fill=\"none\" stroke=\"#2563EB\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M151,86 a8,8 0 0 1 0,14\" class=\"uc-wave\" style=\"animation-delay:0s\"/><path d=\"M157,81 a14,14 0 0 1 0,24\" class=\"uc-wave\" style=\"animation-delay:.18s\"/><path d=\"M163,76 a20,20 0 0 1 0,34\" class=\"uc-wave\" style=\"animation-delay:.36s\"/></g></g><image href=\"/uc/laptop.webp\" x=\"326\" y=\"60\" width=\"212\" height=\"132\" class=\"sc-pop\" style=\"animation-delay:.12s\"/><g clip-path=\"url(#uc-scr)\"><g class=\"av-tile is-spk\" data-turn=\"0\"><image href=\"/av/v2.jpg\" x=\"376.2\" y=\"67.5\" width=\"74.7\" height=\"45.2\" preserveAspectRatio=\"xMidYMid slice\" class=\"av-poster\"/><rect class=\"av-vslot\" data-src=\"/av/v2\" data-r=\"0\" x=\"376.2\" y=\"67.5\" width=\"74.7\" height=\"45.2\" fill=\"none\"/><rect x=\"376.8\" y=\"68.1\" width=\"73.5\" height=\"44.0\" fill=\"none\" stroke=\"#7DB4FF\" stroke-width=\"1.6\" class=\"av-on\"/></g><g class=\"av-tile\" data-turn=\"1\"><image href=\"/av/v3.jpg\" x=\"452.5\" y=\"67.5\" width=\"74.7\" height=\"45.2\" preserveAspectRatio=\"xMidYMid slice\" class=\"av-poster\"/><rect class=\"av-vslot\" data-src=\"/av/v3\" data-r=\"0\" x=\"452.5\" y=\"67.5\" width=\"74.7\" height=\"45.2\" fill=\"none\"/><rect x=\"453.1\" y=\"68.1\" width=\"73.5\" height=\"44.0\" fill=\"none\" stroke=\"#7DB4FF\" stroke-width=\"1.6\" class=\"av-on\"/></g><g class=\"av-tile\" data-turn=\"3\"><image href=\"/av/v4.jpg\" x=\"376.2\" y=\"114.3\" width=\"74.7\" height=\"45.2\" preserveAspectRatio=\"xMidYMid slice\" class=\"av-poster\"/><rect class=\"av-vslot\" data-src=\"/av/v4\" data-r=\"0\" x=\"376.2\" y=\"114.3\" width=\"74.7\" height=\"45.2\" fill=\"none\"/><rect x=\"376.8\" y=\"114.9\" width=\"73.5\" height=\"44.0\" fill=\"none\" stroke=\"#7DB4FF\" stroke-width=\"1.6\" class=\"av-on\"/></g><g class=\"av-tile\" data-turn=\"2\"><image href=\"/av/v1.jpg\" x=\"452.5\" y=\"114.3\" width=\"74.7\" height=\"45.2\" preserveAspectRatio=\"xMidYMid slice\" class=\"av-poster\"/><rect class=\"av-vslot\" data-src=\"/av/v1\" data-r=\"0\" x=\"452.5\" y=\"114.3\" width=\"74.7\" height=\"45.2\" fill=\"none\"/><rect x=\"453.1\" y=\"114.9\" width=\"73.5\" height=\"44.0\" fill=\"none\" stroke=\"#7DB4FF\" stroke-width=\"1.6\" class=\"av-on\"/></g><g class=\"uc-connect\"><rect x=\"376.2\" y=\"67.5\" width=\"151\" height=\"92\" fill=\"#0F1A2E\"/><circle cx=\"451.7\" cy=\"107.5\" r=\"9\" fill=\"none\" stroke=\"#3B82F6\" stroke-width=\"2.4\" stroke-dasharray=\"14 44\" class=\"uc-spin\"/><text x=\"451.7\" y=\"129.5\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"600\" fill=\"#A9C2FF\" font-family=\"Inter,sans-serif\">Joining Teams meeting\u2026</text></g></g><image href=\"/uc/mobile.webp\" x=\"236\" y=\"232\" width=\"92\" height=\"124\" class=\"sc-pop\" style=\"animation-delay:.2s\"/><g class=\"uc-win2\"><circle cx=\"264.6\" cy=\"331\" r=\"7\" fill=\"none\" stroke=\"#22C55E\" stroke-width=\"2\" class=\"uc-ripple\"/><circle cx=\"264.6\" cy=\"331\" r=\"7\" fill=\"none\" stroke=\"#22C55E\" stroke-width=\"2\" class=\"uc-ripple\" style=\"animation-delay:.5s\"/></g><g class=\"sc-pop\" style=\"animation-delay:.25s\"><circle cx=\"267\" cy=\"159\" r=\"58\" fill=\"url(#uc-halo)\" class=\"uc-halo\"/><circle cx=\"267\" cy=\"159\" r=\"46\" fill=\"none\" stroke=\"#93C5FD\" stroke-width=\"1.4\" opacity=\".7\" class=\"uc-orbit\"/><circle cx=\"267\" cy=\"159\" r=\"36\" fill=\"url(#uc-hub)\" stroke=\"#BFDBFE\" stroke-width=\"3\"/><circle cx=\"267\" cy=\"159\" r=\"36\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" class=\"uc-burst\"/><text x=\"267\" y=\"168\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"800\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\" letter-spacing=\"-.5\">UC</text></g><g class=\"sc-fadeup\" style=\"animation-delay:0.35s\" filter=\"url(#uc-sh)\"><rect x=\"62\" y=\"20\" width=\"139\" height=\"42\" rx=\"13\" fill=\"#FFFFFF\" fill-opacity=\".96\"/><circle cx=\"82\" cy=\"41\" r=\"12.5\" fill=\"#E8F0FE\"/><g transform=\"translate(82,41)\"><path d=\"M-5,-7c1-1 2.6-1 3.4.2l1.6 2.4c.6.9.4 2-.4 2.6l-1 .8c.7 1.8 2.2 3.3 4 4l.8-1c.6-.8 1.7-1 2.6-.4l2.4 1.6c1.2.8 1.2 2.4.2 3.4l-1 1c-1.4 1.4-3.6 1.6-5.3.5C-1.6 10.6-5.6 6.6-8 2.6c-1.1-1.7-.9-3.9.5-5.3z\" fill=\"#2563EB\"/></g><text x=\"101\" y=\"38\" font-size=\"10.4\" font-weight=\"700\" fill=\"#0F172A\" font-family=\"Inter,sans-serif\">Incoming call</text><text x=\"101\" y=\"51\" font-size=\"8\" fill=\"#475569\" font-family=\"Inter,sans-serif\">Desk phone ringing</text><circle cx=\"190\" cy=\"31\" r=\"3.3\" fill=\"#CBD5E1\"/><circle cx=\"190\" cy=\"31\" r=\"3.3\" fill=\"#2563EB\" class=\"uc-dot1\"/></g><g class=\"sc-fadeup\" style=\"animation-delay:0.45s\" filter=\"url(#uc-sh)\"><rect x=\"374\" y=\"8\" width=\"159\" height=\"42\" rx=\"13\" fill=\"#FFFFFF\" fill-opacity=\".96\"/><circle cx=\"394\" cy=\"29\" r=\"12.5\" fill=\"#E8F0FE\"/><g transform=\"translate(394,29)\"><g fill=\"#2563EB\"><rect x=\"-8\" y=\"-5.5\" width=\"11\" height=\"11\" rx=\"2.2\"/><path d=\"M4,-2 8.5,-5 8.5,5 4,2z\"/></g></g><text x=\"413\" y=\"26\" font-size=\"10.4\" font-weight=\"700\" fill=\"#0F172A\" font-family=\"Inter,sans-serif\">Meeting active</text><text x=\"413\" y=\"39\" font-size=\"8\" fill=\"#475569\" font-family=\"Inter,sans-serif\">Teams / Zoom connected</text><circle cx=\"522\" cy=\"19\" r=\"3.3\" fill=\"#CBD5E1\"/><circle cx=\"522\" cy=\"19\" r=\"3.3\" fill=\"#22C55E\" class=\"uc-dot3\"/></g><g class=\"sc-fadeup\" style=\"animation-delay:0.55s\" filter=\"url(#uc-sh)\"><rect x=\"28\" y=\"272\" width=\"168\" height=\"42\" rx=\"13\" fill=\"#FFFFFF\" fill-opacity=\".96\"/><circle cx=\"48\" cy=\"293\" r=\"12.5\" fill=\"#E8F0FE\"/><g transform=\"translate(48,293)\"><g fill=\"#2563EB\"><circle cx=\"0\" cy=\"-6\" r=\"3\"/><circle cx=\"-6.5\" cy=\"5\" r=\"3\"/><circle cx=\"6.5\" cy=\"5\" r=\"3\"/><circle cx=\"0\" cy=\"1.5\" r=\"2.2\"/></g><g stroke=\"#2563EB\" stroke-width=\"1.4\"><path d=\"M0,-3v4M-1.8,2.6-4.8,3.8M1.8,2.6 4.8,3.8\"/></g></g><text x=\"67\" y=\"290\" font-size=\"10.4\" font-weight=\"700\" fill=\"#0F172A\" font-family=\"Inter,sans-serif\">Unified network</text><text x=\"67\" y=\"303\" font-size=\"8\" fill=\"#475569\" font-family=\"Inter,sans-serif\">All devices synchronised</text><circle cx=\"185\" cy=\"283\" r=\"3.3\" fill=\"#CBD5E1\"/><circle cx=\"185\" cy=\"283\" r=\"3.3\" fill=\"#22C55E\" class=\"uc-dot4\"/></g><g class=\"sc-fadeup\" style=\"animation-delay:0.65s\" filter=\"url(#uc-sh)\"><rect x=\"334\" y=\"266\" width=\"168\" height=\"42\" rx=\"13\" fill=\"#FFFFFF\" fill-opacity=\".96\"/><circle cx=\"354\" cy=\"287\" r=\"12.5\" fill=\"#E8F0FE\"/><g transform=\"translate(354,287)\"><g fill=\"none\" stroke=\"#2563EB\" stroke-width=\"1.8\"><rect x=\"-4.6\" y=\"-8\" width=\"9.2\" height=\"16\" rx=\"2\"/></g><circle cx=\"0\" cy=\"5.2\" r=\".9\" fill=\"#2563EB\"/></g><text x=\"373\" y=\"284\" font-size=\"10.4\" font-weight=\"700\" fill=\"#0F172A\" font-family=\"Inter,sans-serif\">Mobile connected</text><text x=\"373\" y=\"297\" font-size=\"8\" fill=\"#475569\" font-family=\"Inter,sans-serif\">Calls available anywhere</text><circle cx=\"491\" cy=\"277\" r=\"3.3\" fill=\"#CBD5E1\"/><circle cx=\"491\" cy=\"277\" r=\"3.3\" fill=\"#22C55E\" class=\"uc-dot2\"/></g><g class=\"sc-fadeup\" style=\"animation-delay:.8s\"><rect x=\"210\" y=\"368\" width=\"114\" height=\"22\" rx=\"11\" fill=\"#FFFFFF\" fill-opacity=\".7\"/><circle cx=\"241\" cy=\"379\" r=\"4.3\" fill=\"#C7D7F7\"/><circle cx=\"267\" cy=\"379\" r=\"4.3\" fill=\"#C7D7F7\"/><circle cx=\"293\" cy=\"379\" r=\"4.3\" fill=\"#C7D7F7\"/><circle cx=\"241\" cy=\"379\" r=\"4.3\" fill=\"#2563EB\" class=\"uc-win1\"/><circle cx=\"267\" cy=\"379\" r=\"4.3\" fill=\"#2563EB\" class=\"uc-win2b\"/><circle cx=\"293\" cy=\"379\" r=\"4.3\" fill=\"#2563EB\" class=\"uc-win3b\"/></g>"
  },
  {
    "slug": "cctv-surveillance",
    "title": "CCTV & surveillance",
    "line": "Cameras that watch your premises around the clock, live on any screen.",
    "label": "Six live security camera feeds, lobby, warehouse, parking, corridor, office and gate, with a scanning line and a recording light.",
    "svg": "<defs><linearGradient id=\"cctv-top\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#000\" stop-opacity=\".6\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"cctv-bot\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#000\" stop-opacity=\".55\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\"0\"/></linearGradient><clipPath id=\"cctv-c0\"><rect x=\"30\" y=\"50\" width=\"152\" height=\"106\" rx=\"5\"/></clipPath><clipPath id=\"cctv-d0\"><rect x=\"30\" y=\"139\" width=\"152\" height=\"11.5\"/></clipPath><clipPath id=\"cctv-c1\"><rect x=\"204\" y=\"50\" width=\"152\" height=\"106\" rx=\"5\"/></clipPath><clipPath id=\"cctv-d1\"><rect x=\"204\" y=\"139\" width=\"152\" height=\"11.5\"/></clipPath><clipPath id=\"cctv-c2\"><rect x=\"378\" y=\"50\" width=\"152\" height=\"106\" rx=\"5\"/></clipPath><clipPath id=\"cctv-d2\"><rect x=\"378\" y=\"139\" width=\"152\" height=\"11.5\"/></clipPath><clipPath id=\"cctv-c3\"><rect x=\"30\" y=\"190\" width=\"152\" height=\"106\" rx=\"5\"/></clipPath><clipPath id=\"cctv-d3\"><rect x=\"30\" y=\"279\" width=\"152\" height=\"11.5\"/></clipPath><clipPath id=\"cctv-c4\"><rect x=\"204\" y=\"190\" width=\"152\" height=\"106\" rx=\"5\"/></clipPath><clipPath id=\"cctv-d4\"><rect x=\"204\" y=\"279\" width=\"152\" height=\"11.5\"/></clipPath><clipPath id=\"cctv-c5\"><rect x=\"378\" y=\"190\" width=\"152\" height=\"106\" rx=\"5\"/></clipPath><clipPath id=\"cctv-d5\"><rect x=\"378\" y=\"279\" width=\"152\" height=\"11.5\"/></clipPath></defs><g class=\"sc-pop\" style=\"animation-delay:0.08s\"><rect x=\"24\" y=\"44\" width=\"164\" height=\"118\" rx=\"10\" fill=\"#14233D\"/><g clip-path=\"url(#cctv-c0)\"><g class=\"sc-ptz\" style=\"--px:-7%;--py:3%;animation-delay:-4.26s\"><image href=\"/cctv/cam1.jpg\" x=\"30\" y=\"50\" width=\"152\" height=\"106\" preserveAspectRatio=\"xMidYMid slice\"/></g><rect x=\"30\" y=\"50\" width=\"152\" height=\"106\" fill=\"#FFFFFF\" class=\"sc-cut\" style=\"animation-delay:-4.26s\"/><rect x=\"30\" y=\"50\" width=\"152\" height=\"26\" fill=\"url(#cctv-top)\"/><rect x=\"30\" y=\"134\" width=\"152\" height=\"22\" fill=\"url(#cctv-bot)\"/></g><circle cx=\"40\" cy=\"62\" r=\"3.4\" fill=\"#EF4444\" class=\"sc-rec\"/><text x=\"49\" y=\"65.5\" font-size=\"9.5\" font-weight=\"700\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">CAM 1<tspan font-weight=\"500\" fill-opacity=\".75\"> \u00b7 LOBBY</tspan></text><g font-size=\"8\" fill=\"#FFFFFF\" fill-opacity=\".85\" font-family=\"IBM Plex Mono,monospace\"><text x=\"37\" y=\"148\">14:32:</text><g clip-path=\"url(#cctv-d0)\"><g class=\"sc-tick6\"><text x=\"65.8\" y=\"148\">0</text><text x=\"65.8\" y=\"159\">1</text><text x=\"65.8\" y=\"170\">2</text><text x=\"65.8\" y=\"181\">3</text><text x=\"65.8\" y=\"192\">4</text><text x=\"65.8\" y=\"203\">5</text></g><g class=\"sc-tick10\"><text x=\"70.6\" y=\"148\">0</text><text x=\"70.6\" y=\"159\">1</text><text x=\"70.6\" y=\"170\">2</text><text x=\"70.6\" y=\"181\">3</text><text x=\"70.6\" y=\"192\">4</text><text x=\"70.6\" y=\"203\">5</text><text x=\"70.6\" y=\"214\">6</text><text x=\"70.6\" y=\"225\">7</text><text x=\"70.6\" y=\"236\">8</text><text x=\"70.6\" y=\"247\">9</text></g></g></g></g><g class=\"sc-pop\" style=\"animation-delay:0.18s\"><rect x=\"198\" y=\"44\" width=\"164\" height=\"118\" rx=\"10\" fill=\"#14233D\"/><g clip-path=\"url(#cctv-c1)\"><g class=\"sc-ptz\" style=\"--px:0%;--py:5%;animation-delay:-3.46s\"><image href=\"/cctv/cam2.jpg\" x=\"204\" y=\"50\" width=\"152\" height=\"106\" preserveAspectRatio=\"xMidYMid slice\"/></g><rect x=\"204\" y=\"50\" width=\"152\" height=\"106\" fill=\"#FFFFFF\" class=\"sc-cut\" style=\"animation-delay:-3.46s\"/><rect x=\"204\" y=\"50\" width=\"152\" height=\"26\" fill=\"url(#cctv-top)\"/><rect x=\"204\" y=\"134\" width=\"152\" height=\"22\" fill=\"url(#cctv-bot)\"/></g><circle cx=\"214\" cy=\"62\" r=\"3.4\" fill=\"#EF4444\" class=\"sc-rec\"/><text x=\"223\" y=\"65.5\" font-size=\"9.5\" font-weight=\"700\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">CAM 2<tspan font-weight=\"500\" fill-opacity=\".75\"> \u00b7 WAREHOUSE</tspan></text><g font-size=\"8\" fill=\"#FFFFFF\" fill-opacity=\".85\" font-family=\"IBM Plex Mono,monospace\"><text x=\"211\" y=\"148\">14:32:</text><g clip-path=\"url(#cctv-d1)\"><g class=\"sc-tick6\"><text x=\"239.8\" y=\"148\">0</text><text x=\"239.8\" y=\"159\">1</text><text x=\"239.8\" y=\"170\">2</text><text x=\"239.8\" y=\"181\">3</text><text x=\"239.8\" y=\"192\">4</text><text x=\"239.8\" y=\"203\">5</text></g><g class=\"sc-tick10\"><text x=\"244.6\" y=\"148\">0</text><text x=\"244.6\" y=\"159\">1</text><text x=\"244.6\" y=\"170\">2</text><text x=\"244.6\" y=\"181\">3</text><text x=\"244.6\" y=\"192\">4</text><text x=\"244.6\" y=\"203\">5</text><text x=\"244.6\" y=\"214\">6</text><text x=\"244.6\" y=\"225\">7</text><text x=\"244.6\" y=\"236\">8</text><text x=\"244.6\" y=\"247\">9</text></g></g></g></g><g class=\"sc-pop\" style=\"animation-delay:0.28s\"><rect x=\"372\" y=\"44\" width=\"164\" height=\"118\" rx=\"10\" fill=\"#14233D\"/><g clip-path=\"url(#cctv-c2)\"><g class=\"sc-ptz\" style=\"--px:12%;--py:-8%;animation-delay:-2.66s\"><image href=\"/cctv/cam3.jpg\" x=\"378\" y=\"50\" width=\"152\" height=\"106\" preserveAspectRatio=\"xMidYMid slice\"/><g class=\"sc-det\"><rect x=\"384.1\" y=\"85.0\" width=\"54.7\" height=\"44.5\" rx=\"2\" fill=\"none\" stroke=\"#22C55E\" stroke-width=\"1.6\"/><rect x=\"384.1\" y=\"75.0\" width=\"40\" height=\"10\" rx=\"2\" fill=\"#22C55E\"/><text x=\"387.1\" y=\"82.4\" font-size=\"6.5\" font-weight=\"700\" fill=\"#05210F\" font-family=\"IBM Plex Mono,monospace\">VEHICLE</text></g></g><rect x=\"378\" y=\"50\" width=\"152\" height=\"106\" fill=\"#FFFFFF\" class=\"sc-cut\" style=\"animation-delay:-2.66s\"/><rect x=\"378\" y=\"50\" width=\"152\" height=\"26\" fill=\"url(#cctv-top)\"/><rect x=\"378\" y=\"134\" width=\"152\" height=\"22\" fill=\"url(#cctv-bot)\"/></g><circle cx=\"388\" cy=\"62\" r=\"3.4\" fill=\"#EF4444\" class=\"sc-rec\"/><text x=\"397\" y=\"65.5\" font-size=\"9.5\" font-weight=\"700\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">CAM 3<tspan font-weight=\"500\" fill-opacity=\".75\"> \u00b7 PARKING</tspan></text><g font-size=\"8\" fill=\"#FFFFFF\" fill-opacity=\".85\" font-family=\"IBM Plex Mono,monospace\"><text x=\"385\" y=\"148\">14:32:</text><g clip-path=\"url(#cctv-d2)\"><g class=\"sc-tick6\"><text x=\"413.8\" y=\"148\">0</text><text x=\"413.8\" y=\"159\">1</text><text x=\"413.8\" y=\"170\">2</text><text x=\"413.8\" y=\"181\">3</text><text x=\"413.8\" y=\"192\">4</text><text x=\"413.8\" y=\"203\">5</text></g><g class=\"sc-tick10\"><text x=\"418.6\" y=\"148\">0</text><text x=\"418.6\" y=\"159\">1</text><text x=\"418.6\" y=\"170\">2</text><text x=\"418.6\" y=\"181\">3</text><text x=\"418.6\" y=\"192\">4</text><text x=\"418.6\" y=\"203\">5</text><text x=\"418.6\" y=\"214\">6</text><text x=\"418.6\" y=\"225\">7</text><text x=\"418.6\" y=\"236\">8</text><text x=\"418.6\" y=\"247\">9</text></g></g></g></g><g class=\"sc-pop\" style=\"animation-delay:0.38s\"><rect x=\"24\" y=\"184\" width=\"164\" height=\"118\" rx=\"10\" fill=\"#14233D\"/><g clip-path=\"url(#cctv-c3)\"><g class=\"sc-ptz\" style=\"--px:0%;--py:2%;animation-delay:-1.86s\"><image href=\"/cctv/cam4.jpg\" x=\"30\" y=\"190\" width=\"152\" height=\"106\" preserveAspectRatio=\"xMidYMid slice\"/></g><rect x=\"30\" y=\"190\" width=\"152\" height=\"106\" fill=\"#FFFFFF\" class=\"sc-cut\" style=\"animation-delay:-1.86s\"/><rect x=\"30\" y=\"190\" width=\"152\" height=\"26\" fill=\"url(#cctv-top)\"/><rect x=\"30\" y=\"274\" width=\"152\" height=\"22\" fill=\"url(#cctv-bot)\"/></g><circle cx=\"40\" cy=\"202\" r=\"3.4\" fill=\"#EF4444\" class=\"sc-rec\"/><text x=\"49\" y=\"205.5\" font-size=\"9.5\" font-weight=\"700\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">CAM 4<tspan font-weight=\"500\" fill-opacity=\".75\"> \u00b7 CORRIDOR</tspan></text><g font-size=\"8\" fill=\"#FFFFFF\" fill-opacity=\".85\" font-family=\"IBM Plex Mono,monospace\"><text x=\"37\" y=\"288\">14:32:</text><g clip-path=\"url(#cctv-d3)\"><g class=\"sc-tick6\"><text x=\"65.8\" y=\"288\">0</text><text x=\"65.8\" y=\"299\">1</text><text x=\"65.8\" y=\"310\">2</text><text x=\"65.8\" y=\"321\">3</text><text x=\"65.8\" y=\"332\">4</text><text x=\"65.8\" y=\"343\">5</text></g><g class=\"sc-tick10\"><text x=\"70.6\" y=\"288\">0</text><text x=\"70.6\" y=\"299\">1</text><text x=\"70.6\" y=\"310\">2</text><text x=\"70.6\" y=\"321\">3</text><text x=\"70.6\" y=\"332\">4</text><text x=\"70.6\" y=\"343\">5</text><text x=\"70.6\" y=\"354\">6</text><text x=\"70.6\" y=\"365\">7</text><text x=\"70.6\" y=\"376\">8</text><text x=\"70.6\" y=\"387\">9</text></g></g></g></g><g class=\"sc-pop\" style=\"animation-delay:0.48s\"><rect x=\"198\" y=\"184\" width=\"164\" height=\"118\" rx=\"10\" fill=\"#14233D\"/><g clip-path=\"url(#cctv-c4)\"><g class=\"sc-ptz\" style=\"--px:9%;--py:-5%;animation-delay:-1.06s\"><image href=\"/cctv/cam5.jpg\" x=\"204\" y=\"190\" width=\"152\" height=\"106\" preserveAspectRatio=\"xMidYMid slice\"/></g><rect x=\"204\" y=\"190\" width=\"152\" height=\"106\" fill=\"#FFFFFF\" class=\"sc-cut\" style=\"animation-delay:-1.06s\"/><rect x=\"204\" y=\"190\" width=\"152\" height=\"26\" fill=\"url(#cctv-top)\"/><rect x=\"204\" y=\"274\" width=\"152\" height=\"22\" fill=\"url(#cctv-bot)\"/></g><circle cx=\"214\" cy=\"202\" r=\"3.4\" fill=\"#EF4444\" class=\"sc-rec\"/><text x=\"223\" y=\"205.5\" font-size=\"9.5\" font-weight=\"700\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">CAM 5<tspan font-weight=\"500\" fill-opacity=\".75\"> \u00b7 OFFICE</tspan></text><g font-size=\"8\" fill=\"#FFFFFF\" fill-opacity=\".85\" font-family=\"IBM Plex Mono,monospace\"><text x=\"211\" y=\"288\">14:32:</text><g clip-path=\"url(#cctv-d4)\"><g class=\"sc-tick6\"><text x=\"239.8\" y=\"288\">0</text><text x=\"239.8\" y=\"299\">1</text><text x=\"239.8\" y=\"310\">2</text><text x=\"239.8\" y=\"321\">3</text><text x=\"239.8\" y=\"332\">4</text><text x=\"239.8\" y=\"343\">5</text></g><g class=\"sc-tick10\"><text x=\"244.6\" y=\"288\">0</text><text x=\"244.6\" y=\"299\">1</text><text x=\"244.6\" y=\"310\">2</text><text x=\"244.6\" y=\"321\">3</text><text x=\"244.6\" y=\"332\">4</text><text x=\"244.6\" y=\"343\">5</text><text x=\"244.6\" y=\"354\">6</text><text x=\"244.6\" y=\"365\">7</text><text x=\"244.6\" y=\"376\">8</text><text x=\"244.6\" y=\"387\">9</text></g></g></g></g><g class=\"sc-pop\" style=\"animation-delay:0.58s\"><rect x=\"372\" y=\"184\" width=\"164\" height=\"118\" rx=\"10\" fill=\"#14233D\"/><g clip-path=\"url(#cctv-c5)\"><g class=\"sc-ptz\" style=\"--px:11%;--py:-3%;animation-delay:-0.26s\"><image href=\"/cctv/cam6.jpg\" x=\"378\" y=\"190\" width=\"152\" height=\"106\" preserveAspectRatio=\"xMidYMid slice\"/></g><rect x=\"378\" y=\"190\" width=\"152\" height=\"106\" fill=\"#FFFFFF\" class=\"sc-cut\" style=\"animation-delay:-0.26s\"/><rect x=\"378\" y=\"190\" width=\"152\" height=\"26\" fill=\"url(#cctv-top)\"/><rect x=\"378\" y=\"274\" width=\"152\" height=\"22\" fill=\"url(#cctv-bot)\"/></g><circle cx=\"388\" cy=\"202\" r=\"3.4\" fill=\"#EF4444\" class=\"sc-rec\"/><text x=\"397\" y=\"205.5\" font-size=\"9.5\" font-weight=\"700\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">CAM 6<tspan font-weight=\"500\" fill-opacity=\".75\"> \u00b7 GATE</tspan></text><g font-size=\"8\" fill=\"#FFFFFF\" fill-opacity=\".85\" font-family=\"IBM Plex Mono,monospace\"><text x=\"385\" y=\"288\">14:32:</text><g clip-path=\"url(#cctv-d5)\"><g class=\"sc-tick6\"><text x=\"413.8\" y=\"288\">0</text><text x=\"413.8\" y=\"299\">1</text><text x=\"413.8\" y=\"310\">2</text><text x=\"413.8\" y=\"321\">3</text><text x=\"413.8\" y=\"332\">4</text><text x=\"413.8\" y=\"343\">5</text></g><g class=\"sc-tick10\"><text x=\"418.6\" y=\"288\">0</text><text x=\"418.6\" y=\"299\">1</text><text x=\"418.6\" y=\"310\">2</text><text x=\"418.6\" y=\"321\">3</text><text x=\"418.6\" y=\"332\">4</text><text x=\"418.6\" y=\"343\">5</text><text x=\"418.6\" y=\"354\">6</text><text x=\"418.6\" y=\"365\">7</text><text x=\"418.6\" y=\"376\">8</text><text x=\"418.6\" y=\"387\">9</text></g></g></g></g><rect x=\"24\" y=\"44\" width=\"512\" height=\"3\" rx=\"1.5\" fill=\"var(--accent)\" class=\"sc-scan2\"/><g class=\"sc-fadeup\" style=\"animation-delay:.7s\"><g class=\"sc-tog\"><rect x=\"62\" y=\"340\" width=\"50\" height=\"24\" rx=\"12\" class=\"sc-tog-bg\"/><circle cx=\"74\" cy=\"352\" r=\"9\" fill=\"#FFFFFF\" class=\"sc-tog-knob\"/></g><text x=\"130\" y=\"357\" font-size=\"14\" fill=\"var(--muted)\" font-family=\"IBM Plex Mono,monospace\">6 cameras \u00b7 recording 24/7</text><circle cx=\"476\" cy=\"352\" r=\"15\" fill=\"#EF4444\" class=\"sc-glow\"/><circle cx=\"476\" cy=\"352\" r=\"6\" fill=\"#EF4444\" class=\"sc-rec\"/><text x=\"490\" y=\"357.5\" font-size=\"14\" font-weight=\"800\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\" class=\"sc-rec-t\">REC</text></g>"
  },
  {
    "slug": "event-av-rental",
    "title": "Event AV & rental",
    "line": "Sound, screens, lights and crew for conferences and special occasions.",
    "photo": "/events/stage.jpg",
    "label": "A conference stage with a large screen, speakers pulsing with sound and stage lights sweeping.",
    "svg": "<path d=\"M120 0 L60 300 L180 300 Z\" fill=\"var(--accent)\" opacity=\".18\" class=\"sc-sweep\" style=\"transform-origin:120px 0\"/>\n<path d=\"M440 0 L380 300 L500 300 Z\" fill=\"var(--accent)\" opacity=\".18\" class=\"sc-sweep\" style=\"transform-origin:440px 0;animation-delay:-1.2s\"/>\n<rect x=\"150\" y=\"50\" width=\"260\" height=\"146\" rx=\"10\" fill=\"var(--text)\" class=\"sc-pop\"/>\n<rect x=\"162\" y=\"62\" width=\"236\" height=\"122\" rx=\"6\" fill=\"var(--accent)\" class=\"sc-pop\" style=\"animation-delay:.25s\"/>\n<text x=\"280\" y=\"120\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"var(--on-accent)\" font-family=\"Inter,sans-serif\" class=\"sc-pop\" style=\"animation-delay:.45s\">Annual Summit</text>\n<text x=\"280\" y=\"146\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--on-accent)\" font-family=\"Inter,sans-serif\" class=\"sc-pop\" style=\"animation-delay:.6s\">Live · streamed online</text>\n<rect x=\"60\" y=\"300\" width=\"440\" height=\"28\" rx=\"4\" fill=\"var(--text)\"/>\n<g class=\"sc-pop\" style=\"animation-delay:.3s\"><rect x=\"62\" y=\"190\" width=\"56\" height=\"108\" rx=\"8\" fill=\"var(--text)\"/><circle cx=\"90\" cy=\"222\" r=\"14\" fill=\"var(--faint)\" class=\"sc-thump\"/><circle cx=\"90\" cy=\"268\" r=\"18\" fill=\"var(--faint)\" class=\"sc-thump\" style=\"animation-delay:.2s\"/></g>\n<g class=\"sc-pop\" style=\"animation-delay:.3s\"><rect x=\"442\" y=\"190\" width=\"56\" height=\"108\" rx=\"8\" fill=\"var(--text)\"/><circle cx=\"470\" cy=\"222\" r=\"14\" fill=\"var(--faint)\" class=\"sc-thump\"/><circle cx=\"470\" cy=\"268\" r=\"18\" fill=\"var(--faint)\" class=\"sc-thump\" style=\"animation-delay:.2s\"/></g>\n<rect x=\"262\" y=\"230\" width=\"36\" height=\"70\" rx=\"4\" fill=\"var(--surface)\" stroke=\"var(--border2)\"/>\n<g fill=\"var(--accent)\"><rect x=\"180\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.00s;transform-origin:187px 375px\"/><rect x=\"204\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.15s;transform-origin:211px 375px\"/><rect x=\"228\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.30s;transform-origin:235px 375px\"/><rect x=\"252\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.45s;transform-origin:259px 375px\"/><rect x=\"276\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.60s;transform-origin:283px 375px\"/><rect x=\"300\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.00s;transform-origin:307px 375px\"/><rect x=\"324\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.15s;transform-origin:331px 375px\"/><rect x=\"348\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.30s;transform-origin:355px 375px\"/><rect x=\"372\" y=\"345\" width=\"14\" height=\"30\" rx=\"3\" class=\"sc-eq\" style=\"animation-delay:0.45s;transform-origin:379px 375px\"/></g>"
  },
  {
    "slug": "software-digital",
    "seconds": 9,
    "title": "Software & digital",
    "line": "Custom software and digital platforms, like LearnReach, our offline-first learning platform.",
    "label": "LearnReach, built by Vivanet: a lesson on the classroom screen, the teacher's class view and the gradebook, on a laptop and phone.",
    "svg": "<defs><clipPath id=\"lr-clip\"><rect x=\"58\" y=\"50\" width=\"380\" height=\"237.5\" rx=\"4\"/></clipPath><clipPath id=\"lr-pclip\"><rect x=\"417\" y=\"160\" width=\"98\" height=\"200\" rx=\"11\"/></clipPath></defs><g class=\"sc-pop\"><rect x=\"48\" y=\"40\" width=\"400\" height=\"258\" rx=\"14\" fill=\"#1C2430\"/><g clip-path=\"url(#lr-clip)\"><rect x=\"58\" y=\"50\" width=\"380\" height=\"237.5\" fill=\"#0f172a\"/><image class=\"lr-s lr-s1\" href=\"/software/learnreach/lesson-picture.webp\" x=\"58\" y=\"50\" width=\"380\" height=\"237.5\" preserveAspectRatio=\"xMidYMin slice\"/><image class=\"lr-s lr-s2\" href=\"/software/learnreach/portal-class.webp\" x=\"58\" y=\"50\" width=\"380\" height=\"237.5\" preserveAspectRatio=\"xMidYMin slice\"/><image class=\"lr-s lr-s3\" href=\"/software/learnreach/gradebook-open.webp\" x=\"58\" y=\"50\" width=\"380\" height=\"237.5\" preserveAspectRatio=\"xMidYMin slice\"/></g><path d=\"M24 300 H472 a6 6 0 0 1 -6 10 Q460 316 448 316 H48 Q36 316 30 310 a6 6 0 0 1 -6 -10z\" fill=\"#AAB4C0\"/><rect x=\"214\" y=\"300\" width=\"68\" height=\"5\" rx=\"2.5\" fill=\"#8793A3\"/></g><g class=\"sc-pop lr-phone\"><rect x=\"410\" y=\"152\" width=\"112\" height=\"216\" rx=\"17\" fill=\"#1C2430\"/><rect x=\"417\" y=\"160\" width=\"98\" height=\"200\" rx=\"11\" fill=\"#fff\"/><image href=\"/software/learnreach/portal-mobile.webp\" x=\"417\" y=\"160\" width=\"98\" height=\"212\" preserveAspectRatio=\"xMidYMin slice\" clip-path=\"url(#lr-pclip)\"/></g><g class=\"lr-chip\"><rect x=\"48\" y=\"336\" width=\"292\" height=\"34\" rx=\"17\" fill=\"var(--surface)\" stroke=\"var(--border2)\"/><circle cx=\"68\" cy=\"353\" r=\"5\" fill=\"#3DDC84\" class=\"lr-dot\"/><text x=\"82\" y=\"357.5\" font-size=\"12.5\" font-weight=\"700\" fill=\"var(--text)\">LearnReach</text><text x=\"160\" y=\"357.5\" font-size=\"12\" fill=\"var(--muted)\">offline-first learning platform</text></g>"
  },
  {
    "slug": "vivanet-care",
    "title": "Vivanet Care",
    "line": "After installation, we stay on as your AV department.",
    "label": "A support checklist ticking off one item at a time until every system shows green.",
    "svg": "<rect x=\"60\" y=\"30\" width=\"300\" height=\"320\" rx=\"16\" fill=\"var(--surface)\" stroke=\"var(--border2)\" class=\"sc-pop\"/>\n<text x=\"84\" y=\"70\" font-size=\"17\" font-weight=\"800\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">Monthly check · Westlands HQ</text><g class=\"sc-slide\" style=\"animation-delay:0.20s\"><rect x=\"84\" y=\"92\" width=\"252\" height=\"46\" rx=\"10\" fill=\"var(--bg)\"/><circle cx=\"108\" cy=\"115\" r=\"12\" fill=\"var(--accent)\" class=\"sc-pop\" style=\"animation-delay:0.55s\"/><path d=\"M102 115 l5 5 l9 -10\" stroke=\"var(--on-accent)\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\" class=\"sc-draw\" pathLength=\"1\" style=\"animation-delay:0.65s\"/><text x=\"132\" y=\"120\" font-size=\"14\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">Boardroom cameras & mics</text></g><g class=\"sc-slide\" style=\"animation-delay:0.55s\"><rect x=\"84\" y=\"152\" width=\"252\" height=\"46\" rx=\"10\" fill=\"var(--bg)\"/><circle cx=\"108\" cy=\"175\" r=\"12\" fill=\"var(--accent)\" class=\"sc-pop\" style=\"animation-delay:0.90s\"/><path d=\"M102 175 l5 5 l9 -10\" stroke=\"var(--on-accent)\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\" class=\"sc-draw\" pathLength=\"1\" style=\"animation-delay:1.00s\"/><text x=\"132\" y=\"180\" font-size=\"14\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">Displays & room control</text></g><g class=\"sc-slide\" style=\"animation-delay:0.90s\"><rect x=\"84\" y=\"212\" width=\"252\" height=\"46\" rx=\"10\" fill=\"var(--bg)\"/><circle cx=\"108\" cy=\"235\" r=\"12\" fill=\"var(--accent)\" class=\"sc-pop\" style=\"animation-delay:1.25s\"/><path d=\"M102 235 l5 5 l9 -10\" stroke=\"var(--on-accent)\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\" class=\"sc-draw\" pathLength=\"1\" style=\"animation-delay:1.35s\"/><text x=\"132\" y=\"240\" font-size=\"14\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">CCTV recording</text></g><g class=\"sc-slide\" style=\"animation-delay:1.25s\"><rect x=\"84\" y=\"272\" width=\"252\" height=\"46\" rx=\"10\" fill=\"var(--bg)\"/><circle cx=\"108\" cy=\"295\" r=\"12\" fill=\"var(--accent)\" class=\"sc-pop\" style=\"animation-delay:1.60s\"/><path d=\"M102 295 l5 5 l9 -10\" stroke=\"var(--on-accent)\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\" class=\"sc-draw\" pathLength=\"1\" style=\"animation-delay:1.70s\"/><text x=\"132\" y=\"300\" font-size=\"14\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\">Firmware updates</text></g><g class=\"sc-pop\" style=\"animation-delay:1.9s\"><rect x=\"384\" y=\"120\" width=\"140\" height=\"140\" rx=\"70\" fill=\"var(--accent)\"/><path d=\"M424 190 l20 20 l40 -44\" stroke=\"var(--on-accent)\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"sc-draw\" pathLength=\"1\" style=\"animation-delay:2.1s\"/></g>\n<text x=\"454\" y=\"296\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"var(--text)\" font-family=\"Inter,sans-serif\" class=\"sc-pop\" style=\"animation-delay:2.2s\">All systems OK</text>"
  }
];

/** Photos of installations (public/work, colour-corrected copies; untouched originals in media-originals/work). */
export const WORK_GROUPS = ['Teams Rooms', 'Boardrooms & training', 'Video walls & displays'] as const;
export const WORK: { src: string; w: number; h: number; group: (typeof WORK_GROUPS)[number]; tag: string; title: string; line: string }[] = [
  { src: '/work/executive-boardroom.webp', w: 1280, h: 1280, group: 'Boardrooms & training', tag: 'Video conferencing', title: 'Executive boardroom', line: 'Conferencing display, table connectivity and a long-table layout for senior meetings.' },
  { src: '/work/teams-room-feature-wall.webp', w: 1280, h: 960, group: 'Teams Rooms', tag: 'Microsoft Teams Room', title: 'Teams Room feature wall', line: 'Video bar above the display on a backlit feature wall, ready to join with one tap.' },
  { src: '/work/video-wall.webp', w: 1280, h: 1280, group: 'Video walls & displays', tag: 'Video wall', title: '3 × 2 video wall', line: 'Six narrow-bezel screens working as one large display.' },
  { src: '/work/boardroom-table.webp', w: 721, h: 1280, group: 'Teams Rooms', tag: 'Microsoft Teams Room', title: 'Boardroom table', line: 'Touch controller and table connectivity, with the room screen ready to join.' },
  { src: '/work/training-room.webp', w: 1280, h: 1280, group: 'Boardrooms & training', tag: 'AV & conferencing', title: 'Training room', line: 'A large display that the whole training room can see.' },
  { src: '/work/teams-room-display.webp', w: 1280, h: 960, group: 'Teams Rooms', tag: 'Microsoft Teams Room', title: 'Teams Room display', line: 'Video bar mounted under the screen, with the room shown as available.' },
  { src: '/work/meeting-room.webp', w: 1280, h: 721, group: 'Boardrooms & training', tag: 'Video conferencing', title: 'Meeting room', line: 'Touch panel and table hub, with the wall screen.' },
  { src: '/work/video-bar-display.webp', w: 1280, h: 960, group: 'Teams Rooms', tag: 'Microsoft Teams Room', title: 'Video bar and display', line: 'Camera, microphones and speakers in one bar above the screen.' },
  { src: '/work/wall-display.webp', w: 1280, h: 960, group: 'Video walls & displays', tag: 'Displays', title: 'Wall-mounted display', line: 'A clean wall install with a video bar for calls.' },
];

/** Real photos for service pages: a hero photo and two project photos. Pages not listed keep their placeholders. */
type SvcPhoto = { src: string; w: number; h: number; caption: string };
const workPhoto = (file: string, caption: string): SvcPhoto => {
  const w = WORK.find((x) => x.src === `/work/${file}.webp`)!;
  return { src: w.src, w: w.w, h: w.h, caption };
};
export const SERVICE_PHOTOS: Record<string, { hero: SvcPhoto; projects?: SvcPhoto[] }> = {
  'av-video-conferencing': {
    hero: workPhoto('executive-boardroom', 'Executive boardroom'),
    projects: [workPhoto('training-room', 'Training room'), workPhoto('meeting-room', 'Meeting room')],
  },
  'unified-communications': {
    hero: workPhoto('teams-room-feature-wall', 'Microsoft Teams Room'),
    projects: [workPhoto('video-bar-display', 'Video bar and display'), workPhoto('boardroom-table', 'Teams Room touch controller')],
  },
  'cctv-surveillance': {
    hero: { src: '/work/cctv-entrance.webp', w: 1672, h: 941, caption: 'CCTV at an office entrance and gate' },
    projects: [
      { src: '/work/cctv-reception.webp', w: 1672, h: 941, caption: 'Dome camera and live view at reception' },
      { src: '/work/cctv-corridor.webp', w: 1478, h: 853, caption: 'Live camera view of a production corridor' },
    ],
  },
  'software-digital': {
    hero: { src: '/software/learnreach/lesson-picture.webp', w: 1280, h: 800, caption: 'LearnReach: a lesson on the classroom screen' },
    projects: [],
  },
  'vivanet-care': {
    hero: { src: '/care-engineer.webp', w: 1077, h: 808, caption: 'Vivanet engineer on a room check' },
    projects: [workPhoto('video-wall', '3 × 2 video wall'), workPhoto('teams-room-display', 'Teams Room display')],
  },
};

/** Technology partners: official logos (public/partners), shown at sizes that give each a similar visual weight. */
export const PARTNERS: { name: string; logo?: string; w?: number; h?: number }[] = [
  { name: 'HP', logo: '/partners/hp.webp', w: 56, h: 56 },
  { name: 'Logitech', logo: '/partners/logitech.webp', w: 142, h: 44 },
  { name: 'Specktron', logo: '/partners/specktron.webp', w: 180, h: 22 },
  { name: 'Yealink', logo: '/partners/yealink.webp', w: 168, h: 37 },
  { name: 'Poly', logo: '/partners/poly.webp', w: 117, h: 53 },
  { name: 'Hikvision', logo: '/partners/hikvision.webp', w: 180, h: 25 },
  { name: 'Barco', logo: '/partners/barco.webp', w: 139, h: 44 },
  { name: 'ITC', logo: '/partners/itc.webp', w: 76, h: 56 },
];

/** Software we have built. Add more products to this list; each gets its own showcase on the Software page. */
export type SoftwareProduct = {
  name: string;
  tagline: string;
  intro: string;
  chips: string[];
  screens: { src: string; label: string }[];
  phone?: string;
  features: { title: string; body: string }[];
  demo?: string;
  note?: string;
};
export const SOFTWARE: SoftwareProduct[] = [
  {
    name: 'LearnReach',
    tagline: 'Offline-first, audio-visual learning and wellbeing platform',
    intro:
      'LearnReach brings lessons and essential health information to adolescent girls in underserved communities. It works offline or on a weak connection and runs on solar-powered TVs, projectors and radios, so a teacher can run a full girls\' club session anywhere.',
    chips: ['Grades 1–6', 'English & Kiswahili', 'Works offline', 'Open source (MIT)'],
    screens: [
      { src: '/software/learnreach/lesson-picture.webp', label: 'Classroom screen' },
      { src: '/software/learnreach/portal-class.webp', label: 'My class' },
      { src: '/software/learnreach/module-journey.webp', label: 'Term journey' },
      { src: '/software/learnreach/gradebook-open.webp', label: 'Gradebook' },
      { src: '/software/learnreach/dashboard.webp', label: 'Programme dashboard' },
    ],
    phone: '/software/learnreach/portal-mobile.webp',
    features: [
      { title: 'Audio-visual lessons', body: 'Every lesson becomes narrated, full-screen slides for a TV or projector, with a Listen button for radio, in English and Kiswahili.' },
      { title: 'Works offline', body: 'The portal opens without internet, saves on the device and uploads changes when the connection comes back.' },
      { title: 'Five subjects, Grades 1–6', body: 'Maths, English, Kiswahili and Science on the CBC levels, plus Life Skills, with lessons matched to each girl\'s class.' },
      { title: 'Exams and report cards', body: 'End-of-term exams on a tablet (marked automatically) or on paper, feeding a report card per term with PDF and CSV downloads.' },
      { title: 'Teacher analytics', body: 'Attendance by week, subject results, girls who need attention and questions to reteach.' },
      { title: 'Girls\' wellbeing', body: 'Menstrual health, mental wellbeing and personal safety, never graded, with reproductive health for girls aged 15 and over.' },
    ],
    demo: 'https://hellenalianya-code.github.io/learn/',
    note: 'The live demo uses sample learners and figures.',
  },
  {
    name: 'Enterprise Fund Portal',
    tagline: 'Funding, repayments and business growth in one portal',
    intro:
      'A web portal for business-funding programmes that give entrepreneurs funding, growth training and support. The programme team tracks every business it has funded, records repayments and follows each project step by step. Entrepreneurs sign in on a phone or computer to see what they owe, tick off their goals and watch their business grow.',
    chips: ['Programme team & entrepreneurs', 'M-Pesa, bank & cash', 'Email & SMS reminders', 'Works like an app on phones'],
    screens: [
      { src: '/software/efp/admin-overview.webp', label: 'Programme overview' },
      { src: '/software/efp/projects.webp', label: 'Projects' },
      { src: '/software/efp/beneficiary-profile.webp', label: "A business's page" },
      { src: '/software/efp/sign-in.webp', label: 'Sign-in' },
    ],
    phone: '/software/efp/phone-home.webp',
    features: [
      { title: 'Repayments and arrears', body: 'Record M-Pesa, bank, cash or cheque payments with automatic receipts, see who is behind, and rate each repayment record from A+ to D.' },
      { title: 'Automatic reminders', body: 'A daily job reminds anyone whose instalment is due within five days, or who is in arrears, by email and SMS.' },
      { title: 'Projects step by step', body: 'Goals and milestones, budget against spending, monthly sales, jobs for women and youth, and site visits with ratings.' },
      { title: 'Growth you can see', body: 'A growth tree for the steps completed, coin stacks for monthly sales, and business health using Kenya\'s MSME size bands.' },
      { title: 'Designed for phones', body: 'On a phone it works like an app: a bottom tab bar, tables shown as cards and steps as a timeline.' },
      { title: 'Secure and audited', body: 'Strong passwords with lockout, single-use invite links, staff-only fields and an audit log of every sign-in, payment and change.' },
    ],
    note: 'Screens show sample businesses.',
  },
];
