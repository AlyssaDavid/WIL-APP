// screens/data/courses.ts

export type Course = {
  title: string;
  fee: number;
  purpose: string;
  content: string[];
  duration: 'six-month' | 'six-week';
};

// --- Six-month courses ---
export const sixMonthCourses: Course[] = [
  {
    title: 'First Aid',
    fee: 1500,
    purpose: 'To provide first aid awareness and basic life support',
    content: [
      'Wounds and bleeding',
      'Burns and fractures',
      'Emergency scene management',
      'Cardio-Pulmonary Resuscitation (CPR)',
      'Respiratory distress (choking, blocked airway)'
    ],
    duration: 'six-month'
  },
  {
    title: 'Sewing',
    fee: 1500,
    purpose: 'To provide alterations and new garment tailoring services',
    content: [
      'Types of stitches',
      'Threading a sewing machine',
      'Sewing buttons, zips, hems and seams',
      'Alterations',
      'Designing and sewing new garments'
    ],
    duration: 'six-month'
  },
  {
    title: 'Landscaping',
    fee: 1500,
    purpose: 'To provide landscaping services for new and established gardens',
    content: [
      'Indigenous and exotic plants and trees',
      'Fixed structures (fountains, benches, braai)',
      'Balancing of plants and trees',
      'Aesthetics of plant shapes and colours',
      'Garden layout'
    ],
    duration: 'six-month'
  },
  {
    title: 'Life Skills',
    fee: 1500,
    purpose: 'To provide skills to navigate basic life necessities',
    content: [
      'Opening a bank account',
      'Basic labour law (know your rights)',
      'Basic reading and writing literacy',
      'Basic numeric literacy'
    ],
    duration: 'six-month'
  }
];

// --- Six-week courses ---
export const sixWeekCourses: Course[] = [
  {
    title: 'Child Minding',
    fee: 750,
    purpose: 'To provide basic child and baby care',
    content: [
      'Birth to six-month old baby needs',
      'Seven-month to one year old needs',
      'Toddler needs',
      'Educational toys'
    ],
    duration: 'six-week'
  },
  {
    title: 'Cooking',
    fee: 750,
    purpose: 'To prepare and cook nutritious family meals',
    content: [
      'Nutritional requirements for a healthy body',
      'Types of protein, carbohydrates and vegetables',
      'Planning meals',
      'Tasty and nutritious recipes',
      'Preparation and cooking of meals'
    ],
    duration: 'six-week'
  },
  {
    title: 'Garden Maintenance',
    fee: 750,
    purpose: 'To provide basic knowledge of watering, pruning and planting in a domestic garden',
    content: [
      'Water restrictions and watering requirements',
      'Pruning and propagation of plants',
      'Planting techniques for different plant types'
    ],
    duration: 'six-week'
  }
];

// --- Combined export for convenience ---
export const allCourses: Course[] = [...sixMonthCourses, ...sixWeekCourses];
