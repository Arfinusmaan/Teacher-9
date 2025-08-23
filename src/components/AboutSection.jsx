import { User, Target, Heart, TrendingUp } from "lucide-react";

const AboutSection = ({
  heading = "About Me",
  subheading = "Passionate About Education",
  bodyText = "With over 8 years of dedicated experience in education, I specialize in creating engaging learning environments that foster creativity, critical thinking, and personal growth. My approach combines evidence-based teaching methods with innovative technology to meet each student's unique learning style and potential."
}) => {
  const highlights = [
    {
      icon: User,
      title: "Student-Centered Approach",
      description: "Every lesson is tailored to individual learning styles and needs"
    },
    {
      icon: Target,
      title: "Goal-Oriented Teaching",
      description: "Clear objectives with measurable outcomes for student success"
    },
    {
      icon: Heart,
      title: "Emotional Intelligence",
      description: "Creating safe, supportive environments for optimal learning"
    },
    {
      icon: TrendingUp,
      title: "Continuous Growth",
      description: "Always evolving with latest educational research and methods"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium">
                {subheading}
              </div>
              <h2 className="text-headline text-gray-900">
                {heading}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {bodyText}
              </p>
            </div>
            
            {/* Personal Philosophy */}
            <div className="p-6 bg-gray-50 rounded-2xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">My Teaching Philosophy</h3>
              <p className="text-gray-600 leading-relaxed">
                "Every student has the potential to excel when provided with the right environment, 
                tools, and encouragement. My role is to unlock that potential through innovative, 
                personalized teaching approaches."
              </p>
            </div>
          </div>
          
          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <div key={index} className="surface-elevated p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <highlight.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;