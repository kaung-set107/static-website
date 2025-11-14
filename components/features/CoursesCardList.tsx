'use client'
import Image from "next/image";
import { Star, Clock, Trophy } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Course } from "../../lib/data";

interface CourseCardProps {
  course: Course;
}
interface CoursesCardListProps {
  courses: Course[];
}
const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center space-x-0.5">
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star
          key={`full-${i}`}
          className="w-4 h-4 fill-yellow-500 text-yellow-500"
        />
      ))}
      {hasHalfStar && (
        // A simple way to represent a half star, you might use a HalfStar icon or a custom gradient
        <Star className="w-4 h-4 fill-yellow-500/50 text-yellow-500" />
      )}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
      ))}
      <span className="text-sm font-semibold ml-1 text-yellow-600">
        {rating.toFixed(1)}
      </span>
    </div>
  );
};

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl">
      <div className="relative h-40 w-full">
        <Image
          src={course.image}
          alt={course.title}
          layout="fill"
          objectFit="cover"
          className="rounded-t-lg"
        />
        <div className="absolute top-2 right-2 bg-primary text-primary-foreground text-sm font-bold px-3 py-1 rounded-full shadow-md">
          {course.price}
        </div>
      </div>
      <CardHeader className="pt-4 pb-2">
        <CardTitle className="text-lg font-bold truncate">
          {course.title}
        </CardTitle>
        <div className="mt-1">
          <StarRating rating={course.rating} />
        </div>
        <CardDescription className="text-sm line-clamp-2 mt-2">
          {course.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="py-2">
        <div className="flex justify-between items-center text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span className="font-medium text-amber-600">
              {course.points} pts
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-3 pb-4">
        <Button className="w-full">View Course</Button>
      </CardFooter>
    </Card>
  );
}

const CoursesCardList: React.FC<CoursesCardListProps> = ({ courses }) => {
  return (
    <section id="courses" className="container mx-auto py-10">

      <h2 className="text-[32px] font-bold mb-6 text-center">Our Courses</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {courses.map((course) => (
          // Render the individual card component for each item in the array
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
};

export default CoursesCardList;