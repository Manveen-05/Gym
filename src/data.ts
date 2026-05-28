import { Program, Trainer, StatItem, Membership, Testimonial, GalleryItem } from './types';

export const programs: Program[] = [
  {
    id: 'prog-zumba',
    name: 'Zumba',
    category: 'High-Energy Dance Fitness',
    duration: 'Ongoing / Daily Sessions',
    level: 'All Levels',
    description: 'Supercharge your cardiovascular output, blow off stress, and groove to amazing rhythms with our highly energetic, fun-filled Zumba sessions.',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=600',
    features: ['Burn up to 800 kcal/session', 'High-tempo customized choreography', 'Amazing group vibes', 'Supportive and kind instructors'],
    calories: '600-800 kcal/hr'
  },
  {
    id: 'prog-aerobics',
    name: 'Aerobics & Bhangra',
    category: 'Cardio & Rhythm Conditioning',
    duration: 'Ongoing / Daily Sessions',
    level: 'All Levels',
    description: 'Combine intensive group aerobics with our signature high-intensity Bhangra cardio classes. Perfect for rapid calorie burning, positive vibes, and full-body fun.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=600',
    features: ['Special Ravi Sir Bhangra coaching', 'Rhythmic metabolic fat loss', 'Spotless high-energy activity floors', 'Incredible motivating environment'],
    calories: '700-900 kcal/hr'
  },
  {
    id: 'prog-yoga',
    name: 'Yoga Protocol & Absolute Mobility',
    category: 'Mindfulness & Stability',
    duration: 'Daily Flows',
    level: 'All Levels',
    description: 'Decompress physical stress, restore joint-space freedom, and awaken key helper stabilization networks with deep flow and posture adjustments.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600',
    features: ['Active joint mobility assessment', 'Nervous system de-excitation', 'Myofascial and muscle release', 'Highly qualified and polite guides'],
    calories: '300-450 kcal/hr'
  },
  {
    id: 'prog-strength',
    name: 'Weight Training & Heavy Strength',
    category: 'Hypertrophy & Elite Strength',
    duration: '12 Weeks Protocol',
    level: 'Intermediate',
    description: 'Master compound strength maneuvers (deadlifts, squats, bench-presses, and kettlebells). Fuel muscle density and accelerate your physical limits with expert guidance.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600',
    features: ['Custom strength profiling assessment', 'Elite progressive overload models', 'Safety-first posture alignments', 'High-quality equipment setup'],
    calories: '650-800 kcal/hr'
  }
];

export const trainers: Trainer[] = [
  {
    id: 'trainer-marcus',
    name: "Marcus 'Viper' Vance",
    role: 'Director of Strength & Conditioning',
    specialty: 'Powerlifting, Hypertrophy, & Body Composition',
    experience: '12+ Years Coaching. Competitive Powerlifter',
    bio: "Marcus believes true physical awakening begins with heavy iron. He applies scientific progressive overload models to spark high-density muscle transformations.",
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=500',
    socialLinks: {
      instagram: 'instagram.com/marcus_viper',
      twitter: 'twitter.com/marcus_viper',
      linkedin: 'linkedin.com/in/marcusviper'
    }
  },
  {
    id: 'trainer-aria',
    name: "Aria 'Zen' Sterling",
    role: 'Biomechanical Mobility Specialist',
    specialty: 'Ashtanga Yoga, Mobility Assessment, & Myofascial Release',
    experience: '9+ Years Coaching. CYT-500 Certification',
    bio: "Aria focuses on optimal joint alignment and neural de-excitation. She designs sequences that restore structural length while keeping joints bulletproof under load.",
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=500',
    socialLinks: {
      instagram: 'instagram.com/aria_zen',
      linkedin: 'linkedin.com/in/ariasterling'
    }
  },
  {
    id: 'trainer-kaelen',
    name: "Kaelen 'Titan' Thorne",
    role: 'Head of Functional Performance',
    specialty: 'CrossFit, Olympic Lifting, & High-Lactate Endurance',
    experience: '8+ Years Coaching. Multi-time CrossFit Regional Athlete',
    bio: "Kaelen works at the absolute frontier of speed, power, and metabolic output. He empowers elite trainees to master mental grind and tactical speed pacing.",
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=500',
    socialLinks: {
      instagram: 'instagram.com/kaelen_titan',
      twitter: 'twitter.com/kaelen_titan'
    }
  }
];

