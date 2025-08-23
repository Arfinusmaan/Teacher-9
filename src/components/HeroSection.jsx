import teacherHeadshot from "../assets/teacher-headshot.jpg";
import { ArrowRight, Download } from "lucide-react";

const HeroSection = ({
  name = "Sarah Mitchell",
  title = "Experienced Educator & Curriculum Specialist",
  tagline = "Inspiring minds through innovative teaching methods and personalized learning experiences that foster creativity, critical thinking, and lifelong learning.",
  imageSrc = teacherHeadshot,
}) => {
  return (
    <section className="relative min-h-screen flex items-center surface-hero overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
      <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-3xl"></div>
      
      <div className="container xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-gray-200/50 shadow-sm">
                <span className="text-sm font-medium text-gray-600">👋 Welcome to my portfolio</span>
              </div>
              
              <h1 className="text-hero text-gray-900 font-bold leading-tight">
                {name}
              </h1>
              
              <h2 className="text-subhead text-gray-600 font-medium">
                {title}
              </h2>
              
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                {tagline}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary group">
                Explore My Work
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="btn-secondary group">
                <Download className="mr-2 w-4 h-4" />
                Download CV
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-1">8+</div>
                <div className="text-sm text-gray-500">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-1">500+</div>
                <div className="text-sm text-gray-500">Students Taught</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-1">95%</div>
                <div className="text-sm text-gray-500">Success Rate</div>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl rotate-6 opacity-20"></div>
                <div className="relative w-full h-full bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-200/50">
                  <img 
                    src={imageSrc} 
                    alt={`${name} - Professional headshot`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-lg border border-gray-200/50">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">Available for consultation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;