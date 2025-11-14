// /components/sections/AboutUs.tsx
"use client"; // Required if you are using Next.js App Router and Framer Motion

import { motion, Variants } from "framer-motion";
import { BookOpen, Users, Zap } from "lucide-react";

// Assuming you have shadcn/ui components installed:
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const AboutUs = () => {
  // 1. Define container variants with the 'Variants' type
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  // 2. Define item variants with the 'Variants' type
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      // 🔑 The transition object is now correctly typed
      transition: {
        type: "spring",
        stiffness: 50,
      },
    },
  };
  const featureCards = [
    {
      icon: <BookOpen className="w-8 h-8 text-primary" />,
      title: "Vast Course Library",
      description:
        "Access thousands of expertly crafted courses across tech, business, and creative fields.",
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Expert Instructors",
      description:
        "Learn from industry leaders and veterans who bring real-world experience to the classroom.",
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Lifetime Access",
      description:
        "Pay once, learn forever. Revisit your courses anytime to refresh your knowledge and skills.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Animated Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-2">
            Our Mission
          </h2>
          <h3 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            Empowering Your Future, One Course at a Time.
          </h3>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            We are dedicated to providing affordable, high-quality education
            that prepares you for tomorrow's challenges.
          </p>
        </motion.div>

        {/* Animated Feature Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }} // Animation triggers when 30% of the element is visible
          className="grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          {featureCards.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="p-6 h-full transition-all duration-300 hover:shadow-lg hover:border-primary">
                <CardHeader className="flex flex-row items-center space-x-4 p-0 pb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl font-bold">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Animated Call to Action Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-16 text-center"
        >
          <Button
            size="lg"
            className="px-10 py-6 text-lg font-semibold shadow-lg hover:shadow-xl"
          >
            Start Your Learning Journey
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