export const stats: StatItem[] = [
  {
    id: 'stat-members',
    value: 10000,
    label: 'Active Elite Members',
    suffix: '+',
    description: 'Transforming lives across our state-of-the-art national facilities.'
  },
  {
    id: 'stat-success',
    value: 95,
    label: 'Success Rate',
    suffix: '%',
    description: 'Protested results tracked via our digital metrics & bio feedback.'
  },
  {
    id: 'stat-coaches',
    value: 15,
    label: 'Expert Performance Coaches',
    suffix: '+',
    description: 'Olympians, certified bio-mechanists, and elite coaches.'
  },
  {
    id: 'stat-support',
    value: 24,
    label: 'Human Performance Support',
    suffix: '/7',
    description: 'Seamless digital guidance and facility security systems.'
  }
];

export const memberships: Membership[] = [
  {
    id: 'mem-basic',
    name: 'Woke Basic',
    price: '$129',
    period: 'month',
    description: 'Perfect for the independent athlete needing pristine studio floor and equipment access.',
    features: [
      'Unlimited access to BodyWoke Premium Floor',
      'Matte-black dynamic lockers and luxury showers',
      '2 Initial biomechanical movement screenings',
      'BodyWoke smartphone app with metrics log',
      'InBody digital body scans'
    ],
    highlight: false
  },
  {
    id: 'mem-pro',
    name: 'Woke Pro Elite',
    price: '$249',
    period: 'month',
    description: 'Our most popular tier. Accelerate results with live instructor-led protocols and functional feedback.',
    features: [
      'EVERYTHING inside Woke Basic',
      'Unlimited instructor-led specialized classes',
      '1 Custom monthly program reassessment coaching',
      'Nervous system & lifestyle recovery lounge access',
      'Partner-tier discounts with premium nutritional brands',
      'Complimentary clean towel service and raw shake credits'
    ],
    highlight: true,
    badge: 'ATHLETE’S CHOICE'
  },
  {
    id: 'mem-elite',
    name: 'BodyWoke Visionary',
    price: '$499',
    period: 'month',
    description: 'Uncompromising, full-spectrum transformation coaching designed for high-performing lives.',
    features: [
      'EVERYTHING inside Woke Pro Elite',
      '1-on-1 Dedicated performance strategist (3x / week)',
      'Custom biomarker analysis & recovery protocols',
      'Private studio locker with automated clean-wash service',
      'Full infrared sauna + cold plunge private scheduling suites',
      '24/7 Direct line secure response with our director team'
    ],
    highlight: false
  }
];

