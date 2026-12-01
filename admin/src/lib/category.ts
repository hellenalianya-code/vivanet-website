import type { Tender } from './types';

export type Category = 'funding' | 'software' | 'av' | 'hardware';

export const CATEGORIES: { id: Category; label: string; icon: string; hint: string }[] = [
  { id: 'funding', label: 'Funding', icon: '💰', hint: 'Grants, accelerators, loans and awards' },
  { id: 'software', label: 'Software', icon: '💻', hint: 'Systems, websites, apps, portals, licences, data and automation' },
  { id: 'av', label: 'Audio visual', icon: '🎥', hint: 'AV, video conferencing, CCTV, sound, screens and event AV' },
  { id: 'hardware', label: 'Hardware', icon: '🖥️', hint: 'Computers, ICT equipment, networks, servers and devices' },
];

const AV = /\baudio[- ]?visual|\baudiovisual|\bA\/?V\b|video ?conferenc|telepresence|\bcctv\b|surveillance|camera|projector|\bscreens?\b|video wall|digital signage|\bsound\b|\bPA system|public address|conference (room|system)|boardroom|lecture capture|\bevent\b/i;
const HARDWARE = /hardware|computers?\b|laptops?|desktops?|printers?|\bservers?\b|data cent(re|er)|network (equipment|devices)|switch(es)?\b|routers?|firewalls? (appliance|hardware)|\bdevices\b|ict equipment|accessories|ups\b|cabling|tablets?/i;
const SOFTWARE = /software|system|\bapp(lication)?s?\b|portal|website|web\b|digiti[sz]|automation|licen[cs]e|microsoft|\bERP\b|\bMIS\b|\bLMS\b|learning management|platform|data\b|analytics|dashboard|records management|\bICT\b|digital/i;

/** Which of the four groups a tender belongs to (one group each). Section 4 of the report is AV. */
export function categoryOf(t: Pick<Tender, 'kind' | 'section' | 'title' | 'buyer'>): Category {
  if (t.kind === 'funding') return 'funding';
  const text = `${t.title} ${t.buyer}`;
  const section = t.section ?? '';
  if (/^4\b|audiovisual|cctv/i.test(section) || AV.test(t.title)) return 'av';
  // when a title mentions both, the kind of work named first decides ("Computers and software" = hardware)
  const hw = t.title.search(HARDWARE), sw = t.title.search(SOFTWARE);
  if (hw >= 0 && (sw < 0 || hw < sw)) return 'hardware';
  if (sw >= 0 || SOFTWARE.test(text) || /^3/.test(section)) return 'software';
  return HARDWARE.test(text) ? 'hardware' : 'software';
}
