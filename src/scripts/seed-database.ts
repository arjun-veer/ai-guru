import { getDatabase, Collections } from '../lib/db/mongodb';
import { Subject } from '../types';

const sampleSubjects: Partial<Subject>[] = [
  {
    name: 'Mathematics',
    grade: 10,
    board: 'NCERT',
    icon: '🔢',
    color: '#3B82F6',
    chapters: [
      {
        chapterId: 'math-10-ch1',
        title: 'Real Numbers',
        sequence: 1,
        dependencies: [],
        pdfUrl: '/pdfs/math-10-ch1.pdf',
        duration: 8,
        concepts: ['Euclid\'s Division Lemma', 'HCF', 'LCM', 'Irrational Numbers'],
        difficulty: 'medium',
      },
      {
        chapterId: 'math-10-ch2',
        title: 'Polynomials',
        sequence: 2,
        dependencies: ['math-10-ch1'],
        pdfUrl: '/pdfs/math-10-ch2.pdf',
        duration: 10,
        concepts: ['Polynomial Definition', 'Degree', 'Zeros', 'Factorization'],
        difficulty: 'medium',
      },
      {
        chapterId: 'math-10-ch3',
        title: 'Pair of Linear Equations in Two Variables',
        sequence: 3,
        dependencies: ['math-10-ch2'],
        pdfUrl: '/pdfs/math-10-ch3.pdf',
        duration: 12,
        concepts: ['Linear Equations', 'Graphical Method', 'Algebraic Methods', 'Substitution'],
        difficulty: 'hard',
      },
      {
        chapterId: 'math-10-ch4',
        title: 'Quadratic Equations',
        sequence: 4,
        dependencies: ['math-10-ch2'],
        pdfUrl: '/pdfs/math-10-ch4.pdf',
        duration: 10,
        concepts: ['Standard Form', 'Factorization', 'Quadratic Formula', 'Nature of Roots'],
        difficulty: 'hard',
      },
      {
        chapterId: 'math-10-ch5',
        title: 'Arithmetic Progressions',
        sequence: 5,
        dependencies: ['math-10-ch1'],
        pdfUrl: '/pdfs/math-10-ch5.pdf',
        duration: 8,
        concepts: ['AP Definition', 'nth Term', 'Sum of n Terms', 'Common Difference'],
        difficulty: 'medium',
      },
    ],
  },
  {
    name: 'Science',
    grade: 10,
    board: 'NCERT',
    icon: '🔬',
    color: '#10B981',
    chapters: [
      {
        chapterId: 'sci-10-ch1',
        title: 'Chemical Reactions and Equations',
        sequence: 1,
        dependencies: [],
        pdfUrl: '/pdfs/science-10-ch1.pdf',
        duration: 10,
        concepts: ['Chemical Equation', 'Balancing', 'Types of Reactions', 'Oxidation-Reduction'],
        difficulty: 'medium',
      },
      {
        chapterId: 'sci-10-ch2',
        title: 'Acids, Bases and Salts',
        sequence: 2,
        dependencies: ['sci-10-ch1'],
        pdfUrl: '/pdfs/science-10-ch2.pdf',
        duration: 10,
        concepts: ['pH Scale', 'Indicators', 'Neutralization', 'Salt Formation'],
        difficulty: 'easy',
      },
      {
        chapterId: 'sci-10-ch3',
        title: 'Metals and Non-metals',
        sequence: 3,
        dependencies: ['sci-10-ch1'],
        pdfUrl: '/pdfs/science-10-ch3.pdf',
        duration: 12,
        concepts: ['Physical Properties', 'Chemical Properties', 'Reactivity Series', 'Corrosion'],
        difficulty: 'medium',
      },
      {
        chapterId: 'sci-10-ch4',
        title: 'Carbon and its Compounds',
        sequence: 4,
        dependencies: ['sci-10-ch1'],
        pdfUrl: '/pdfs/science-10-ch4.pdf',
        duration: 14,
        concepts: ['Covalent Bonding', 'Organic Compounds', 'Functional Groups', 'Nomenclature'],
        difficulty: 'hard',
      },
    ],
  },
  {
    name: 'Social Science',
    grade: 10,
    board: 'NCERT',
    icon: '🌍',
    color: '#F59E0B',
    chapters: [
      {
        chapterId: 'sst-10-ch1',
        title: 'The Rise of Nationalism in Europe',
        sequence: 1,
        dependencies: [],
        pdfUrl: '/pdfs/sst-10-ch1.pdf',
        duration: 12,
        concepts: ['French Revolution', 'Napoleon', 'Unification', 'Liberalism'],
        difficulty: 'medium',
      },
      {
        chapterId: 'sst-10-ch2',
        title: 'Nationalism in India',
        sequence: 2,
        dependencies: [],
        pdfUrl: '/pdfs/sst-10-ch2.pdf',
        duration: 14,
        concepts: ['Independence Movement', 'Gandhi', 'Non-Cooperation', 'Civil Disobedience'],
        difficulty: 'medium',
      },
    ],
  },
  {
    name: 'English',
    grade: 10,
    board: 'NCERT',
    icon: '📚',
    color: '#8B5CF6',
    chapters: [
      {
        chapterId: 'eng-10-ch1',
        title: 'A Letter to God',
        sequence: 1,
        dependencies: [],
        pdfUrl: '/pdfs/english-10-ch1.pdf',
        duration: 4,
        concepts: ['Story Analysis', 'Theme', 'Characters', 'Moral Values'],
        difficulty: 'easy',
      },
      {
        chapterId: 'eng-10-ch2',
        title: 'Dust of Snow',
        sequence: 2,
        dependencies: [],
        pdfUrl: '/pdfs/english-10-ch2.pdf',
        duration: 3,
        concepts: ['Poetry Analysis', 'Literary Devices', 'Theme', 'Imagery'],
        difficulty: 'easy',
      },
    ],
  },
];

export async function seedDatabase() {
  try {
    const db = await getDatabase();

    // Clear existing data (optional - comment out in production)
    // await db.collection(Collections.SUBJECTS).deleteMany({});
    
    // Check if subjects already exist
    const existingCount = await db.collection(Collections.SUBJECTS).countDocuments();
    
    if (existingCount > 0) {
      console.log('Database already seeded. Skipping...');
      return { success: true, message: 'Database already contains data' };
    }

    // Insert subjects
    const result = await db.collection(Collections.SUBJECTS).insertMany(sampleSubjects as any);

    console.log(`Successfully inserted ${result.insertedCount} subjects`);

    return {
      success: true,
      message: `Database seeded with ${result.insertedCount} subjects`,
      insertedIds: result.insertedIds,
    };
  } catch (error: any) {
    console.error('Error seeding database:', error);
    throw new Error(`Failed to seed database: ${error.message}`);
  }
}

// Run seed if this file is executed directly
if (require.main === module) {
  seedDatabase()
    .then((result) => {
      console.log('Seed result:', result);
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seed failed:', error);
      process.exit(1);
    });
}
