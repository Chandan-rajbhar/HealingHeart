import alikiPhoto from '../assets/aliki.jpg';
import heroTherapy from '../assets/hero-therapy.jpg';

export const heroData = {
  greeting: 'Good Morning,',
  name: 'Sarah',
  tagline: 'Safe space. Real healing.',
  sessionText: 'Your session: Today, 2:00 PM',
  image: heroTherapy,
};

export const moodOptions = [
  {
    id: 'low',
    label: 'Low',
    iconName: 'CloudRain',
    bgColor: '#FFE4E6',
    accentColor: '#E11D48',
  },
  {
    id: 'sad',
    label: 'Sad',
    iconName: 'Frown',
    bgColor: '#FEF3C7',
    accentColor: '#D97706',
  },
  {
    id: 'okay',
    label: 'Okay',
    iconName: 'Meh',
    bgColor: '#E0F2FE',
    accentColor: '#0284C7',
  },
  {
    id: 'good',
    label: 'Good',
    iconName: 'Smile',
    bgColor: '#DCFCE7',
    accentColor: '#16A34A',
  },
  {
    id: 'great',
    label: 'Great',
    iconName: 'Sparkles',
    bgColor: '#EDE9FE',
    accentColor: '#6D5BFF',
  },
];

export const roadmapData = {
  currentStepIndex: 1, // 0-based: 1 = Truth (Step 2 of 4)
  totalSteps: 4,
  currentStatusNote: 'Currently: Building Truth through honest conversations.',
  steps: [
    { id: 1, title: 'Safety', status: 'completed' },
    { id: 2, title: 'Truth', status: 'current' },
    { id: 3, title: 'Trust', status: 'upcoming' },
    { id: 4, title: 'Connection', status: 'upcoming' },
  ],
};

export const affirmationsList = [
  'You are safe. You are healing. One step at a time.',
  'Your feelings are valid, and you have the strength to heal.',
  'Healing isn’t linear, but every small breath moves you forward.',
  'You deserve gentle patience with yourself today.',
  'Peace begins with the courage to honour your boundaries.',
];

export const toolkitItems = [
  {
    id: 'breathing',
    title: 'Breathing',
    duration: '2 min',
    iconName: 'Wind',
    bgColor: '#EBF4FF',
    iconColor: '#3B82F6',
    description: 'Box breathing for instant nervous system calm.',
  },
  {
    id: 'grounding',
    title: 'Grounding',
    duration: '5 min',
    iconName: 'ShieldCheck',
    bgColor: '#F0FDF4',
    iconColor: '#16A34A',
    description: '5–4–3–2–1 sensory anchoring exercise.',
  },
  {
    id: 'journaling',
    title: 'Journaling',
    duration: '10 min',
    iconName: 'BookOpen',
    bgColor: '#FEF3C7',
    iconColor: '#D97706',
    description: 'Emotional processing and reflection prompts.',
  },
  {
    id: 'trigger-plan',
    title: 'Trigger Plan',
    duration: 'Personal',
    iconName: 'Sparkles',
    bgColor: '#F5ECFF',
    iconColor: '#8B5CF6',
    description: 'Personalized somatic coping steps.',
  },
];

export const therapistInfo = {
  name: 'Aliki Pishev',
  role: 'Relationship & Trauma Therapist',
  credentials: ['LICSW', 'CSAT', 'CCPS'],
  experienceNote: '37+ years of experience in trauma & relationship therapy.',
  photoPath: alikiPhoto,
  fallbackInitials: 'AP',
};
