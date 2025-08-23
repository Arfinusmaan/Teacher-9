import { BookOpen, Users, Lightbulb, Award, Heart, Target, Zap, Globe } from "lucide-react";

const SkillCard = ({
  skillName,
  icon: IconComponent,
  description,
  level = 85
}) => {
  return (
    <div className="surface-elevated p-8 hover:shadow-xl transition-all duration-300 group">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
            {IconComponent && <IconComponent className="w-7 h-7 text-blue-600" />}
          </div>
          <div className="text-sm font-medium text-gray-500">{level}%</div>
        </div>
        
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
            {skillName}
          </h3>
          
          <p className="text-gray-600 leading-relaxed">
            {description}
          </p>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${level}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SkillsSection = ({
  skills = [
    {
      skillName: "Curriculum Development",
      icon: BookOpen,
      description: "Designing comprehensive learning programs aligned with educational standards and student developmental needs.",
      level: 95
    },
    {
      skillName: "Student Engagement",
      icon: Users,
      description: "Creating interactive and participatory learning experiences that motivate and inspire students to excel.",
      level: 92
    },
    {
      skillName: "Innovation in Teaching",
      icon: Lightbulb,
      description: "Implementing creative teaching methods and integrating technology for enhanced learning outcomes.",
      level: 88
    },
    {
      skillName: "Assessment & Evaluation",
      icon: Award,
      description: "Developing fair and comprehensive assessment strategies to track student progress effectively.",
      level: 90
    },
    {
      skillName: "Emotional Intelligence",
      icon: Heart,
      description: "Understanding and supporting students' emotional needs to create nurturing learning environments.",
      level: 93
    },
    {
      skillName: "Goal-Oriented Teaching",
      icon: Target,
      description: "Setting clear learning objectives and systematically working towards achieving measurable outcomes.",
      level: 87
    },
    {
      skillName: "Digital Literacy",
      icon: Zap,
      description: "Proficient in educational technology tools and platforms to enhance modern learning experiences.",
      level: 85
    },
    {
      skillName: "Global Perspective",
      icon: Globe,
      description: "Incorporating diverse cultural perspectives and global awareness into educational content.",
      level: 82
    }
  ]
}) => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container xl">
        <div className="space-y-16">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-sm font-medium">
              Core Expertise
            </div>
            <h2 className="text-headline text-gray-900">
              Skills & Competencies
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              A comprehensive skill set developed through years of dedicated teaching experience, 
              continuous professional development, and a passion for educational excellence.
            </p>
          </div>
          
          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <SkillCard 
                key={skill.skillName || index} 
                {...skill} 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;