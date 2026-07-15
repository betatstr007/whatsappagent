// ============================================================
// ViralSpike — Comprehensive Mock Data
// ============================================================

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

export type ClientStatus = 'active' | 'trial' | 'inactive' | 'suspended';
export type Plan = 'Starter' | 'Growth' | 'Pro' | 'Enterprise';
export type CampaignStatus = 'running' | 'scheduled' | 'completed' | 'paused' | 'draft';
export type ContactTag = 'lead' | 'customer' | 'vip' | 'cold' | 'hot' | 'follow-up' | 'vendor' | 'supplier';

export interface Client {
  id: string;
  name: string;
  category: string;
  city: string;
  plan: Plan;
  mrr: number;
  status: ClientStatus;
  lastActive: string;
  agentCode: string;
  phone: string;
  email: string;
  joinedAt: string;
  contactsSent: number;
  chatbotActive: boolean;
  campaignsRun: number;
}

export interface Campaign {
  id: string;
  clientId: string;
  clientName: string;
  name: string;
  status: CampaignStatus;
  totalMessages: number;
  delivered: number;
  read: number;
  replied: number;
  clicks: number;
  scheduledAt: string;
  completedAt?: string;
  templateName: string;
  city: string;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  city: string;
  tags: ContactTag[];
  lastSeen: string;
  status: 'online' | 'offline' | 'unknown';
  clientId: string;
  addedAt: string;
  messageCount: number;
  notes?: string;
}

export interface Agent {
  id: string;
  name: string;
  city: string;
  leads: number;
  conversions: number;
  commission: number;
  rating: number;
  phone: string;
  joinedAt: string;
  activeClients: number;
  mrr: number;
  code: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Diamond';
}

export interface Transaction {
  id: string;
  clientId: string;
  clientName: string;
  amount: number;
  plan: Plan;
  type: 'subscription' | 'upgrade' | 'renewal' | 'refund';
  status: 'completed' | 'pending' | 'failed';
  date: string;
  method: 'JazzCash' | 'EasyPaisa' | 'Bank Transfer' | 'Cash';
}

export interface RevenueMetrics {
  mrr: number;
  arr: number;
  growth: number;
  churn: number;
  activeClients: number;
  trialClients: number;
  avgRevenuePerUser: number;
  ltv: number;
  cac: number;
  nrr: number;
  newMrr: number;
  expansionMrr: number;
  churnedMrr: number;
}

export interface PunjabCity {
  name: string;
  population: number;
  businesses: number;
  tier: 1 | 2 | 3;
  region: string;
  agentPresent: boolean;
}

export interface ChatbotTemplate {
  id: string;
  name: string;
  category: string;
  language: 'Urdu' | 'English' | 'Roman Urdu';
  description: string;
  triggers: string[];
  responses: number;
  usedBy: number;
}

export interface CaseStudy {
  id: string;
  businessName: string;
  category: string;
  city: string;
  plan: Plan;
  challenge: string;
  solution: string;
  results: {
    revenueGrowth: number;
    leadsGenerated: number;
    timeSaved: number;
    roi: number;
  };
  quote: string;
  ownerName: string;
  duration: string;
}

// ─────────────────────────────────────────────
// CLIENTS (20 entries)
// ─────────────────────────────────────────────

