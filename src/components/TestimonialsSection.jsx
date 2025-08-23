import { Quote, Star, User } from "lucide-react";

const TestimonialCard = ({
  quote,
  author,
  authorTitle,
  authorImage,
  rating = 5
}) => {
  return (
    <div className="surface-elevated p-8 hover:shadow-xl transition-all duration-300 group">
      <div className="space-y-6">
        {/* Quote Icon */}
        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors">
          <Quote className="w-6 h-6 text-blue-600" />
        </div>
        
        {/* Rating */}
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, index) => (
            <Star 
              key={index}
              className={`w-5 h-5 ${
                index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
              }`}
            />
          ))}
        </div>
        
        {/* Quote Text */}
        <blockquote className="text-gray-700 leading-relaxed text-lg">
          "{quote}"
        </blockquote>
        
        {/* Author */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
            {authorImage ? (
              <img 
                src={authorImage} 
                alt={author}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-6 h-6 text-gray-500" />
            )}
          </div>
          
          <div>
            <div className="font-semibold text-gray-900">{author}</div>
            <div className="text-sm text-gray-600">{authorTitle}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TestimonialsSection = ({
  testimonials = [
    {
      quote: "Sarah transformed my daughter's relationship with mathematics. Her innovative teaching methods and patient approach helped Emma go from struggling to excelling in just one semester.",
      author: "Jennifer Walsh",
      authorTitle: "Parent of Emma Walsh",
      rating: 5
    },
    {
      quote: "As a fellow educator, I'm constantly impressed by Sarah's ability to integrate technology seamlessly into her lessons. Her students are always engaged and excited to learn.",
      author: "Dr. Michael Chen",
      authorTitle: "Principal, Lincoln High School",
      rating: 5
    },
    {
      quote: "Ms. Mitchell's classroom is where I discovered my love for problem-solving. Her encouragement and creative teaching style gave me the confidence to pursue engineering in college.",
      author: "Alex Rodriguez",
      authorTitle: "Former Student, Class of 2023",
      rating: 5
    },
    {
      quote: "Sarah's mentorship during my first year of teaching was invaluable. Her guidance helped me develop effective classroom management skills and innovative lesson planning techniques.",
      author: "Lisa Thompson",
      authorTitle: "Mathematics Teacher",
      rating: 5
    },
    {
      quote: "The collaborative projects Sarah organized brought out the best in our students. Her ability to foster teamwork while maintaining individual accountability is remarkable.",
      author: "Robert Garcia",
      authorTitle: "Department Head, Mathematics",
      rating: 5
    },
    {
      quote: "Sarah's dedication to professional development and staying current with educational research sets her apart. She consistently brings fresh ideas that benefit our entire department.",
      author: "Dr. Amanda Foster",
      authorTitle: "Curriculum Coordinator",
      rating: 5
    }
  ]
}) => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container xl">
        <div className="space-y-16">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center px-3 py-1 bg-yellow-50 text-yellow-600 rounded-full text-sm font-medium">
              What People Say
            </div>
            <h2 className="text-headline text-gray-900">
              Testimonials
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Feedback from students, parents, and colleagues who have experienced the impact 
              of dedicated teaching and innovative educational approaches.
            </p>
          </div>
          
          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
              <div className="text-gray-600">Student Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">25+</div>
              <div className="text-gray-600">Parent Reviews</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">15+</div>
              <div className="text-gray-600">Colleague Endorsements</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">4.9/5</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;