export const testimonials: Testimonial[] = [
  // Real Google Reviews
  {
    id: 'google-harsh',
    name: 'Harsh Rustagi',
    role: 'Local Guide',
    content: "Well to be honest a great place with good ambiance and perfect vibe to get your workout done. With separate activity area, cardio area and multiple floors with rooftop crossfit section. Totally loved working out here also the packages are quite reasonable.",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    isGoogleReview: true,
    date: '3 months ago',
    localGuide: true,
    reviewCount: 88,
    photoCount: 288,
    likes: 13
  },
  {
    id: 'google-bhoomi',
    name: 'Bhoomi Gupta',
    role: 'Active Gym Enthusiast',
    content: "I highly recommend this gym. The trainers here are super helpful and give good guidance and the staff is also very kind and polite. The environment here is very positive.",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150',
    isGoogleReview: true,
    date: '6 months ago',
    reviewCount: 4,
    photoCount: 1,
    likes: 1
  },
  {
    id: 'google-aditya',
    name: 'Aditya Jaiswal',
    role: 'Active Lifter',
    content: "Bodywoke Gym offers a supportive and professional environment for fitness enthusiasts. The spacious facility features modern equipment, a dedicated weightlifting area, and is notably clean and well-maintained. Staff members are friendly...",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    isGoogleReview: true,
    date: '8 months ago',
    reviewCount: 3,
    photoCount: 1
  },
  {
    id: 'google-lavish',
    name: 'Lavish Garg',
    role: 'Local Guide',
    content: "Great gym with excellent machines and very professional trainers. Everything is clean, well-organized, and the staff is always helpful. Really happy with the experience!",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    isGoogleReview: true,
    date: '8 months ago',
    localGuide: true,
    reviewCount: 27,
    photoCount: 7
  },
  {
    id: 'google-tanu',
    name: 'Tanu Singhal',
    role: 'Aerobics Fan',
    content: "Best gym in East Delhi… it has very good staff and positive environment… clean space, quality equipment, great vibes and helpful sir specially aerobics sir… overall fantastic gym!",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    isGoogleReview: true,
    date: '6 months ago',
    reviewCount: 2
  },
  {
    id: 'google-manmeet',
    name: 'Manmeet Singh',
    role: 'Bhangra Cardio Enthusiast',
    content: "Gym is really good and well maintained… specially Ravi sir's bhangra coaching is amazing… and if I talk about faculties, they are helpful and friendly… machines are also in great condition and cleaned.",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150',
    isGoogleReview: true,
    date: '6 months ago',
    reviewCount: 3
  },
  {
    id: 'google-prachi',
    name: 'Prachi Tandon',
    role: 'Executive Member',
    content: "It’s a top-notch equipment gym, knowledgeable and friendly trainers… a spotlessly clean facility… The Atmosphere is really Motivating… the staff consistently ensures a clean and welcoming environment for all members.",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    isGoogleReview: true,
    date: '8 months ago',
    reviewCount: 4
  },
  {
    id: 'google-yamini',
    name: 'Yamini Ray',
    role: 'Local Guide',
    content: "I am having a great experience coming here, the trainers are well qualified and well versed. The equipments we use here are of good quality and maintenance of the overall gym is also very good.",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=150',
    isGoogleReview: true,
    date: '1 year ago',
    localGuide: true,
    reviewCount: 32,
    photoCount: 58,
    likes: 1
  },

  // Elite Transformations Spotlights
  {
    id: 'test-1',
    name: 'Sarah Jenkins',
    role: 'Tech Executive / Marathoner',
    content: "BodyWoke is an absolute revolution. The facility feels like a premium sci-fi design and Marcus completely customized my training for biomechanical alignment. I shaved 24 minutes off my marathon while gaining high-density muscle mass.",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=150',
    transformation: {
      before: '22% BF',
      after: '14% BF',
      stat: '8% Body Fat Melted'
    }
  },
  {
    id: 'test-2',
    name: 'Devon Carter',
    role: 'Founder & Venture Capitalist',
    content: "The dynamic environment, clean minimalist lines, and elite coaches at BodyWoke got me hooked. The Visionary membership took my executive focus to an unmeasurable state. The recovery plunge suites alone make it worth every cent.",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    transformation: {
      before: '194 lbs',
      after: '182 lbs (Leaned)',
      stat: '12 lbs Muscle Recomposition'
    }
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'The Obsidian Floor',
    category: 'Elite Equipment',
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800',
    size: 'wide'
  },
  {
    id: 'gal-2',
    title: 'Precision Resistance Lift',
    category: 'Strength Protocol',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    size: 'tall'
  },
  {
    id: 'gal-3',
    title: 'HIIT Zone Conditioning',
    category: 'Cardiovascular Protocol',
    image: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=800',
    size: 'standard'
  },
  {
    id: 'gal-4',
    title: 'Recovery Plunge Suites',
    category: 'Bio-Recovery Lounge',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    size: 'large'
  }
];