export const clients: Client[] = [
  {
    id: 'CLT001',
    name: 'Al-Fatah Foods',
    category: 'Restaurant & Food',
    city: 'Lahore',
    plan: 'Growth',
    mrr: 8999,
    status: 'active',
    lastActive: '2026-07-15T10:30:00Z',
    agentCode: 'AGT001',
    phone: '+923001234567',
    email: 'alfatah@gmail.com',
    joinedAt: '2026-02-10',
    contactsSent: 12400,
    chatbotActive: true,
    campaignsRun: 28,
  },
  {
    id: 'CLT002',
    name: 'Malik Motors',
    category: 'Automobile',
    city: 'Faisalabad',
    plan: 'Pro',
    mrr: 17999,
    status: 'active',
    lastActive: '2026-07-15T09:15:00Z',
    agentCode: 'AGT002',
    phone: '+923011234567',
    email: 'malikmotors@yahoo.com',
    joinedAt: '2026-01-15',
    contactsSent: 34200,
    chatbotActive: true,
    campaignsRun: 52,
  },
  {
    id: 'CLT003',
    name: 'Sara Boutique',
    category: 'Fashion & Clothing',
    city: 'Lahore',
    plan: 'Starter',
    mrr: 3999,
    status: 'active',
    lastActive: '2026-07-14T18:45:00Z',
    agentCode: 'AGT001',
    phone: '+923021234567',
    email: 'sara.boutique@gmail.com',
    joinedAt: '2026-04-01',
    contactsSent: 5600,
    chatbotActive: false,
    campaignsRun: 9,
  },
  {
    id: 'CLT004',
    name: 'Chaudhry Real Estate',
    category: 'Real Estate',
    city: 'Rawalpindi',
    plan: 'Enterprise',
    mrr: 34999,
    status: 'active',
    lastActive: '2026-07-15T11:00:00Z',
    agentCode: 'AGT003',
    phone: '+923031234567',
    email: 'chaudhryrealestate@outlook.com',
    joinedAt: '2025-11-20',
    contactsSent: 98700,
    chatbotActive: true,
    campaignsRun: 87,
  },
  {
    id: 'CLT005',
    name: 'Zenith Clinic',
    category: 'Healthcare',
    city: 'Multan',
    plan: 'Growth',
    mrr: 8999,
    status: 'active',
    lastActive: '2026-07-15T08:00:00Z',
    agentCode: 'AGT004',
    phone: '+923041234567',
    email: 'zenithclinic@gmail.com',
    joinedAt: '2026-03-05',
    contactsSent: 18900,
    chatbotActive: true,
    campaignsRun: 34,
  },
  {
    id: 'CLT006',
    name: 'Riaz Electronics',
    category: 'Electronics',
    city: 'Gujranwala',
    plan: 'Growth',
    mrr: 8999,
    status: 'trial',
    lastActive: '2026-07-13T16:20:00Z',
    agentCode: 'AGT002',
    phone: '+923051234567',
    email: 'riazelectronics@gmail.com',
    joinedAt: '2026-07-01',
    contactsSent: 2100,
    chatbotActive: true,
    campaignsRun: 3,
  },
  {
    id: 'CLT007',
    name: 'Babar Travel Agency',
    category: 'Travel & Tourism',
    city: 'Lahore',
    plan: 'Pro',
    mrr: 17999,
    status: 'active',
    lastActive: '2026-07-15T12:30:00Z',
    agentCode: 'AGT001',
    phone: '+923061234567',
    email: 'babartravel@gmail.com',
    joinedAt: '2026-01-25',
    contactsSent: 45300,
    chatbotActive: true,
    campaignsRun: 63,
  },
  {
    id: 'CLT008',
    name: 'Green Valley Farm',
    category: 'Agriculture',
    city: 'Sahiwal',
    plan: 'Starter',
    mrr: 3999,
    status: 'active',
    lastActive: '2026-07-14T14:00:00Z',
    agentCode: 'AGT005',
    phone: '+923071234567',
    email: 'greenvalleyfarm@gmail.com',
    joinedAt: '2026-05-10',
    contactsSent: 3400,
    chatbotActive: false,
    campaignsRun: 6,
  },
  {
    id: 'CLT009',
    name: 'Imran Law Associates',
    category: 'Legal Services',
    city: 'Lahore',
    plan: 'Growth',
    mrr: 8999,
    status: 'active',
    lastActive: '2026-07-15T13:00:00Z',
    agentCode: 'AGT001',
    phone: '+923081234567',
    email: 'imranlaw@gmail.com',
    joinedAt: '2026-02-28',
    contactsSent: 11200,
    chatbotActive: true,
    campaignsRun: 22,
  },
  {
    id: 'CLT010',
    name: 'Hafeez Education Hub',
    category: 'Education',
    city: 'Faisalabad',
    plan: 'Growth',
    mrr: 8999,
    status: 'active',
    lastActive: '2026-07-15T07:30:00Z',
    agentCode: 'AGT002',
    phone: '+923091234567',
    email: 'hafeezedu@gmail.com',
    joinedAt: '2026-03-15',
    contactsSent: 16700,
    chatbotActive: true,
    campaignsRun: 31,
  },
  {
    id: 'CLT011',
    name: 'City Gym & Fitness',
    category: 'Health & Fitness',
    city: 'Lahore',
    plan: 'Starter',
    mrr: 3999,
    status: 'inactive',
    lastActive: '2026-06-10T10:00:00Z',
    agentCode: 'AGT001',
    phone: '+923101234567',
    email: 'citygym@gmail.com',
    joinedAt: '2026-03-20',
    contactsSent: 4200,
    chatbotActive: false,
    campaignsRun: 7,
  },
  {
    id: 'CLT012',
    name: 'Pak Solar Solutions',
    category: 'Solar Energy',
    city: 'Sialkot',
    plan: 'Pro',
    mrr: 17999,
    status: 'active',
    lastActive: '2026-07-15T09:45:00Z',
    agentCode: 'AGT006',
    phone: '+923111234567',
    email: 'paksolar@gmail.com',
    joinedAt: '2026-01-08',
    contactsSent: 52100,
    chatbotActive: true,
    campaignsRun: 74,
  },
  {
    id: 'CLT013',
    name: 'Tariq Furniture House',
    category: 'Furniture',
    city: 'Chiniot',
    plan: 'Growth',
    mrr: 8999,
    status: 'active',
    lastActive: '2026-07-14T15:30:00Z',
    agentCode: 'AGT007',
    phone: '+923121234567',
    email: 'tariqfurniture@gmail.com',
    joinedAt: '2026-04-12',
    contactsSent: 8900,
    chatbotActive: true,
    campaignsRun: 17,
  },
  {
    id: 'CLT014',
    name: 'Noor Pharmacy',
    category: 'Pharmacy',
    city: 'Multan',
    plan: 'Starter',
    mrr: 3999,
    status: 'trial',
    lastActive: '2026-07-15T11:20:00Z',
    agentCode: 'AGT004',
    phone: '+923131234567',
    email: 'noorpharmacy@gmail.com',
    joinedAt: '2026-07-08',
    contactsSent: 890,
    chatbotActive: true,
    campaignsRun: 2,
  },
  {
    id: 'CLT015',
    name: 'Delta Textiles',
    category: 'Textile',
    city: 'Faisalabad',
    plan: 'Enterprise',
    mrr: 34999,
    status: 'active',
    lastActive: '2026-07-15T08:30:00Z',
    agentCode: 'AGT002',
    phone: '+923141234567',
    email: 'deltatextiles@gmail.com',
    joinedAt: '2025-12-01',
    contactsSent: 134500,
    chatbotActive: true,
    campaignsRun: 112,
  },
  {
    id: 'CLT016',
    name: 'KFC Franchise Owner',
    category: 'Fast Food',
    city: 'Rawalpindi',
    plan: 'Pro',
    mrr: 17999,
    status: 'active',
    lastActive: '2026-07-15T10:00:00Z',
    agentCode: 'AGT003',
    phone: '+923151234567',
    email: 'kfc.franchise.rwp@gmail.com',
    joinedAt: '2026-02-05',
    contactsSent: 67200,
    chatbotActive: true,
    campaignsRun: 89,
  },
  {
    id: 'CLT017',
    name: 'Ahmed Steel Works',
    category: 'Manufacturing',
    city: 'Gujranwala',
    plan: 'Growth',
    mrr: 8999,
    status: 'active',
    lastActive: '2026-07-14T17:00:00Z',
    agentCode: 'AGT008',
    phone: '+923161234567',
    email: 'ahmedsteel@gmail.com',
    joinedAt: '2026-04-22',
    contactsSent: 9800,
    chatbotActive: false,
    campaignsRun: 14,
  },
  {
    id: 'CLT018',
    name: 'Super Sweets',
    category: 'Bakery & Sweets',
    city: 'Lahore',
    plan: 'Starter',
    mrr: 3999,
    status: 'active',
    lastActive: '2026-07-15T09:00:00Z',
    agentCode: 'AGT001',
    phone: '+923171234567',
    email: 'supersweets@gmail.com',
    joinedAt: '2026-05-20',
    contactsSent: 6700,
    chatbotActive: true,
    campaignsRun: 11,
  },
  {
    id: 'CLT019',
    name: 'M&K Construction',
    category: 'Construction',
    city: 'Lahore',
    plan: 'Enterprise',
    mrr: 34999,
    status: 'active',
    lastActive: '2026-07-15T11:45:00Z',
    agentCode: 'AGT001',
    phone: '+923181234567',
    email: 'mkconstruction@gmail.com',
    joinedAt: '2025-10-15',
    contactsSent: 201000,
    chatbotActive: true,
    campaignsRun: 145,
  },
  {
    id: 'CLT020',
    name: 'Bright Mind Academy',
    category: 'Education',
    city: 'Sargodha',
    plan: 'Growth',
    mrr: 8999,
    status: 'trial',
    lastActive: '2026-07-15T13:30:00Z',
    agentCode: 'AGT009',
    phone: '+923191234567',
    email: 'brightmind@gmail.com',
    joinedAt: '2026-07-05',
    contactsSent: 1200,
    chatbotActive: true,
    campaignsRun: 2,
  },
];

