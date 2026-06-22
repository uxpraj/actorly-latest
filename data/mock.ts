// ─── Skin Tone ────────────────────────────────────────────────────────────────

export const SKIN_TONE_OPTIONS = [
  { label: 'Fair',     color: '#FDDBB6', value: 'Fair'     },
  { label: 'Wheatish', color: '#D4956A', value: 'Wheatish' },
  { label: 'Dusky',    color: '#A0694A', value: 'Dusky'    },
  { label: 'Dark',     color: '#6B3F28', value: 'Dark'     },
];

export const SKIN_TONE_COLORS: Record<string, string> = Object.fromEntries(
  SKIN_TONE_OPTIONS.map((o) => [o.value, o.color])
);

// ─── Actor Profile ────────────────────────────────────────────────────────────

export const mockActor = {
  id:              'actor_1',
  fullName:        'Rahul Mehta',
  stageName:       'RJ Mehta',
  location:        'Mumbai, Maharashtra',
  screenAge:       25,
  gender:          'Male',
  languages:       ['Hindi', 'English', 'Marathi'],
  height:          '5ft 10in',
  skinTone:        'Wheatish',
  bodyType:        'Athletic',
  experience:      'Some Experience',
  workTypes:       ['Films', 'Web Series', 'Ad Films'],
  aboutMe:         'Passionate actor with 3 years of experience in independent films and web series. Trained at Barry John Acting Studio, Mumbai. Fluent in Hindi, English and Marathi.',
  photos:          [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600',
  ] as (string | null)[],
  reelUrl:         'https://youtube.com/watch?v=dQw4w9WgXcQ',
  profileCompletion: 75,
  isPremium:       false,
  profileViews:    234,
  searchAppearances: 89,
  applicationsCount: 12,
  shortlistedCount:  3,
};

// ─── Casting Calls ────────────────────────────────────────────────────────────

export interface CastingCall {
  id:             string;
  title:          string;
  roleType:       string;
  productionType: string;
  productionName: string;
  language:       string;
  location:       string;
  ageRange:       string;
  ageMin:         number;
  ageMax:         number;
  gender:         string;
  payRange:       string;
  postedDate:     string;
  deadline:       string;
  isNew:          boolean;
  description:    string;
  requirements:   string;
}

