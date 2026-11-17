export interface Course {
  id?: string;
  title: string;
  thumbnail: string;
  description: string;
  category: string;
  level: string;
  instructor: string;
  rating: number;
  reviews: number;
  videos: number;
  hours: number;
  lessons: number;
  fees: number;
  layout?: string
}


export const popularCourses : Course[] = [
  {
    title: "Full-Stack Web Development",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
    description: "Learn to build scalable web applications using React, Node.js, and MongoDB with real-world projects.",
    category: "Development",
    level: "Intermediate",
    instructor: "Arif Rahman",
    rating: 5,
    reviews: 128,
    videos: 120,
    hours: 40,
    lessons: 85,
    fees: 15000
  },
  {
    title: "UI/UX Design Fundamentals",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=85",
    description: "Master design thinking, wireframing, and prototyping using Figma and Adobe XD.",
    category: "Design",
    level: "Beginner",
    instructor: "Sarah Noor",
    rating: 4,
    reviews: 96,
    videos: 60,
    hours: 25,
    lessons: 40,
    fees: 12000
  },
  {
    title: "Data Science & Machine Learning",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85",
    description: "Become a data scientist by learning Python, Pandas, NumPy, and advanced ML algorithms.",
    category: "Data Science",
    level: "Advanced",
    instructor: "Mahmud Karim",
    rating: 5,
    reviews: 154,
    videos: 90,
    hours: 50,
    lessons: 70,
    fees: 18000
  },
  {
    title: "Digital Marketing Mastery",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
    description: "Grow any business with SEO, SEM, content marketing, and social media strategies.",
    category: "Business",
    level: "Intermediate",
    instructor: "Nadia Islam",
    rating: 4,
    reviews: 87,
    videos: 75,
    hours: 30,
    lessons: 55,
    fees: 10000
  },
  {
    title: "Mobile App Development with Flutter",
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=85",
    description: "Build cross-platform mobile apps for iOS and Android using Flutter and Dart.",
    category: "Mobile App",
    level: "Intermediate",
    instructor: "Farhan Ahmed",
    rating: 5,
    reviews: 112,
    videos: 85,
    hours: 35,
    lessons: 60,
    fees: 14000
  },
  {
    title: "Cybersecurity & Ethical Hacking",
    thumbnail: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=85",
    description: "Learn penetration testing, network security, and ethical hacking tools to protect systems.",
    category: "Cybersecurity",
    level: "Advanced",
    instructor: "Tanvir Hasan",
    rating: 4,
    reviews: 73,
    videos: 100,
    hours: 45,
    lessons: 75,
    fees: 17000
  }
];
