// /lib/data.ts
export type Course = {
  id: number;
  image: string;
  title: string;
  price: string;
  description: string;
  duration: string;
  points: number;
  rating: number;
};

export const courses: Course[] = [
  {
    id: 1,
    // Image link for JavaScript/Coding theme
    image:
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159?fit=crop&w=600&q=80",
    title: "Complete JavaScript Mastery",
    price: "$49.99",
    description:
      "Learn modern JavaScript from beginner to advanced level, including ES6+ features and best practices.",
    duration: "40 hours",
    points: 1500,
    rating: 4.8,
  },
  {
    id: 2,
    // Image link for React/Next.js/Web Dev theme
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?fit=crop&w=600&q=80",
    title: "Next.js & React Developer Bootcamp",
    price: "$79.00",
    description:
      "Build full-stack, scalable web applications using Next.js, React, and server-side rendering.",
    duration: "65 hours",
    points: 2500,
    rating: 4.9,
  },
  {
    id: 3,
    // Image link for Design/CSS/Styling theme
    image:
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?fit=crop&w=600&q=80",
    title: "Tailwind CSS from Zero to Hero",
    price: "$29.99",
    description:
      "Master the utility-first approach and design stunning, responsive UIs with Tailwind CSS.",
    duration: "15 hours",
    points: 800,
    rating: 4.6,
  },
  {
    id: 4,
    // Image link for Data/Programming theme
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?fit=crop&w=600&q=80",
    title: "TypeScript for Web Developers",
    price: "$39.99",
    description:
      "In-depth guide to TypeScript to write safer and more maintainable JavaScript codebases.",
    duration: "20 hours",
    points: 1200,
    rating: 4.7,
  },
  // Add more courses here
];