// ─────────────────────────────────────────────
// CAMPAIGNS (15 entries)
// ─────────────────────────────────────────────

export const campaigns: Campaign[] = [
  {
    id: 'CMP001',
    clientId: 'CLT001',
    clientName: 'Al-Fatah Foods',
    name: 'Eid Special Menu Launch',
    status: 'completed',
    totalMessages: 4500,
    delivered: 4410,
    read: 3200,
    replied: 890,
    clicks: 1240,
    scheduledAt: '2026-06-28T10:00:00Z',
    completedAt: '2026-06-28T11:30:00Z',
    templateName: 'eid_promo_food',
    city: 'Lahore',
  },
  {
    id: 'CMP002',
    clientId: 'CLT002',
    clientName: 'Malik Motors',
    name: 'Ramadan Car Sale 2026',
    status: 'completed',
    totalMessages: 12000,
    delivered: 11760,
    read: 8900,
    replied: 2300,
    clicks: 3400,
    scheduledAt: '2026-03-15T09:00:00Z',
    completedAt: '2026-03-15T10:15:00Z',
    templateName: 'car_sale_promo',
    city: 'Faisalabad',
  },
  {
    id: 'CMP003',
    clientId: 'CLT004',
    clientName: 'Chaudhry Real Estate',
    name: 'New Housing Scheme — Phase 3',
    status: 'running',
    totalMessages: 35000,
    delivered: 28700,
    read: 19800,
    replied: 5600,
    clicks: 7200,
    scheduledAt: '2026-07-10T08:00:00Z',
    templateName: 'realestate_new_project',
    city: 'Rawalpindi',
  },
  {
    id: 'CMP004',
    clientId: 'CLT007',
    clientName: 'Babar Travel Agency',
    name: 'Umrah Packages Summer 2026',
    status: 'running',
    totalMessages: 18000,
    delivered: 15300,
    read: 11200,
    replied: 3400,
    clicks: 4800,
    scheduledAt: '2026-07-12T07:00:00Z',
    templateName: 'umrah_package_special',
    city: 'Lahore',
  },
  {
    id: 'CMP005',
    clientId: 'CLT012',
    clientName: 'Pak Solar Solutions',
    name: 'Solar Panel Summer Offer',
    status: 'completed',
    totalMessages: 22000,
    delivered: 21560,
    read: 16800,
    replied: 4200,
    clicks: 6100,
    scheduledAt: '2026-06-01T09:00:00Z',
    completedAt: '2026-06-01T10:45:00Z',
    templateName: 'solar_summer_offer',
    city: 'Sialkot',
  },
  {
    id: 'CMP006',
    clientId: 'CLT015',
    clientName: 'Delta Textiles',
    name: 'B2B Fabric Sale — Trade Partners',
    status: 'running',
    totalMessages: 55000,
    delivered: 47300,
    read: 32100,
    replied: 8900,
    clicks: 12300,
    scheduledAt: '2026-07-08T06:00:00Z',
    templateName: 'b2b_fabric_wholesale',
    city: 'Faisalabad',
  },
  {
    id: 'CMP007',
    clientId: 'CLT005',
    clientName: 'Zenith Clinic',
    name: 'Free Checkup Camp July',
    status: 'scheduled',
    totalMessages: 8000,
    delivered: 0,
    read: 0,
    replied: 0,
    clicks: 0,
    scheduledAt: '2026-07-20T08:00:00Z',
    templateName: 'clinic_free_camp',
    city: 'Multan',
  },
  {
    id: 'CMP008',
    clientId: 'CLT016',
    clientName: 'KFC Franchise Owner',
    name: 'Weekend Deal — Buy 1 Get 1',
    status: 'completed',
    totalMessages: 25000,
    delivered: 24500,
    read: 20100,
    replied: 5600,
    clicks: 8900,
    scheduledAt: '2026-07-05T11:00:00Z',
    completedAt: '2026-07-05T12:00:00Z',
    templateName: 'fast_food_bogo',
    city: 'Rawalpindi',
  },
  {
    id: 'CMP009',
    clientId: 'CLT009',
    clientName: 'Imran Law Associates',
    name: 'Free Legal Consultation Week',
    status: 'completed',
    totalMessages: 4200,
    delivered: 4116,
    read: 2900,
    replied: 780,
    clicks: 1100,
    scheduledAt: '2026-06-20T09:00:00Z',
    completedAt: '2026-06-20T10:20:00Z',
    templateName: 'legal_free_consult',
    city: 'Lahore',
  },
  {
    id: 'CMP010',
    clientId: 'CLT010',
    clientName: 'Hafeez Education Hub',
    name: 'Matric Result — Admission Drive',
    status: 'running',
    totalMessages: 14000,
    delivered: 11900,
    read: 8700,
    replied: 2300,
    clicks: 3100,
    scheduledAt: '2026-07-11T10:00:00Z',
    templateName: 'edu_admission_matric',
    city: 'Faisalabad',
  },
  {
    id: 'CMP011',
    clientId: 'CLT013',
    clientName: 'Tariq Furniture House',
    name: 'Clearance Sale — Up to 40% Off',
    status: 'scheduled',
    totalMessages: 6000,
    delivered: 0,
    read: 0,
    replied: 0,
    clicks: 0,
    scheduledAt: '2026-07-18T09:00:00Z',
    templateName: 'furniture_clearance',
    city: 'Chiniot',
  },
  {
    id: 'CMP012',
    clientId: 'CLT018',
    clientName: 'Super Sweets',
    name: 'Shab-e-Barat Special Mithai',
    status: 'completed',
    totalMessages: 3200,
    delivered: 3136,
    read: 2400,
    replied: 680,
    clicks: 920,
    scheduledAt: '2026-02-25T08:00:00Z',
    completedAt: '2026-02-25T09:00:00Z',
    templateName: 'sweets_festive_offer',
    city: 'Lahore',
  },
  {
    id: 'CMP013',
    clientId: 'CLT019',
    clientName: 'M&K Construction',
    name: 'Affordable Homes — Booking Open',
    status: 'running',
    totalMessages: 80000,
    delivered: 68000,
    read: 47000,
    replied: 13000,
    clicks: 18000,
    scheduledAt: '2026-07-01T07:00:00Z',
    templateName: 'construction_booking_open',
    city: 'Lahore',
  },
  {
    id: 'CMP014',
    clientId: 'CLT003',
    clientName: 'Sara Boutique',
    name: 'Summer Collection 2026',
    status: 'paused',
    totalMessages: 2500,
    delivered: 1800,
    read: 1200,
    replied: 320,
    clicks: 450,
    scheduledAt: '2026-07-03T10:00:00Z',
    templateName: 'fashion_summer_collection',
    city: 'Lahore',
  },
  {
    id: 'CMP015',
    clientId: 'CLT017',
    clientName: 'Ahmed Steel Works',
    name: 'Construction Season B2B Outreach',
    status: 'draft',
    totalMessages: 5000,
    delivered: 0,
    read: 0,
    replied: 0,
    clicks: 0,
    scheduledAt: '2026-07-22T09:00:00Z',
    templateName: 'steel_b2b_construction',
    city: 'Gujranwala',
  },
];

