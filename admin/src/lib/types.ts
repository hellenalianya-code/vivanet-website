export type LeadStatus = 'new' | 'contacted' | 'site_visit' | 'quoted' | 'won' | 'lost';
export type LeadSource = 'form' | 'whatsapp' | 'call' | 'email' | 'referral' | 'tender' | 'manual';

export interface Lead {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  organisation: string | null;
  email: string | null;
  phone: string | null;
  service: string | null;
  message: string | null;
  source: LeadSource;
  page: string | null;
  status: LeadStatus;
  value_kes: number | null;
  next_follow_up: string | null; // yyyy-mm-dd
  next_step: string | null; // what to do on next_follow_up, e.g. "Send quote"
  notes: string | null;
}

export type ActivityKind = 'note' | 'status' | 'call' | 'email' | 'whatsapp' | 'meeting' | 'done';
export interface Activity {
  id: string;
  lead_id: string;
  created_at: string;
  kind: ActivityKind;
  body: string;
}

export type TenderStatus = 'new' | 'reviewing' | 'applying' | 'submitted' | 'won' | 'lost' | 'skipped';
export interface Tender {
  id: string;
  kind: 'tender' | 'funding' | 'prequalification';
  section: string | null;
  buyer: string;
  title: string;
  reference: string | null;
  posted: string | null;
  closes: string | null;
  closes_on: string | null;
  fit: string | null;
  link: string | null;
  first_seen: string;
  last_seen: string;
  status: TenderStatus;
  next_step: string | null;
  next_step_on: string | null;
  proposal_path: string | null; // tailored Word draft in the 'proposals' storage bucket
  proposal_summary: string | null;
  notes: string | null;
  updated_at: string;
}

export interface Task {
  id: string;
  created_at: string;
  title: string;
  due: string | null;
  priority: 'low' | 'normal' | 'high';
  done: boolean;
  done_at: string | null;
  lead_id: string | null;
  tender_id: string | null;
}

export interface SiteEvent {
  id: number;
  created_at: string;
  type: 'pageview' | 'click';
  path: string;
  label: string | null;
  referrer: string | null;
  session: string | null;
  device: 'mobile' | 'tablet' | 'desktop' | null;
}

export interface TableMap {
  leads: Lead;
  lead_activity: Activity;
  tenders: Tender;
  tasks: Task;
  events: SiteEvent;
}
export type TableName = keyof TableMap;

export const LEAD_STATUS: { id: LeadStatus; label: string }[] = [
  { id: 'new', label: 'New' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'site_visit', label: 'Site visit' },
  { id: 'quoted', label: 'Quoted' },
  { id: 'won', label: 'Won' },
  { id: 'lost', label: 'Lost' },
];
export const TENDER_STATUS: { id: TenderStatus; label: string }[] = [
  { id: 'new', label: 'New' },
  { id: 'reviewing', label: 'Reviewing' },
  { id: 'applying', label: 'Applying' },
  { id: 'submitted', label: 'Submitted' },
  { id: 'won', label: 'Won' },
  { id: 'lost', label: 'Lost' },
  { id: 'skipped', label: 'Skipped' },
];
export const SOURCE_LABEL: Record<LeadSource, string> = {
  form: 'Website form',
  whatsapp: 'WhatsApp',
  call: 'Phone call',
  email: 'Email',
  referral: 'Referral',
  tender: 'Tender',
  manual: 'Added by hand',
};
export const SERVICES = [
  'AV & video conferencing',
  'Unified communications',
  'CCTV & surveillance',
  'Event AV & rental',
  'Software & digital',
  'Vivanet Care',
  'Not sure yet',
];