export const mockCastings: CastingCall[] = [
  {
    id:             'cast_1',
    title:          'Lead Male Actor – Romantic Drama',
    roleType:       'Lead',
    productionType: 'Web Series',
    productionName: 'Starlight Productions',
    language:       'Hindi',
    location:       'Mumbai, Maharashtra',
    ageRange:       '22–30 yrs',
    ageMin:         22,
    ageMax:         30,
    gender:         'Male',
    payRange:       '₹15,000–₹25,000/day',
    postedDate:     '2 days ago',
    deadline:       'Jun 15, 2026',
    isNew:          true,
    description:    'Looking for a charming, expressive lead actor for a 10-episode romantic drama set in contemporary Mumbai. The character is a young architect who falls in love with a musician. Strong screen presence and chemistry is a must.',
    requirements:   'Experience in web series or films preferred. Must be comfortable with Hindi dialogue delivery. Dance skills are a plus.',
  },
  {
    id:             'cast_2',
    title:          'Supporting Role – Action Thriller',
    roleType:       'Villain',
    productionType: 'Film',
    productionName: 'Horizon Films',
    language:       'Hindi, Tamil',
    location:       'Chennai, Tamil Nadu',
    ageRange:       '25–35 yrs',
    ageMin:         25,
    ageMax:         35,
    gender:         'Any',
    payRange:       '₹8,000–₹12,000/day',
    postedDate:     '4 days ago',
    deadline:       'Jun 20, 2026',
    isNew:          false,
    description:    'Seeking a physically fit actor for a supporting antagonist role in a big-budget action thriller. The character is a skilled mercenary. Combat training or action background is strongly preferred.',
    requirements:   'Physical fitness mandatory. Action/stunt experience preferred. Bilingual (Hindi + Tamil) preferred.',
  },
  {
    id:             'cast_3',
    title:          'Ad Film – Youth Brand Campaign',
    roleType:       'Lead',
    productionType: 'Ad Film',
    productionName: 'Pixel Creative',
    language:       'Hindi, English',
    location:       'Bengaluru, Karnataka',
    ageRange:       '18–26 yrs',
    ageMin:         18,
    ageMax:         26,
    gender:         'Any',
    payRange:       '₹20,000–₹40,000 (flat)',
    postedDate:     '1 day ago',
    deadline:       'Jun 12, 2026',
    isNew:          true,
    description:    'Youth brand campaign for a leading lifestyle startup. Looking for fresh, energetic faces for a 2-day shoot in Bengaluru. Should have a relatable, contemporary look.',
    requirements:   'Fresher or experienced both welcome. Must be comfortable on camera. Confident English/Hindi speaker.',
  },
  {
    id:             'cast_4',
    title:          'OTT Series – Slice of Life Drama',
    roleType:       'Teacher',
    productionType: 'OTT',
    productionName: 'Canvas Stories',
    language:       'Hindi',
    location:       'Delhi, NCR',
    ageRange:       '28–40 yrs',
    ageMin:         28,
    ageMax:         40,
    gender:         'Male',
    payRange:       '₹10,000–₹18,000/day',
    postedDate:     '1 week ago',
    deadline:       'Jun 25, 2026',
    isNew:          false,
    description:    'Relatable middle-class character for a slice-of-life OTT drama. The character is a government schoolteacher navigating modern India. Natural, understated acting style preferred.',
    requirements:   'Experienced actors preferred. Strong Hindi dialogue delivery. Delhi background or accent a plus.',
  },
  {
    id:             'cast_5',
    title:          'Short Film – Experimental',
    roleType:       'Lead',
    productionType: 'Short Film',
    productionName: 'Indie Lens Collective',
    language:       'Tamil',
    location:       'Chennai, Tamil Nadu',
    ageRange:       '20–35 yrs',
    ageMin:         20,
    ageMax:         35,
    gender:         'Any',
    payRange:       'Profit Share',
    postedDate:     '3 days ago',
    deadline:       'Jun 18, 2026',
    isNew:          false,
    description:    'Experimental short film exploring identity and memory. Non-linear narrative structure. Looking for actors who can convey complex emotions with minimal dialogue.',
    requirements:   'Tamil fluency required. Experience with non-commercial/art-house content preferred.',
  },
];

// Applied castings with status
export const mockApplied = [
  { ...mockCastings[1], applicationStatus: 'Viewed'       as const },
  { ...mockCastings[3], applicationStatus: 'Shortlisted'  as const },
  { ...mockCastings[4], applicationStatus: 'Applied'      as const },
];

// ─── Filmmaker Profile ────────────────────────────────────────────────────────

export const mockFilmmaker = {
  id:              'filmmaker_1',
  fullName:        'Sun Productions',
  productionHouse: 'Sun Productions',
  email:           'contact@sunproductions.in',
  productionTypes: ['Films', 'Web Series'],
  languages:       ['Hindi', 'Tamil'],
  location:        'Mumbai, Maharashtra',
  about:           'Award-winning director and producer with 8 years of experience in Hindi cinema and OTT productions.',
  isPremium:       true,
  activecastings:  3,
  totalHires:      12,
};

// ─── Actor Profiles (for filmmaker search) ────────────────────────────────────

export interface ActorProfile {
  id:           string;
  name:         string;
  screenAge:    number;
  location:     string;
  languages:    string[];
  gender:       string;
  bodyType:     string;
  skinTone?:    string;
  height?:      string;
  experience:   string;
  imageUri:     string;
  isShortlisted: boolean;
  aboutMe:      string;
  workTypes:    string[];
  roleTypes:    string[];
  stageName?:   string;
  reelUrl?:     string;
  photos:       string[];
  isPremium?:   boolean;
}