// ─────────────────────────────────────────────
// CONTACTS (30 entries)
// ─────────────────────────────────────────────

export const contacts: Contact[] = [
  { id: 'CON001', name: 'Muhammad Ali Khan', phone: '+923001234567', city: 'Lahore', tags: ['hot', 'lead'], lastSeen: '2026-07-15T14:00:00Z', status: 'online', clientId: 'CLT001', addedAt: '2026-06-01', messageCount: 23, notes: 'Interested in catering package' },
  { id: 'CON002', name: 'Ayesha Raza', phone: '+923011234567', city: 'Lahore', tags: ['customer', 'vip'], lastSeen: '2026-07-15T13:30:00Z', status: 'online', clientId: 'CLT001', addedAt: '2026-05-15', messageCount: 45, notes: 'Repeat buyer' },
  { id: 'CON003', name: 'Usman Tariq', phone: '+923021234567', city: 'Faisalabad', tags: ['lead', 'follow-up'], lastSeen: '2026-07-14T18:00:00Z', status: 'offline', clientId: 'CLT002', addedAt: '2026-07-01', messageCount: 8, notes: 'Test drive requested' },
  { id: 'CON004', name: 'Sana Malik', phone: '+923031234567', city: 'Lahore', tags: ['customer'], lastSeen: '2026-07-15T11:00:00Z', status: 'online', clientId: 'CLT003', addedAt: '2026-04-20', messageCount: 17, notes: '' },
  { id: 'CON005', name: 'Bilal Hassan', phone: '+923041234567', city: 'Rawalpindi', tags: ['hot', 'lead'], lastSeen: '2026-07-15T12:45:00Z', status: 'online', clientId: 'CLT004', addedAt: '2026-07-10', messageCount: 12, notes: '2 kanal plot interested' },
  { id: 'CON006', name: 'Fatima Khurshid', phone: '+923051234567', city: 'Multan', tags: ['customer', 'vip'], lastSeen: '2026-07-15T09:00:00Z', status: 'online', clientId: 'CLT005', addedAt: '2026-03-10', messageCount: 56, notes: 'Monthly patient' },
  { id: 'CON007', name: 'Zafar Iqbal', phone: '+923061234567', city: 'Gujranwala', tags: ['lead', 'cold'], lastSeen: '2026-07-10T16:00:00Z', status: 'offline', clientId: 'CLT006', addedAt: '2026-07-02', messageCount: 3, notes: '' },
  { id: 'CON008', name: 'Naila Ahmed', phone: '+923071234567', city: 'Lahore', tags: ['customer', 'hot'], lastSeen: '2026-07-15T13:00:00Z', status: 'online', clientId: 'CLT007', addedAt: '2026-02-14', messageCount: 78, notes: 'Booked Umrah package' },
  { id: 'CON009', name: 'Waseem Shah', phone: '+923081234567', city: 'Sahiwal', tags: ['customer'], lastSeen: '2026-07-13T14:30:00Z', status: 'offline', clientId: 'CLT008', addedAt: '2026-05-12', messageCount: 9, notes: '' },
  { id: 'CON010', name: 'Amna Siddiqui', phone: '+923091234567', city: 'Lahore', tags: ['lead', 'follow-up'], lastSeen: '2026-07-15T10:30:00Z', status: 'online', clientId: 'CLT009', addedAt: '2026-06-25', messageCount: 14, notes: 'Property dispute case' },
  { id: 'CON011', name: 'Kamran Javed', phone: '+923101234567', city: 'Faisalabad', tags: ['customer', 'vip'], lastSeen: '2026-07-15T08:00:00Z', status: 'online', clientId: 'CLT010', addedAt: '2026-03-20', messageCount: 34, notes: 'Matric prep student parent' },
  { id: 'CON012', name: 'Rafia Noon', phone: '+923111234567', city: 'Lahore', tags: ['lead'], lastSeen: '2026-07-12T19:00:00Z', status: 'offline', clientId: 'CLT003', addedAt: '2026-07-08', messageCount: 5, notes: '' },
  { id: 'CON013', name: 'Asad Mehmood', phone: '+923121234567', city: 'Sialkot', tags: ['customer', 'hot'], lastSeen: '2026-07-15T11:30:00Z', status: 'online', clientId: 'CLT012', addedAt: '2026-02-01', messageCount: 67, notes: '20 panel order placed' },
  { id: 'CON014', name: 'Hina Qureshi', phone: '+923131234567', city: 'Chiniot', tags: ['customer'], lastSeen: '2026-07-14T15:00:00Z', status: 'offline', clientId: 'CLT013', addedAt: '2026-04-15', messageCount: 21, notes: 'Bedroom set ordered' },
  { id: 'CON015', name: 'Irfan Butt', phone: '+923141234567', city: 'Multan', tags: ['lead', 'follow-up'], lastSeen: '2026-07-15T13:45:00Z', status: 'online', clientId: 'CLT014', addedAt: '2026-07-09', messageCount: 7, notes: '' },
  { id: 'CON016', name: 'Sadia Pervaiz', phone: '+923151234567', city: 'Faisalabad', tags: ['vendor', 'supplier'], lastSeen: '2026-07-15T07:30:00Z', status: 'online', clientId: 'CLT015', addedAt: '2026-01-10', messageCount: 89, notes: 'Cotton supplier' },
  { id: 'CON017', name: 'Adnan Cheema', phone: '+923161234567', city: 'Rawalpindi', tags: ['customer', 'vip'], lastSeen: '2026-07-15T12:00:00Z', status: 'online', clientId: 'CLT016', addedAt: '2026-03-01', messageCount: 43, notes: 'Regular customer' },
  { id: 'CON018', name: 'Maryam Arshad', phone: '+923171234567', city: 'Gujranwala', tags: ['lead', 'cold'], lastSeen: '2026-07-08T11:00:00Z', status: 'offline', clientId: 'CLT017', addedAt: '2026-06-20', messageCount: 4, notes: '' },
  { id: 'CON019', name: 'Tariq Mahmood', phone: '+923181234567', city: 'Lahore', tags: ['customer'], lastSeen: '2026-07-15T09:30:00Z', status: 'online', clientId: 'CLT018', addedAt: '2026-05-25', messageCount: 19, notes: 'Mithai order for wedding' },
  { id: 'CON020', name: 'Saima Nawaz', phone: '+923191234567', city: 'Lahore', tags: ['hot', 'lead'], lastSeen: '2026-07-15T14:15:00Z', status: 'online', clientId: 'CLT019', addedAt: '2026-07-11', messageCount: 10, notes: '3 marla house inquiry' },
  { id: 'CON021', name: 'Faisal Rathore', phone: '+923201234567', city: 'Sargodha', tags: ['lead'], lastSeen: '2026-07-15T13:00:00Z', status: 'online', clientId: 'CLT020', addedAt: '2026-07-06', messageCount: 8, notes: 'FSc admission inquiry' },
  { id: 'CON022', name: 'Nadia Hussain', phone: '+923211234567', city: 'Lahore', tags: ['customer', 'vip'], lastSeen: '2026-07-15T10:00:00Z', status: 'online', clientId: 'CLT001', addedAt: '2026-04-01', messageCount: 62, notes: '' },
  { id: 'CON023', name: 'Zubair Ashraf', phone: '+923221234567', city: 'Faisalabad', tags: ['vendor'], lastSeen: '2026-07-14T16:00:00Z', status: 'offline', clientId: 'CLT015', addedAt: '2026-02-15', messageCount: 37, notes: 'Polyester yarn supplier' },
  { id: 'CON024', name: 'Aliya Rehman', phone: '+923231234567', city: 'Multan', tags: ['customer'], lastSeen: '2026-07-15T08:30:00Z', status: 'online', clientId: 'CLT005', addedAt: '2026-04-05', messageCount: 28, notes: '' },
  { id: 'CON025', name: 'Shahzad Awan', phone: '+923241234567', city: 'Rawalpindi', tags: ['lead', 'hot'], lastSeen: '2026-07-15T11:45:00Z', status: 'online', clientId: 'CLT004', addedAt: '2026-07-12', messageCount: 9, notes: '5 marla plot near GT road' },
  { id: 'CON026', name: 'Rukhsana Bibi', phone: '+923251234567', city: 'Lahore', tags: ['customer'], lastSeen: '2026-07-13T12:00:00Z', status: 'offline', clientId: 'CLT007', addedAt: '2026-03-18', messageCount: 31, notes: '' },
  { id: 'CON027', name: 'Amir Shahzad', phone: '+923261234567', city: 'Sialkot', tags: ['customer', 'vip'], lastSeen: '2026-07-15T13:00:00Z', status: 'online', clientId: 'CLT012', addedAt: '2026-01-20', messageCount: 94, notes: 'Commercial solar installation' },
  { id: 'CON028', name: 'Ghazala Toor', phone: '+923271234567', city: 'Lahore', tags: ['follow-up', 'lead'], lastSeen: '2026-07-14T19:00:00Z', status: 'offline', clientId: 'CLT009', addedAt: '2026-07-02', messageCount: 6, notes: '' },
  { id: 'CON029', name: 'Naeem Bajwa', phone: '+923281234567', city: 'Gujranwala', tags: ['customer'], lastSeen: '2026-07-15T09:00:00Z', status: 'online', clientId: 'CLT017', addedAt: '2026-05-10', messageCount: 22, notes: 'Steel beam bulk order' },
  { id: 'CON030', name: 'Uzma Shafiq', phone: '+923291234567', city: 'Lahore', tags: ['lead', 'cold'], lastSeen: '2026-07-09T14:00:00Z', status: 'offline', clientId: 'CLT011', addedAt: '2026-06-01', messageCount: 3, notes: '' },
];

