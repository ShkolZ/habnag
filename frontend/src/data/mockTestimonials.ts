import type { Testimonial } from '../types';

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Marcus Chen',
    handle: '@mchen_lifts',
    avatar: '🧔',
    text: "HabNag called me a disappointment on day 2. I've been perfect for 47 days since. The shame works.",
    streak: 47,
  },
  {
    id: 't2',
    name: 'Priya K.',
    handle: '@priya_reads',
    avatar: '👩',
    text: '"Your consistency is fighting for its life" hit different at 11pm when I almost skipped reading. I read.',
    streak: 31,
  },
  {
    id: 't3',
    name: 'Jordan Lee',
    handle: '@jordanbuilds',
    avatar: '🧑',
    text: "I hate this app. I have a 60-day coding streak. I hate this app so much.",
    streak: 60,
  },
  {
    id: 't4',
    name: 'Sofia M.',
    handle: '@sofia_morning',
    avatar: '👱‍♀️',
    text: 'The roast messages are genuinely funnier than my therapist. 5/5 would be mocked again.',
    streak: 22,
  },
  {
    id: 't5',
    name: 'Dev R.',
    handle: '@devr_grind',
    avatar: '🧑‍💻',
    text: '"404: Effort Not Found" on day 1 and I have not missed since. Thanks for the trauma.',
    streak: 89,
  },
  {
    id: 't6',
    name: 'Amara N.',
    handle: '@amara_zen',
    avatar: '👩🏾',
    text: 'Started as a joke, accidentally developed 4 life-changing habits. 10/10 recommend.',
    streak: 14,
  },
];

export const MOCK_STATS = {
  totalUsers: 18_429,
  habitsTracked: 142_000,
  avgStreak: 23,
  topStreak: 365,
};
