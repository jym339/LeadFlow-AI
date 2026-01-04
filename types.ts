
export interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  company: string;
  jobTitle: string;
  industry: string;
  location: string;
  email: string;
  phoneNumber?: string;
  linkedinUrl: string;
  companySize?: string;
  tags: string[];
  status: 'new' | 'contacted' | 'bounced' | 'unsubscribed';
  createdAt: string;
}

export interface EmailStep {
  id: string;
  subject: string;
  body: string;
  delayHours: number;
  templateId?: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export interface Sequence {
  id: string;
  name: string;
  steps: EmailStep[];
  createdAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  sequenceId: string;
  leadIds: string[];
  status: 'draft' | 'active' | 'paused' | 'completed';
  stats: {
    sent: number;
    opened: number;
    replied: number;
  };
  createdAt: string;
}

export type ViewType = 'dashboard' | 'leads' | 'campaigns' | 'sequences' | 'templates' | 'settings' | 'scraper';