// ─────────────────────────────────────────────
// AGENTS (10 entries)
// ─────────────────────────────────────────────

export const agents: Agent[] = [
  {
    id: 'AGT001',
    name: 'Rana Bilal Ahmed',
    city: 'Lahore',
    leads: 78,
    conversions: 31,
    commission: 187400,
    rating: 4.9,
    phone: '+923001110001',
    joinedAt: '2025-10-01',
    activeClients: 8,
    mrr: 124990,
    code: 'AGT001',
    tier: 'Diamond',
  },
  {
    id: 'AGT002',
    name: 'Wasif Mahmood',
    city: 'Faisalabad',
    leads: 62,
    conversions: 24,
    commission: 143200,
    rating: 4.7,
    phone: '+923001110002',
    joinedAt: '2025-11-15',
    activeClients: 6,
    mrr: 97990,
    code: 'AGT002',
    tier: 'Gold',
  },
  {
    id: 'AGT003',
    name: 'Kashif Raza',
    city: 'Rawalpindi',
    leads: 45,
    conversions: 18,
    commission: 108800,
    rating: 4.6,
    phone: '+923001110003',
    joinedAt: '2025-12-01',
    activeClients: 5,
    mrr: 70992,
    code: 'AGT003',
    tier: 'Gold',
  },
  {
    id: 'AGT004',
    name: 'Tahir Abbas',
    city: 'Multan',
    leads: 38,
    conversions: 14,
    commission: 82600,
    rating: 4.5,
    phone: '+923001110004',
    joinedAt: '2026-01-10',
    activeClients: 4,
    mrr: 55993,
    code: 'AGT004',
    tier: 'Silver',
  },
  {
    id: 'AGT005',
    name: 'Shahid Karim',
    city: 'Sahiwal',
    leads: 24,
    conversions: 8,
    commission: 41200,
    rating: 4.3,
    phone: '+923001110005',
    joinedAt: '2026-02-20',
    activeClients: 3,
    mrr: 23994,
    code: 'AGT005',
    tier: 'Bronze',
  },
  {
    id: 'AGT006',
    name: 'Asif Nawaz',
    city: 'Sialkot',
    leads: 52,
    conversions: 20,
    commission: 119600,
    rating: 4.8,
    phone: '+923001110006',
    joinedAt: '2025-12-10',
    activeClients: 5,
    mrr: 77995,
    code: 'AGT006',
    tier: 'Gold',
  },
  {
    id: 'AGT007',
    name: 'Naveed Gill',
    city: 'Chiniot',
    leads: 19,
    conversions: 7,
    commission: 35400,
    rating: 4.2,
    phone: '+923001110007',
    joinedAt: '2026-03-05',
    activeClients: 2,
    mrr: 17996,
    code: 'AGT007',
    tier: 'Bronze',
  },
  {
    id: 'AGT008',
    name: 'Zeeshan Butt',
    city: 'Gujranwala',
    leads: 33,
    conversions: 12,
    commission: 65800,
    rating: 4.4,
    phone: '+923001110008',
    joinedAt: '2026-02-01',
    activeClients: 3,
    mrr: 41997,
    code: 'AGT008',
    tier: 'Silver',
  },
  {
    id: 'AGT009',
    name: 'Imtiaz Sethi',
    city: 'Sargodha',
    leads: 16,
    conversions: 5,
    commission: 24200,
    rating: 4.1,
    phone: '+923001110009',
    joinedAt: '2026-04-15',
    activeClients: 2,
    mrr: 17998,
    code: 'AGT009',
    tier: 'Bronze',
  },
  {
    id: 'AGT010',
    name: 'Rizwan Khalid',
    city: 'Bahawalpur',
    leads: 11,
    conversions: 3,
    commission: 14800,
    rating: 4.0,
    phone: '+923001110010',
    joinedAt: '2026-05-20',
    activeClients: 1,
    mrr: 8999,
    code: 'AGT010',
    tier: 'Bronze',
  },
];

