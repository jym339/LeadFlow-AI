
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Send, 
  Layers, 
  Settings as SettingsIcon,
  Search,
  Plus,
  Filter,
  Download,
  Upload,
  BarChart2,
  Mail,
  MoreVertical,
  CheckCircle,
  XCircle,
  Clock,
  ExternalLink,
  FileText,
  Copy,
  Trash2,
  Edit2,
  Type as TypeIcon,
  Bold,
  Italic,
  Link as LinkIcon,
  Linkedin,
  Zap,
  Globe,
  Phone,
  FileSpreadsheet
} from 'lucide-react';

export const ICONS = {
  Dashboard: LayoutDashboard,
  Leads: Users,
  Campaigns: Send,
  Sequences: Layers,
  Templates: FileText,
  Settings: SettingsIcon,
  Search,
  Plus,
  Filter,
  Download,
  Upload,
  BarChart: BarChart2,
  Mail,
  MoreVertical,
  CheckCircle,
  XCircle,
  Clock,
  ExternalLink,
  Copy,
  Trash: Trash2,
  Edit: Edit2,
  RichText: TypeIcon,
  Bold,
  Italic,
  Link: LinkIcon,
  Linkedin,
  Zap,
  Globe,
  Phone,
  Sheets: FileSpreadsheet
};

export const MOCK_TEMPLATES = [
  {
    id: 't1',
    name: 'Initial Cold Outreach',
    subject: 'Question regarding {{company}}',
    body: 'Hi {{firstName}},\n\nI was looking into {{company}} and noticed your work in {{industry}}. Would love to connect and discuss how we can help with your current growth goals.',
    createdAt: '2023-11-01T10:00:00Z',
    updatedAt: '2023-11-05T15:30:00Z'
  },
  {
    id: 't2',
    name: 'Follow Up: 3 Days',
    subject: 'Just circling back',
    body: 'Hi {{firstName}},\n\nFollowing up on my previous note. I know you\'re busy at {{company}}, but I\'d love to get 10 minutes of your time.',
    createdAt: '2023-11-02T10:00:00Z',
    updatedAt: '2023-11-02T10:00:00Z'
  }
];

export const MOCK_LEADS: any[] = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Chen',
    company: 'TechFlow Systems',
    jobTitle: 'VP of Engineering',
    industry: 'Software',
    location: 'San Francisco, CA',
    email: 'sarah@techflow.io',
    linkedinUrl: 'linkedin.com/in/sarahchen',
    companySize: '201-500',
    tags: ['SaaS', 'High Intent'],
    status: 'new',
    createdAt: '2023-10-01T10:00:00Z'
  },
  {
    id: '2',
    firstName: 'Marcus',
    lastName: 'Johnson',
    company: 'BuildRight Inc',
    jobTitle: 'Director of Procurement',
    industry: 'Construction',
    location: 'Austin, TX',
    email: 'marcus.j@buildright.com',
    linkedinUrl: 'linkedin.com/in/marcusj',
    companySize: '1001-5000',
    tags: ['Fortune 500'],
    status: 'contacted',
    createdAt: '2023-10-02T11:30:00Z'
  },
  {
    id: '3',
    firstName: 'Elena',
    lastName: 'Rodriguez',
    company: 'GreenGrowth Marketing',
    jobTitle: 'CMO',
    industry: 'Marketing',
    location: 'Miami, FL',
    email: 'elena@greengrowth.com',
    linkedinUrl: 'linkedin.com/in/elenamkt',
    companySize: '51-200',
    tags: ['Marketing Lead'],
    status: 'new',
    createdAt: '2023-10-05T09:15:00Z'
  }
];

export const INDUSTRIES = [
  'Software',
  'Healthcare',
  'Finance',
  'Manufacturing',
  'Construction',
  'Marketing',
  'Real Estate',
  'Energy'
];

export const COMPANY_SIZES = [
  '1-10',
  '11-50',
  '51-200',
  '201-500',
  '501-1000',
  '1001-5000',
  '5000+'
];
