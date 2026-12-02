// Site content. Edit text here; every page reads from this file.
export type ServiceItem = { title: string; body: string };
export type Service = {
  slug: string; nav: string; name: string; headline: string; intro: string; photo: string;
  items: ServiceItem[]; note: string; related: string[];
  cta: { title: string; body: string; button: string };
};
/** A scene is either an animated SVG illustration (svg) or a full-width photo (photo). */
export type Scene = { slug: string; title: string; line: string; label: string; svg: string; photo?: string };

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
    "label": "A live video meeting on a boardroom screen: five participants on camera taking turns to speak, the active speaker highlighted, a LIVE badge and call controls.",
    "svg": "<defs><linearGradient id=\"av-bot\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#000\" stop-opacity=\".5\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"av-join\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2F5BEA\"/><stop offset=\"1\" stop-color=\"#1E3FAE\"/></linearGradient><filter id=\"av-glow\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"140%\"><feGaussianBlur stdDeviation=\"3.5\"/></filter><clipPath id=\"av-tclip\"><rect x=\"190\" y=\"30\" width=\"16\" height=\"11.5\"/></clipPath><clipPath id=\"av-c0\"><rect x=\"32\" y=\"60\" width=\"160\" height=\"112\" rx=\"8\"/></clipPath><clipPath id=\"av-c1\"><rect x=\"200\" y=\"60\" width=\"160\" height=\"112\" rx=\"8\"/></clipPath><clipPath id=\"av-c2\"><rect x=\"368\" y=\"60\" width=\"160\" height=\"112\" rx=\"8\"/></clipPath><clipPath id=\"av-c3\"><rect x=\"32\" y=\"180\" width=\"160\" height=\"112\" rx=\"8\"/></clipPath><clipPath id=\"av-c4\"><rect x=\"200\" y=\"180\" width=\"160\" height=\"112\" rx=\"8\"/></clipPath><clipPath id=\"av-c5\"><rect x=\"368\" y=\"180\" width=\"160\" height=\"112\" rx=\"8\"/></clipPath></defs><g class=\"sc-pop\" style=\"animation-delay:.02s\"><rect x=\"20\" y=\"16\" width=\"520\" height=\"294\" rx=\"16\" fill=\"#0F1A2E\"/><g transform=\"translate(40,35)\"><rect x=\"-7\" y=\"-5\" width=\"10\" height=\"10\" rx=\"2\" fill=\"#22C55E\"/><path d=\"M3,-2 8,-5 8,5 3,2z\" fill=\"#22C55E\"/></g><text x=\"56\" y=\"39\" font-size=\"11\" font-weight=\"600\" fill=\"#E5E9F2\" font-family=\"Inter,sans-serif\">Meeting in progress <tspan fill-opacity=\".6\">\u00b7</tspan></text><g font-size=\"10.5\" fill=\"#E5E9F2\" font-family=\"IBM Plex Mono,monospace\"><text x=\"173\" y=\"39\">00:</text><g clip-path=\"url(#av-tclip)\"><g class=\"sc-tick6\"><text x=\"191.5\" y=\"39\">0</text><text x=\"191.5\" y=\"50\">1</text><text x=\"191.5\" y=\"61\">2</text><text x=\"191.5\" y=\"72\">3</text><text x=\"191.5\" y=\"83\">4</text><text x=\"191.5\" y=\"94\">5</text></g><g class=\"sc-tick10\"><text x=\"197.8\" y=\"39\">0</text><text x=\"197.8\" y=\"50\">1</text><text x=\"197.8\" y=\"61\">2</text><text x=\"197.8\" y=\"72\">3</text><text x=\"197.8\" y=\"83\">4</text><text x=\"197.8\" y=\"94\">5</text><text x=\"197.8\" y=\"105\">6</text><text x=\"197.8\" y=\"116\">7</text><text x=\"197.8\" y=\"127\">8</text><text x=\"197.8\" y=\"138\">9</text></g></g></g><rect x=\"470\" y=\"26\" width=\"56\" height=\"22\" rx=\"11\" fill=\"#EF4444\"/><circle cx=\"483\" cy=\"37\" r=\"4\" fill=\"#FFFFFF\" class=\"sc-rec\"/><text x=\"491\" y=\"41\" font-size=\"11\" font-weight=\"800\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">LIVE</text></g><g class=\"sc-pop\" style=\"animation-delay:0.10s\"><g clip-path=\"url(#av-c0)\"><rect x=\"32\" y=\"60\" width=\"160\" height=\"112\" fill=\"#1B2A44\"/><image href=\"/av/v1.jpg\" x=\"32\" y=\"60\" width=\"160\" height=\"112\" preserveAspectRatio=\"xMidYMid slice\"/><foreignObject x=\"32\" y=\"60\" width=\"160\" height=\"112\"><video xmlns=\"http://www.w3.org/1999/xhtml\" class=\"av-vid\" src=\"/av/v1.mp4\" poster=\"/av/v1.jpg\" autoplay=\"\" muted=\"\" loop=\"\" playsinline=\"\" preload=\"auto\" style=\"width:100%;height:100%;object-fit:cover;display:block\"></video></foreignObject><rect x=\"32\" y=\"142\" width=\"160\" height=\"30\" fill=\"url(#av-bot)\"/></g><g class=\"av-on\" style=\"animation-delay:0s\"><rect x=\"31\" y=\"59\" width=\"162\" height=\"114\" rx=\"9\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"4\" filter=\"url(#av-glow)\" opacity=\".9\"/><rect x=\"32\" y=\"60\" width=\"160\" height=\"112\" rx=\"8\" fill=\"none\" stroke=\"#7DB4FF\" stroke-width=\"2.2\"/><circle cx=\"177\" cy=\"75\" r=\"9.5\" fill=\"#2F6BFF\"/><rect x=\"171.4\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.00s\"/><rect x=\"174.2\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.13s\"/><rect x=\"177.0\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.26s\"/><rect x=\"179.8\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.39s\"/><rect x=\"182.6\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.52s\"/></g><g transform=\"translate(38,150)\"><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#000\" fill-opacity=\".55\"/><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#2F6BFF\" class=\"av-on\" style=\"animation-delay:0s\"/><g transform=\"translate(10,8) scale(.95)\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.1\" stroke-linecap=\"round\"><path d=\"M0,-4.2a1.9,1.9 0 0 1 1.9,1.9v2.4a1.9,1.9 0 0 1-3.8,0v-2.4A1.9,1.9 0 0 1 0,-4.2zM-3.2,0.4a3.2,3.2 0 0 0 6.4,0M0,3.6v1.8\"/><path d=\"M-4,-4 4,4\" class=\"av-off\" style=\"animation-delay:0s\"/></g><text x=\"19\" y=\"11.4\" font-size=\"8.6\" font-weight=\"600\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">Sarah Kimani</text></g></g><g class=\"sc-pop\" style=\"animation-delay:0.18s\"><g clip-path=\"url(#av-c1)\"><rect x=\"200\" y=\"60\" width=\"160\" height=\"112\" fill=\"#1B2A44\"/><image href=\"/av/v2.jpg\" x=\"200\" y=\"60\" width=\"160\" height=\"112\" preserveAspectRatio=\"xMidYMid slice\"/><foreignObject x=\"200\" y=\"60\" width=\"160\" height=\"112\"><video xmlns=\"http://www.w3.org/1999/xhtml\" class=\"av-vid\" src=\"/av/v2.mp4\" poster=\"/av/v2.jpg\" autoplay=\"\" muted=\"\" loop=\"\" playsinline=\"\" preload=\"auto\" style=\"width:100%;height:100%;object-fit:cover;display:block\"></video></foreignObject><rect x=\"200\" y=\"142\" width=\"160\" height=\"30\" fill=\"url(#av-bot)\"/></g><g class=\"av-on\" style=\"animation-delay:-12s\"><rect x=\"199\" y=\"59\" width=\"162\" height=\"114\" rx=\"9\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"4\" filter=\"url(#av-glow)\" opacity=\".9\"/><rect x=\"200\" y=\"60\" width=\"160\" height=\"112\" rx=\"8\" fill=\"none\" stroke=\"#7DB4FF\" stroke-width=\"2.2\"/><circle cx=\"345\" cy=\"75\" r=\"9.5\" fill=\"#2F6BFF\"/><rect x=\"339.4\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.00s\"/><rect x=\"342.2\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.13s\"/><rect x=\"345.0\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.26s\"/><rect x=\"347.8\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.39s\"/><rect x=\"350.6\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.52s\"/></g><g transform=\"translate(206,150)\"><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#000\" fill-opacity=\".55\"/><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#2F6BFF\" class=\"av-on\" style=\"animation-delay:-12s\"/><g transform=\"translate(10,8) scale(.95)\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.1\" stroke-linecap=\"round\"><path d=\"M0,-4.2a1.9,1.9 0 0 1 1.9,1.9v2.4a1.9,1.9 0 0 1-3.8,0v-2.4A1.9,1.9 0 0 1 0,-4.2zM-3.2,0.4a3.2,3.2 0 0 0 6.4,0M0,3.6v1.8\"/><path d=\"M-4,-4 4,4\" class=\"av-off\" style=\"animation-delay:-12s\"/></g><text x=\"19\" y=\"11.4\" font-size=\"8.6\" font-weight=\"600\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">James Mwangi</text></g></g><g class=\"sc-pop\" style=\"animation-delay:0.26s\"><g clip-path=\"url(#av-c2)\"><rect x=\"368\" y=\"60\" width=\"160\" height=\"112\" fill=\"#1B2A44\"/><image href=\"/av/v3.jpg\" x=\"368\" y=\"60\" width=\"160\" height=\"112\" preserveAspectRatio=\"xMidYMid slice\"/><foreignObject x=\"368\" y=\"60\" width=\"160\" height=\"112\"><video xmlns=\"http://www.w3.org/1999/xhtml\" class=\"av-vid\" src=\"/av/v3.mp4\" poster=\"/av/v3.jpg\" autoplay=\"\" muted=\"\" loop=\"\" playsinline=\"\" preload=\"auto\" style=\"width:100%;height:100%;object-fit:cover;display:block\"></video></foreignObject><rect x=\"368\" y=\"142\" width=\"160\" height=\"30\" fill=\"url(#av-bot)\"/></g><g class=\"av-on\" style=\"animation-delay:-6s\"><rect x=\"367\" y=\"59\" width=\"162\" height=\"114\" rx=\"9\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"4\" filter=\"url(#av-glow)\" opacity=\".9\"/><rect x=\"368\" y=\"60\" width=\"160\" height=\"112\" rx=\"8\" fill=\"none\" stroke=\"#7DB4FF\" stroke-width=\"2.2\"/><circle cx=\"513\" cy=\"75\" r=\"9.5\" fill=\"#2F6BFF\"/><rect x=\"507.4\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.00s\"/><rect x=\"510.2\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.13s\"/><rect x=\"513.0\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.26s\"/><rect x=\"515.8\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.39s\"/><rect x=\"518.6\" y=\"71\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.52s\"/></g><g transform=\"translate(374,150)\"><rect width=\"75.7\" height=\"16\" rx=\"8\" fill=\"#000\" fill-opacity=\".55\"/><rect width=\"75.7\" height=\"16\" rx=\"8\" fill=\"#2F6BFF\" class=\"av-on\" style=\"animation-delay:-6s\"/><g transform=\"translate(10,8) scale(.95)\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.1\" stroke-linecap=\"round\"><path d=\"M0,-4.2a1.9,1.9 0 0 1 1.9,1.9v2.4a1.9,1.9 0 0 1-3.8,0v-2.4A1.9,1.9 0 0 1 0,-4.2zM-3.2,0.4a3.2,3.2 0 0 0 6.4,0M0,3.6v1.8\"/><path d=\"M-4,-4 4,4\" class=\"av-off\" style=\"animation-delay:-6s\"/></g><text x=\"19\" y=\"11.4\" font-size=\"8.6\" font-weight=\"600\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">Grace Njeri</text></g></g><g class=\"sc-pop\" style=\"animation-delay:0.34s\"><g clip-path=\"url(#av-c3)\"><rect x=\"32\" y=\"180\" width=\"160\" height=\"112\" fill=\"#1B2A44\"/><image href=\"/av/v4.jpg\" x=\"32\" y=\"180\" width=\"160\" height=\"112\" preserveAspectRatio=\"xMidYMid slice\"/><foreignObject x=\"32\" y=\"180\" width=\"160\" height=\"112\"><video xmlns=\"http://www.w3.org/1999/xhtml\" class=\"av-vid\" src=\"/av/v4.mp4\" poster=\"/av/v4.jpg\" autoplay=\"\" muted=\"\" loop=\"\" playsinline=\"\" preload=\"auto\" style=\"width:100%;height:100%;object-fit:cover;display:block\"></video></foreignObject><rect x=\"32\" y=\"262\" width=\"160\" height=\"30\" fill=\"url(#av-bot)\"/></g><g class=\"av-on\" style=\"animation-delay:-3s\"><rect x=\"31\" y=\"179\" width=\"162\" height=\"114\" rx=\"9\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"4\" filter=\"url(#av-glow)\" opacity=\".9\"/><rect x=\"32\" y=\"180\" width=\"160\" height=\"112\" rx=\"8\" fill=\"none\" stroke=\"#7DB4FF\" stroke-width=\"2.2\"/><circle cx=\"177\" cy=\"195\" r=\"9.5\" fill=\"#2F6BFF\"/><rect x=\"171.4\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.00s\"/><rect x=\"174.2\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.13s\"/><rect x=\"177.0\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.26s\"/><rect x=\"179.8\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.39s\"/><rect x=\"182.6\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.52s\"/></g><g transform=\"translate(38,270)\"><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#000\" fill-opacity=\".55\"/><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#2F6BFF\" class=\"av-on\" style=\"animation-delay:-3s\"/><g transform=\"translate(10,8) scale(.95)\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.1\" stroke-linecap=\"round\"><path d=\"M0,-4.2a1.9,1.9 0 0 1 1.9,1.9v2.4a1.9,1.9 0 0 1-3.8,0v-2.4A1.9,1.9 0 0 1 0,-4.2zM-3.2,0.4a3.2,3.2 0 0 0 6.4,0M0,3.6v1.8\"/><path d=\"M-4,-4 4,4\" class=\"av-off\" style=\"animation-delay:-3s\"/></g><text x=\"19\" y=\"11.4\" font-size=\"8.6\" font-weight=\"600\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">Peter Otieno</text></g></g><g class=\"sc-pop\" style=\"animation-delay:0.42s\"><g clip-path=\"url(#av-c4)\"><rect x=\"200\" y=\"180\" width=\"160\" height=\"112\" fill=\"#1B2A44\"/><image href=\"/av/v5.jpg\" x=\"200\" y=\"180\" width=\"160\" height=\"112\" preserveAspectRatio=\"xMidYMid slice\"/><foreignObject x=\"200\" y=\"180\" width=\"160\" height=\"112\"><video xmlns=\"http://www.w3.org/1999/xhtml\" class=\"av-vid\" src=\"/av/v5.mp4\" poster=\"/av/v5.jpg\" autoplay=\"\" muted=\"\" loop=\"\" playsinline=\"\" preload=\"auto\" style=\"width:100%;height:100%;object-fit:cover;display:block\"></video></foreignObject><rect x=\"200\" y=\"262\" width=\"160\" height=\"30\" fill=\"url(#av-bot)\"/></g><g class=\"av-on\" style=\"animation-delay:-9s\"><rect x=\"199\" y=\"179\" width=\"162\" height=\"114\" rx=\"9\" fill=\"none\" stroke=\"#60A5FA\" stroke-width=\"4\" filter=\"url(#av-glow)\" opacity=\".9\"/><rect x=\"200\" y=\"180\" width=\"160\" height=\"112\" rx=\"8\" fill=\"none\" stroke=\"#7DB4FF\" stroke-width=\"2.2\"/><circle cx=\"345\" cy=\"195\" r=\"9.5\" fill=\"#2F6BFF\"/><rect x=\"339.4\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.00s\"/><rect x=\"342.2\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.13s\"/><rect x=\"345.0\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.26s\"/><rect x=\"347.8\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.39s\"/><rect x=\"350.6\" y=\"191\" width=\"1.6\" height=\"8\" rx=\".8\" fill=\"#FFFFFF\" class=\"av-bar\" style=\"animation-delay:0.52s\"/></g><g transform=\"translate(206,270)\"><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#000\" fill-opacity=\".55\"/><rect width=\"80.4\" height=\"16\" rx=\"8\" fill=\"#2F6BFF\" class=\"av-on\" style=\"animation-delay:-9s\"/><g transform=\"translate(10,8) scale(.95)\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.1\" stroke-linecap=\"round\"><path d=\"M0,-4.2a1.9,1.9 0 0 1 1.9,1.9v2.4a1.9,1.9 0 0 1-3.8,0v-2.4A1.9,1.9 0 0 1 0,-4.2zM-3.2,0.4a3.2,3.2 0 0 0 6.4,0M0,3.6v1.8\"/><path d=\"M-4,-4 4,4\" class=\"av-off\" style=\"animation-delay:-9s\"/></g><text x=\"19\" y=\"11.4\" font-size=\"8.6\" font-weight=\"600\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">Mary Wanjiku</text></g></g><g class=\"sc-pop\" style=\"animation-delay:0.50s\"><rect x=\"368\" y=\"180\" width=\"160\" height=\"112\" rx=\"8\" fill=\"url(#av-join)\"/><g transform=\"translate(448.0,224)\"><g fill=\"#FFFFFF\" fill-opacity=\".75\"><circle cx=\"-12\" cy=\"-6\" r=\"5\"/><path d=\"M-21,9c0-6 4-9.5 9-9.5s9,3.5 9,9.5z\"/><circle cx=\"12\" cy=\"-6\" r=\"5\"/><path d=\"M3,9c0-6 4-9.5 9-9.5s9,3.5 9,9.5z\"/></g><g fill=\"#FFFFFF\" stroke=\"#2647C4\" stroke-width=\"2.2\"><circle cx=\"0\" cy=\"-8\" r=\"6.5\"/><path d=\"M-12,12c0-8 5.4-12.5 12-12.5s12,4.5 12,12.5z\"/></g></g><text x=\"448.0\" y=\"263\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#FFFFFF\" font-family=\"Inter,sans-serif\">+6 joined</text></g><g class=\"sc-fadeup\" style=\"animation-delay:.6s\"><g transform=\"translate(196,334)\"><circle r=\"16\" fill=\"#1F2A3D\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" transform=\"scale(1.35)\"><path d=\"M0,-4.2a1.9,1.9 0 0 1 1.9,1.9v2.4a1.9,1.9 0 0 1-3.8,0v-2.4A1.9,1.9 0 0 1 0,-4.2zM-3.2,0.4a3.2,3.2 0 0 0 6.4,0M0,3.6v1.8\"/></g></g><g transform=\"translate(238,334)\"><circle r=\"16\" fill=\"#1F2A3D\"/><g fill=\"#fff\"><rect x=\"-8\" y=\"-5\" width=\"11\" height=\"10\" rx=\"2\"/><path d=\"M4,-2 9,-5 9,5 4,2z\"/></g></g><g transform=\"translate(280,334)\"><circle r=\"16\" fill=\"#1F2A3D\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"><rect x=\"-8\" y=\"-6\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M-3,2 0,-2 3,2M0,-2v5\" stroke-linecap=\"round\"/></g></g><g transform=\"translate(322,334)\"><circle r=\"16\" fill=\"#4B5563\"/><g fill=\"#fff\"><circle cx=\"-5\" r=\"1.7\"/><circle r=\"1.7\"/><circle cx=\"5\" r=\"1.7\"/></g></g><g transform=\"translate(364,334)\"><circle r=\"16\" fill=\"#EF4444\"/><path d=\"M-9,1c5-5 13-5 18,0l-2,3-4-1v-2c-2-1-4-1-6,0v2l-4,1z\" fill=\"#fff\"/></g></g><g class=\"sc-fadeup\" style=\"animation-delay:.8s\"><rect x=\"190\" y=\"360\" width=\"180\" height=\"30\" rx=\"15\" fill=\"var(--surface)\" stroke=\"var(--border)\"/><circle cx=\"208\" cy=\"375\" r=\"2.6\" fill=\"var(--faint, #A3AEC2)\"/><circle cx=\"220\" cy=\"375\" r=\"2.6\" fill=\"var(--faint, #A3AEC2)\"/><circle cx=\"340\" cy=\"375\" r=\"2.6\" fill=\"var(--faint, #A3AEC2)\"/><circle cx=\"352\" cy=\"375\" r=\"2.6\" fill=\"var(--faint, #A3AEC2)\"/><rect x=\"248\" y=\"372.0\" width=\"4\" height=\"6\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.00s\"/><rect x=\"256\" y=\"370.0\" width=\"4\" height=\"10\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.14s\"/><rect x=\"264\" y=\"368.0\" width=\"4\" height=\"14\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.28s\"/><rect x=\"272\" y=\"366.0\" width=\"4\" height=\"18\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.42s\"/><rect x=\"280\" y=\"364.0\" width=\"4\" height=\"22\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.56s\"/><rect x=\"288\" y=\"366.0\" width=\"4\" height=\"18\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.00s\"/><rect x=\"296\" y=\"368.0\" width=\"4\" height=\"14\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.14s\"/><rect x=\"304\" y=\"370.0\" width=\"4\" height=\"10\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.28s\"/><rect x=\"312\" y=\"372.0\" width=\"4\" height=\"6\" rx=\"2\" fill=\"var(--accent)\" class=\"av-wave\" style=\"animation-delay:0.42s\"/></g>"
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