// ─────────────────────────────────────────────
// TRANSACTIONS (Payment History)
// ─────────────────────────────────────────────

export const transactions: Transaction[] = [
  { id: 'TXN001', clientId: 'CLT004', clientName: 'Chaudhry Real Estate', amount: 34999, plan: 'Enterprise', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'Bank Transfer' },
  { id: 'TXN002', clientId: 'CLT015', clientName: 'Delta Textiles', amount: 34999, plan: 'Enterprise', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'Bank Transfer' },
  { id: 'TXN003', clientId: 'CLT019', clientName: 'M&K Construction', amount: 34999, plan: 'Enterprise', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'Bank Transfer' },
  { id: 'TXN004', clientId: 'CLT002', clientName: 'Malik Motors', amount: 17999, plan: 'Pro', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'JazzCash' },
  { id: 'TXN005', clientId: 'CLT007', clientName: 'Babar Travel Agency', amount: 17999, plan: 'Pro', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'EasyPaisa' },
  { id: 'TXN006', clientId: 'CLT012', clientName: 'Pak Solar Solutions', amount: 17999, plan: 'Pro', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'Bank Transfer' },
  { id: 'TXN007', clientId: 'CLT016', clientName: 'KFC Franchise Owner', amount: 17999, plan: 'Pro', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'Bank Transfer' },
  { id: 'TXN008', clientId: 'CLT001', clientName: 'Al-Fatah Foods', amount: 8999, plan: 'Growth', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'JazzCash' },
  { id: 'TXN009', clientId: 'CLT005', clientName: 'Zenith Clinic', amount: 8999, plan: 'Growth', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'EasyPaisa' },
  { id: 'TXN010', clientId: 'CLT009', clientName: 'Imran Law Associates', amount: 8999, plan: 'Growth', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'JazzCash' },
  { id: 'TXN011', clientId: 'CLT010', clientName: 'Hafeez Education Hub', amount: 8999, plan: 'Growth', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'EasyPaisa' },
  { id: 'TXN012', clientId: 'CLT013', clientName: 'Tariq Furniture House', amount: 8999, plan: 'Growth', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'JazzCash' },
  { id: 'TXN013', clientId: 'CLT017', clientName: 'Ahmed Steel Works', amount: 8999, plan: 'Growth', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'Bank Transfer' },
  { id: 'TXN014', clientId: 'CLT003', clientName: 'Sara Boutique', amount: 3999, plan: 'Starter', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'EasyPaisa' },
  { id: 'TXN015', clientId: 'CLT008', clientName: 'Green Valley Farm', amount: 3999, plan: 'Starter', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'JazzCash' },
  { id: 'TXN016', clientId: 'CLT018', clientName: 'Super Sweets', amount: 3999, plan: 'Starter', type: 'renewal', status: 'completed', date: '2026-07-01', method: 'JazzCash' },
  { id: 'TXN017', clientId: 'CLT020', clientName: 'Bright Mind Academy', amount: 8999, plan: 'Growth', type: 'subscription', status: 'pending', date: '2026-07-05', method: 'EasyPaisa' },
  { id: 'TXN018', clientId: 'CLT002', clientName: 'Malik Motors', amount: 8999, plan: 'Growth', type: 'upgrade', status: 'completed', date: '2026-06-01', method: 'Bank Transfer' },
  { id: 'TXN019', clientId: 'CLT011', clientName: 'City Gym & Fitness', amount: 3999, plan: 'Starter', type: 'renewal', status: 'failed', date: '2026-07-01', method: 'JazzCash' },
  { id: 'TXN020', clientId: 'CLT006', clientName: 'Riaz Electronics', amount: 8999, plan: 'Growth', type: 'subscription', status: 'completed', date: '2026-07-01', method: 'EasyPaisa' },
];