export const mockActorProfiles: ActorProfile[] = [
  {
    id:           'ap_3',
    name: 'Meera Iyer',
    screenAge:    22,
    location:     'Bengaluru',
    languages:    ['Kannada', 'Hindi', 'English'],
    gender:       'Female',
    bodyType:     'Average',
    skinTone:     'Dusky',
    height:       '5ft 4in',
    experience:   'Fresher',
    imageUri:     'https://images.unsplash.com/photo-1757351122515-21a7b61d682e?w=400',
    isShortlisted: false,
    aboutMe:      'Fresh graduate from film school. Strong understanding of the craft with a natural screen presence.',
    workTypes:    ['Short Films', 'Ad Films'],
    roleTypes:    ['Lead'],
    photos:       ['https://images.unsplash.com/photo-1757351122515-21a7b61d682e?w=600', 'https://images.unsplash.com/photo-1757351122515-21a7b61d682e?w=600', 'https://images.unsplash.com/photo-1757351122515-21a7b61d682e?w=600', 'https://images.unsplash.com/photo-1757351122515-21a7b61d682e?w=600'],
  },
  {
    id:           'ap_1',
    name: 'Priya Sharma',
    screenAge:    24,
    location:     'Mumbai',
    languages:    ['Hindi', 'English'],
    gender:       'Female',
    bodyType:     'Slim',
    skinTone:     'Fair',
    height:       '5ft 5in',
    experience:   'Some Experience',
    imageUri:     'https://images.unsplash.com/photo-1624610806209-82a4cbb4339a?w=400',
    isShortlisted: false,
    aboutMe:      'Theatre-trained actress with strong screen presence. Worked in 3 short films and 2 web series.',
    workTypes:    ['Films', 'Web Series', 'Ad Films'],
    roleTypes:    ['Lead'],
    photos:       ['https://images.unsplash.com/photo-1624610806209-82a4cbb4339a?w=600', 'https://images.unsplash.com/photo-1624610806209-82a4cbb4339a?w=600', 'https://images.unsplash.com/photo-1624610806209-82a4cbb4339a?w=600', 'https://images.unsplash.com/photo-1624610806209-82a4cbb4339a?w=600'],
  },
  {
    id:           'ap_6',
    name: 'Vikram Singh',
    screenAge:    33,
    location:     'Delhi',
    languages:    ['Hindi', 'Punjabi', 'English'],
    gender:       'Male',
    bodyType:     'Heavy',
    skinTone:     'Wheatish',
    height:       '5ft 11in',
    experience:   'Experienced',
    imageUri:     'https://images.unsplash.com/photo-1628852397853-b258f15d7bbb?w=400',
    isShortlisted: false,
    aboutMe:      'Character actor specialising in antagonist and authority roles. Delhi theatre circuit veteran.',
    workTypes:    ['Films', 'Web Series', 'TV'],
    roleTypes:    ['Villain', 'Police Officer', 'Businessman'],
    photos:       ['https://images.unsplash.com/photo-1628852397853-b258f15d7bbb?w=600', 'https://images.unsplash.com/photo-1628852397853-b258f15d7bbb?w=600', 'https://images.unsplash.com/photo-1628852397853-b258f15d7bbb?w=600', 'https://images.unsplash.com/photo-1628852397853-b258f15d7bbb?w=600'],
  },
  {
    id:           'ap_2',
    name: 'Karan Nair',
    screenAge:    28,
    location:     'Chennai',
    languages:    ['Tamil', 'Hindi'],
    gender:       'Male',
    bodyType:     'Athletic',
    skinTone:     'Dusky',
    height:       '5ft 10in',
    experience:   'Experienced',
    imageUri:     'https://images.unsplash.com/photo-1649433658557-54cf58577c68?w=400',
    isShortlisted: true,
    aboutMe:      'Bilingual actor with 6 years of stage and screen experience across Tamil and Hindi productions.',
    workTypes:    ['Films', 'OTT', 'Theatre'],
    roleTypes:    ['Lead', 'Police Officer'],
    reelUrl:      'https://youtube.com/watch?v=dQw4w9WgXcQ',
    photos:       ['https://images.unsplash.com/photo-1649433658557-54cf58577c68?w=600', 'https://images.unsplash.com/photo-1649433658557-54cf58577c68?w=600', 'https://images.unsplash.com/photo-1649433658557-54cf58577c68?w=600', 'https://images.unsplash.com/photo-1649433658557-54cf58577c68?w=600'],
    isPremium:    true,
  },
  {
    id:           'ap_5',
    name: 'Anjali Rao',
    screenAge:    26,
    location:     'Hyderabad',
    languages:    ['Telugu', 'Hindi'],
    gender:       'Female',
    bodyType:     'Slim',
    skinTone:     'Wheatish',
    height:       '5ft 5in',
    experience:   'Some Experience',
    imageUri:     'https://images.pexels.com/photos/17611594/pexels-photo-17611594.jpeg?w=400',
    isShortlisted: true,
    aboutMe:      'Telugu film actress transitioning to Hindi OTT. Known for nuanced emotional performances.',
    workTypes:    ['Films', 'OTT', 'Web Series'],
    roleTypes:    ['Lead', 'Doctor'],
    reelUrl:      'https://youtube.com/watch?v=dQw4w9WgXcQ',
    photos:       ['https://images.pexels.com/photos/17611594/pexels-photo-17611594.jpeg?w=600', 'https://images.pexels.com/photos/17611594/pexels-photo-17611594.jpeg?w=600', 'https://images.pexels.com/photos/17611594/pexels-photo-17611594.jpeg?w=600', 'https://images.pexels.com/photos/17611594/pexels-photo-17611594.jpeg?w=600'],
  },
  {
    id:           'ap_4',
    name: 'Rohan Das',
    screenAge:    31,
    location:     'Kolkata',
    languages:    ['Bengali', 'Hindi'],
    gender:       'Male',
    bodyType:     'Average',
    skinTone:     'Fair',
    height:       '5ft 9in',
    experience:   'Experienced',
    imageUri:     'https://images.unsplash.com/photo-1601972678306-c2bc15613615?w=400',
    isShortlisted: false,
    aboutMe:      'Versatile character actor with a background in theatre and Bengali parallel cinema.',
    workTypes:    ['Films', 'Theatre', 'OTT'],
    roleTypes:    ['Villain', 'Lawyer', 'Parent'],
    reelUrl:      'https://youtube.com/watch?v=dQw4w9WgXcQ',
    photos:       ['https://images.unsplash.com/photo-1601972678306-c2bc15613615?w=600', 'https://images.unsplash.com/photo-1601972678306-c2bc15613615?w=600', 'https://images.unsplash.com/photo-1601972678306-c2bc15613615?w=600', 'https://images.unsplash.com/photo-1601972678306-c2bc15613615?w=600'],
    isPremium:    true,
  },
  {
    id:           'ap_7',
    name: 'Nisha Pillai',
    screenAge:    29,
    location:     'Kochi',
    languages:    ['Malayalam', 'Tamil', 'Hindi'],
    gender:       'Female',
    bodyType:     'Slim',
    skinTone:     'Dusky',
    height:       '5ft 3in',
    experience:   'Some Experience',
    imageUri:     'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
    isShortlisted: false,
    aboutMe:      'Malayalam actress with a background in classical dance and strong expressive range.',
    workTypes:    ['Films', 'OTT', 'Ad Films'],
    roleTypes:    ['Lead', 'Doctor'],
    photos:       ['https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600'],
  },
  {
    id:           'ap_8',
    name: 'Arjun Mehta',
    screenAge:    27,
    location:     'Pune',
    languages:    ['Marathi', 'Hindi', 'English'],
    gender:       'Male',
    bodyType:     'Athletic',
    skinTone:     'Wheatish',
    height:       '6ft 0in',
    experience:   'Fresher',
    imageUri:     'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    isShortlisted: false,
    aboutMe:      'Fresh face from Pune with strong theatre training. Excellent at intense dramatic scenes.',
    workTypes:    ['Short Films', 'Web Series'],
    roleTypes:    ['Lead', 'Student'],
    photos:       ['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600'],
  },
  {
    id:           'ap_9',
    name: 'Divya Menon',
    screenAge:    25,
    location:     'Bengaluru',
    languages:    ['Kannada', 'English', 'Hindi'],
    gender:       'Female',
    bodyType:     'Average',
    skinTone:     'Dusky',
    height:       '5ft 4in',
    experience:   'Some Experience',
    imageUri:     'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400',
    isShortlisted: false,
    aboutMe:      'Digital-native actress with a large social following. Specialises in youth-oriented content.',
    workTypes:    ['Ad Films', 'Web Series', 'OTT'],
    roleTypes:    ['Lead', 'Journalist'],
    photos:       ['https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600'],
    isPremium:    true,
  },
  {
    id:           'ap_10',
    name: 'Sameer Khan',
    screenAge:    35,
    location:     'Mumbai',
    languages:    ['Hindi', 'Urdu', 'English'],
    gender:       'Male',
    bodyType:     'Heavy',
    skinTone:     'Wheatish',
    height:       '5ft 10in',
    experience:   'Experienced',
    imageUri:     'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    isShortlisted: false,
    aboutMe:      'Seasoned actor with over 12 years across Bollywood and OTT. Specialises in complex antagonist roles.',
    workTypes:    ['Films', 'OTT', 'TV'],
    roleTypes:    ['Villain', 'Businessman', 'Police Officer'],
    reelUrl:      'https://youtube.com/watch?v=dQw4w9WgXcQ',
    photos:       ['https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600'],
    isPremium:    true,
  },
  {
    id:           'ap_11',
    name: 'Kavya Reddy',
    screenAge:    23,
    location:     'Hyderabad',
    languages:    ['Telugu', 'Hindi'],
    gender:       'Female',
    bodyType:     'Slim',
    skinTone:     'Wheatish',
    height:       '5ft 5in',
    experience:   'Fresher',
    imageUri:     'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
    isShortlisted: false,
    aboutMe:      'Film school graduate with strong comedic timing and natural on-screen energy.',
    workTypes:    ['Ad Films', 'Short Films', 'Web Series'],
    roleTypes:    ['Lead', 'Student'],
    photos:       ['https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600', 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600', 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600', 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600'],
  },
  {
    id:           'ap_12',
    name: 'Dev Bose',
    screenAge:    30,
    location:     'Kolkata',
    languages:    ['Bengali', 'Hindi', 'English'],
    gender:       'Male',
    bodyType:     'Average',
    skinTone:     'Fair',
    height:       '5ft 9in',
    experience:   'Experienced',
    imageUri:     'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400',
    isShortlisted: false,
    aboutMe:      'Critically acclaimed parallel cinema actor. Adept at realist and method acting styles.',
    workTypes:    ['Films', 'Theatre', 'OTT'],
    roleTypes:    ['Lead', 'Journalist', 'Lawyer'],
    reelUrl:      'https://youtube.com/watch?v=dQw4w9WgXcQ',
    photos:       ['https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600', 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600', 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600', 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600'],
  },
  {
    id:           'ap_13',
    name: 'Ritu Sharma',
    screenAge:    32,
    location:     'Delhi',
    languages:    ['Hindi', 'Punjabi', 'English'],
    gender:       'Female',
    bodyType:     'Average',
    skinTone:     'Fair',
    height:       '5ft 4in',
    experience:   'Experienced',
    imageUri:     'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    isShortlisted: false,
    aboutMe:      'Versatile actress with extensive TV and OTT experience. Strong in family drama and thriller genres.',
    workTypes:    ['TV', 'OTT', 'Films'],
    roleTypes:    ['Lead', 'Parent', 'Doctor'],
    photos:       ['https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600'],
    isPremium:    true,
  },
  {
    id:           'ap_14',
    name: 'Aakash Patel',
    screenAge:    26,
    location:     'Ahmedabad',
    languages:    ['Gujarati', 'Hindi', 'English'],
    gender:       'Male',
    bodyType:     'Slim',
    skinTone:     'Wheatish',
    height:       '5ft 10in',
    experience:   'Some Experience',
    imageUri:     'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    isShortlisted: false,
    aboutMe:      'Young actor from Gujarat with a flair for romantic and slice-of-life roles.',
    workTypes:    ['Web Series', 'Ad Films', 'Short Films'],
    roleTypes:    ['Lead', 'Student'],
    photos:       ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600'],
  },
];

// ─── Filmmaker's Castings ─────────────────────────────────────────────────────

export interface MyCasting {
  id:                string;
  title:             string;
  productionType:    string;
  postedDate:        string;
  deadline:          string;
  applicationsCount: number;
  status:            'active' | 'closed';
}

export const mockMycastings: MyCasting[] = [
  {
    id:                'mc_1',
    title:             'Lead Male Actor – Romantic Drama',
    productionType:    'Web Series',
    postedDate:        '2 days ago',
    deadline:          'Jun 15, 2026',
    applicationsCount: 47,
    status:            'active',
  },
  {
    id:                'mc_2',
    title:             'Supporting Role – Action Thriller',
    productionType:    'Film',
    postedDate:        '4 days ago',
    deadline:          'Jun 20, 2026',
    applicationsCount: 23,
    status:            'active',
  },
  {
    id:                'mc_3',
    title:             'Female Lead – Social Drama',
    productionType:    'OTT',
    postedDate:        '3 weeks ago',
    deadline:          'May 30, 2026',
    applicationsCount: 61,
    status:            'closed',
  },
];

// ─── Applicants ───────────────────────────────────────────────────────────────

export interface Applicant {
  id:          string;
  name:        string;
  imageUri:    string;
  screenAge:   number;
  location:    string;
  languages:   string[];
  appliedDate: string;
  status:      'Applied' | 'Viewed' | 'Shortlisted' | 'Rejected';
}

export const mockApplicants: Applicant[] = [
  {
    id:          'appl_1',
    name:        'Rahul Mehta',
    imageUri:    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    screenAge:   25,
    location:    'Mumbai',
    languages:   ['Hindi', 'English'],
    appliedDate: '1 day ago',
    status:      'Viewed',
  },
  {
    id:          'appl_2',
    name:        'Karan Nair',
    imageUri:    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    screenAge:   28,
    location:    'Chennai',
    languages:   ['Tamil', 'Hindi'],
    appliedDate: '2 days ago',
    status:      'Shortlisted',
  },
  {
    id:          'appl_3',
    name:        'Vikram Singh',
    imageUri:    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    screenAge:   33,
    location:    'Delhi',
    languages:   ['Hindi', 'Punjabi'],
    appliedDate: '3 days ago',
    status:      'Applied',
  },
  {
    id:          'appl_4',
    name:        'Rohan Das',
    imageUri:    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    screenAge:   31,
    location:    'Kolkata',
    languages:   ['Bengali', 'Hindi'],
    appliedDate: '4 days ago',
    status:      'Rejected',
  },
];

// ─── Filmmaker Notifications ──────────────────────────────────────────────────

export const mockFilmmakerNotifications = [
  {
    id:    'fn_1',
    title: 'New application received',
    body:  'Rahul Mehta applied for "Lead Male Actor – Romantic Drama".',
    time:  '10 min ago',
    read:  false,
    type:  'application',
  },
  {
    id:    'fn_2',
    title: '47 applications so far',
    body:  'Your casting "Lead Male Actor" has received 47 applications.',
    time:  '2 hrs ago',
    read:  false,
    type:  'milestone',
  },
  {
    id:    'fn_3',
    title: 'Casting deadline approaching',
    body:  '"Supporting Role – Action Thriller" closes in 3 days.',
    time:  'Yesterday',
    read:  true,
    type:  'expiry',
  },
  {
    id:    'fn_4',
    title: 'New application received',
    body:  'Karan Nair applied for "Supporting Role – Action Thriller".',
    time:  '2 days ago',
    read:  true,
    type:  'application',
  },
];

// ─── Notifications ────────────────────────────────────────────────────────────

export const mockNotifications = [
  {
    id:    'notif_1',
    title: 'Your profile was viewed',
    body:  'A production house from Mumbai viewed your profile.',
    time:  '2 min ago',
    read:  false,
    type:  'view',
  },
  {
    id:    'notif_2',
    title: 'Application Shortlisted 🎉',
    body:  'Horizon Films shortlisted you for "Supporting Role – Action Thriller".',
    time:  '1 hr ago',
    read:  false,
    type:  'shortlist',
  },
  {
    id:    'notif_3',
    title: 'New casting match',
    body:  'A new casting call matches your profile. Check Opportunities.',
    time:  '3 hrs ago',
    read:  true,
    type:  'match',
  },
  {
    id:    'notif_4',
    title: 'Application viewed',
    body:  'Canvas Stories opened your application for the OTT Drama role.',
    time:  'Yesterday',
    read:  true,
    type:  'view',
  },
  {
    id:    'notif_5',
    title: 'Profile tip',
    body:  'Actors with a reel get 3× more responses. Add your YouTube reel now.',
    time:  '2 days ago',
    read:  true,
    type:  'tip',
  },
];