// ─────────────────────────────────────────────
// REVENUE METRICS
// ─────────────────────────────────────────────

export const revenueMetrics: RevenueMetrics = {
  mrr: 287940,
  arr: 3455280,
  growth: 34.2,
  churn: 2.1,
  activeClients: 16,
  trialClients: 3,
  avgRevenuePerUser: 14397,
  ltv: 823800,
  cac: 12000,
  nrr: 118.5,
  newMrr: 44990,
  expansionMrr: 22998,
  churnedMrr: 7998,
};

// ─────────────────────────────────────────────
// PUNJAB CITIES
// ─────────────────────────────────────────────

export const punjabCities: PunjabCity[] = [
  { name: 'Lahore', population: 14000000, businesses: 320000, tier: 1, region: 'Central Punjab', agentPresent: true },
  { name: 'Faisalabad', population: 4000000, businesses: 180000, tier: 1, region: 'Central Punjab', agentPresent: true },
  { name: 'Rawalpindi', population: 2300000, businesses: 95000, tier: 1, region: 'Northern Punjab', agentPresent: true },
  { name: 'Gujranwala', population: 2200000, businesses: 88000, tier: 1, region: 'Central Punjab', agentPresent: true },
  { name: 'Multan', population: 2000000, businesses: 75000, tier: 1, region: 'Southern Punjab', agentPresent: true },
  { name: 'Sialkot', population: 900000, businesses: 62000, tier: 2, region: 'Central Punjab', agentPresent: true },
  { name: 'Sargodha', population: 700000, businesses: 38000, tier: 2, region: 'Central Punjab', agentPresent: true },
  { name: 'Bahawalpur', population: 800000, businesses: 35000, tier: 2, region: 'Southern Punjab', agentPresent: true },
  { name: 'Sahiwal', population: 550000, businesses: 28000, tier: 2, region: 'Central Punjab', agentPresent: true },
  { name: 'Chiniot', population: 350000, businesses: 22000, tier: 2, region: 'Central Punjab', agentPresent: true },
  { name: 'Sheikhupura', population: 750000, businesses: 32000, tier: 2, region: 'Central Punjab', agentPresent: false },
  { name: 'Rahim Yar Khan', population: 450000, businesses: 19000, tier: 2, region: 'Southern Punjab', agentPresent: false },
  { name: 'Jhang', population: 400000, businesses: 17000, tier: 3, region: 'Central Punjab', agentPresent: false },
  { name: 'Gujrat', population: 500000, businesses: 24000, tier: 2, region: 'Central Punjab', agentPresent: false },
  { name: 'Kasur', population: 380000, businesses: 15000, tier: 3, region: 'Central Punjab', agentPresent: false },
  { name: 'Okara', population: 360000, businesses: 16000, tier: 3, region: 'Central Punjab', agentPresent: false },
  { name: 'Mandi Bahauddin', population: 200000, businesses: 9000, tier: 3, region: 'Central Punjab', agentPresent: false },
  { name: 'Khanewal', population: 280000, businesses: 11000, tier: 3, region: 'Southern Punjab', agentPresent: false },
  { name: 'Pakpattan', population: 220000, businesses: 8000, tier: 3, region: 'Central Punjab', agentPresent: false },
  { name: 'Muzaffargarh', population: 290000, businesses: 10000, tier: 3, region: 'Southern Punjab', agentPresent: false },
  { name: 'Narowal', population: 190000, businesses: 7500, tier: 3, region: 'Central Punjab', agentPresent: false },
  { name: 'Hafizabad', population: 230000, businesses: 9500, tier: 3, region: 'Central Punjab', agentPresent: false },
  { name: 'Attock', population: 200000, businesses: 8500, tier: 3, region: 'Northern Punjab', agentPresent: false },
  { name: 'Chakwal', population: 180000, businesses: 7000, tier: 3, region: 'Northern Punjab', agentPresent: false },
  { name: 'Vehari', population: 240000, businesses: 9200, tier: 3, region: 'Southern Punjab', agentPresent: false },
];

// ─────────────────────────────────────────────
// CHATBOT TEMPLATES
// ─────────────────────────────────────────────

export const chatbotTemplates: ChatbotTemplate[] = [
  {
    id: 'TPL001',
    name: 'Restaurant Order Bot',
    category: 'Food & Restaurant',
    language: 'Roman Urdu',
    description: 'Take food orders, show menu, confirm delivery details via WhatsApp',
    triggers: ['menu', 'order', 'khana', 'food', 'delivery'],
    responses: 24,
    usedBy: 89,
  },
  {
    id: 'TPL002',
    name: 'Real Estate Lead Qualifier',
    category: 'Real Estate',
    language: 'Urdu',
    description: 'Qualify property leads, show listings, schedule site visits automatically',
    triggers: ['plot', 'ghar', 'house', 'property', 'marla', 'kanal'],
    responses: 32,
    usedBy: 67,
  },
  {
    id: 'TPL003',
    name: 'Clinic Appointment Bot',
    category: 'Healthcare',
    language: 'Urdu',
    description: 'Book appointments, send reminders, share doctor availability',
    triggers: ['appointment', 'doctor', 'appoint', 'visit', 'check'],
    responses: 18,
    usedBy: 54,
  },
  {
    id: 'TPL004',
    name: 'Fashion Store Assistant',
    category: 'Fashion & Clothing',
    language: 'Roman Urdu',
    description: 'Show product catalog, sizes, prices and accept orders on WhatsApp',
    triggers: ['price', 'size', 'color', 'dress', 'suit', 'kameez'],
    responses: 28,
    usedBy: 112,
  },
  {
    id: 'TPL005',
    name: 'Solar Sales Bot',
    category: 'Solar Energy',
    language: 'English',
    description: 'Calculate savings, show packages, capture lead info for solar sales',
    triggers: ['solar', 'panel', 'kw', 'watts', 'light', 'bijli'],
    responses: 21,
    usedBy: 43,
  },
  {
    id: 'TPL006',
    name: 'Academy Admission Bot',
    category: 'Education',
    language: 'Roman Urdu',
    description: 'Share fee structure, admission dates, class schedules automatically',
    triggers: ['admission', 'fee', 'class', 'course', 'enroll', 'timing'],
    responses: 19,
    usedBy: 78,
  },
  {
    id: 'TPL007',
    name: 'Travel Package Bot',
    category: 'Travel & Tourism',
    language: 'Urdu',
    description: 'Share Umrah/tour packages, collect bookings, answer FAQs',
    triggers: ['umrah', 'tour', 'package', 'travel', 'ticket', 'booking'],
    responses: 26,
    usedBy: 38,
  },
  {
    id: 'TPL008',
    name: 'Automobile Enquiry Bot',
    category: 'Automobile',
    language: 'Roman Urdu',
    description: 'Handle car enquiries, show inventory, book test drives',
    triggers: ['car', 'gaari', 'price', 'model', 'test drive', 'loan'],
    responses: 22,
    usedBy: 29,
  },
];

// ─────────────────────────────────────────────
// CASE STUDIES
// ─────────────────────────────────────────────

export const caseStudies: CaseStudy[] = [
  {
    id: 'CS001',
    businessName: 'Malik Motors',
    category: 'Automobile',
    city: 'Faisalabad',
    plan: 'Pro',
    challenge: 'Losing leads that came outside business hours. Sales team couldn\'t follow up fast enough.',
    solution: 'Deployed 24/7 WhatsApp chatbot to qualify leads, share car details, and book test drives automatically.',
    results: {
      revenueGrowth: 42,
      leadsGenerated: 1240,
      timeSaved: 120,
      roi: 890,
    },
    quote: 'ViralSpike ne hamare leads ko 3x kar diya aur staff ka time bhi bacha. Shukriya!',
    ownerName: 'Zulfiqar Malik',
    duration: '6 months',
  },
  {
    id: 'CS002',
    businessName: 'Chaudhry Real Estate',
    category: 'Real Estate',
    city: 'Rawalpindi',
    plan: 'Enterprise',
    challenge: 'Managing 500+ daily property inquiries was impossible with just WhatsApp manual replies.',
    solution: 'Automated lead qualification, property showcase via WhatsApp catalog, and site visit scheduling.',
    results: {
      revenueGrowth: 67,
      leadsGenerated: 8900,
      timeSaved: 480,
      roi: 1240,
    },
    quote: 'Our sales team now focuses only on hot leads. ViralSpike handles the rest 24/7.',
    ownerName: 'Arshad Chaudhry',
    duration: '8 months',
  },
  {
    id: 'CS003',
    businessName: 'Al-Fatah Foods',
    category: 'Restaurant & Food',
    city: 'Lahore',
    plan: 'Growth',
    challenge: 'Taking orders on phone was slow and error-prone during peak hours.',
    solution: 'WhatsApp order bot with menu, customization options, and real-time kitchen confirmation.',
    results: {
      revenueGrowth: 38,
      leadsGenerated: 4500,
      timeSaved: 80,
      roi: 620,
    },
    quote: 'Ab customers khud order karte hain aur hamen sirf deliver karna hota hai!',
    ownerName: 'Hassan Fatah',
    duration: '5 months',
  },
  {
    id: 'CS004',
    businessName: 'Pak Solar Solutions',
    category: 'Solar Energy',
    city: 'Sialkot',
    plan: 'Pro',
    challenge: 'High cost of field agents visiting unqualified leads was eating into margins.',
    solution: 'Pre-qualify leads via WhatsApp chatbot, calculate savings estimator, route hot leads to sales team.',
    results: {
      revenueGrowth: 55,
      leadsGenerated: 3200,
      timeSaved: 200,
      roi: 980,
    },
    quote: 'We cut our cost per acquisition by 60% in 4 months with ViralSpike.',
    ownerName: 'Asif Nawaz',
    duration: '7 months',
  },
];

// ─────────────────────────────────────────────
// PLAN PRICING
// ─────────────────────────────────────────────

export const planPricing: Record<Plan, { monthly: number; contacts: number; campaigns: number; agents: number }> = {
  Starter: { monthly: 3999, contacts: 1000, campaigns: 5, agents: 1 },
  Growth: { monthly: 8999, contacts: 5000, campaigns: 20, agents: 3 },
  Pro: { monthly: 17999, contacts: 25000, campaigns: 100, agents: 10 },
  Enterprise: { monthly: 34999, contacts: 999999, campaigns: 999, agents: 999 },
};

// ─────────────────────────────────────────────
// MONTHLY REVENUE HISTORY (last 12 months)
// ─────────────────────────────────────────────

export const monthlyRevenue = [
  { month: 'Aug 25', mrr: 47990, clients: 6, newClients: 6 },
  { month: 'Sep 25', mrr: 76984, clients: 9, newClients: 3 },
  { month: 'Oct 25', mrr: 107973, clients: 12, newClients: 3 },
  { month: 'Nov 25', mrr: 143965, clients: 15, newClients: 3 },
  { month: 'Dec 25', mrr: 179955, clients: 18, newClients: 3 },
  { month: 'Jan 26', mrr: 197950, clients: 19, newClients: 1 },
  { month: 'Feb 26', mrr: 215945, clients: 21, newClients: 2 },
  { month: 'Mar 26', mrr: 233940, clients: 23, newClients: 2 },
  { month: 'Apr 26', mrr: 251935, clients: 25, newClients: 2 },
  { month: 'May 26', mrr: 269930, clients: 27, newClients: 2 },
  { month: 'Jun 26', mrr: 278927, clients: 28, newClients: 1 },
  { month: 'Jul 26', mrr: 287940, clients: 30, newClients: 2 },
];
