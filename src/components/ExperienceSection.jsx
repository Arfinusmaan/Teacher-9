import { Calendar, MapPin, ExternalLink } from "lucide-react";

const ExperienceCard = ({
  companyName,
  jobTitle,
  startDate,
  endDate,
  description,
  location,
  achievements = []
}) => {
  return (
    <div className="surface-elevated p-8 hover:shadow-xl transition-all duration-300 group">
      <div className="space-y-6">
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
              {jobTitle}
            </h3>
            <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
          </div>
          
          <div className="space-y-2">
            <h4 className="text-lg font-medium text-blue-600">{companyName}</h4>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{startDate} - {endDate || "Present"}</span>
              </div>
              {location && (
                <>
                  <span className="hidden sm:block">•</span>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{location}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        
        {/* Description */}
        <p className="text-gray-600 leading-relaxed">
          {description}
        </p>
        
        {/* Achievements */}
        {achievements.length > 0 && (
          <div className="space-y-2">
            <h5 className="text-sm font-medium text-gray-900">Key Achievements:</h5>
            <ul className="space-y-1">
              {achievements.map((achievement, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

const ExperienceSection = ({
  experiences = [
    {
      companyName: "Lincoln High School",
      jobTitle: "Senior Mathematics Teacher",
      startDate: "2020",
      endDate: null,
      location: "San Francisco, CA",
      description: "Lead mathematics instruction for grades 9-12, develop curriculum aligned with state standards, and mentor new faculty members.",
      achievements: [
        "Increased student test scores by 25% through innovative teaching methods",
        "Implemented technology-enhanced learning reducing homework time by 30%",
        "Mentored 5 new teachers in their first year"
      ]
    },
    {
      companyName: "Roosevelt Middle School",
      jobTitle: "Mathematics Teacher & Department Head",
      startDate: "2017",
      endDate: "2020",
      location: "Oakland, CA",
      description: "Taught middle school mathematics while leading curriculum development and coordinating with faculty across grade levels.",
      achievements: [
        "Led school-wide math program reform improving overall performance",
        "Organized annual math fair attended by 300+ students and parents",
        "Developed peer tutoring program helping 50+ struggling students"
      ]
    },
    {
      companyName: "Sunrise Elementary",
      jobTitle: "Elementary Teacher",
      startDate: "2016",
      endDate: "2017",
      location: "Berkeley, CA",
      description: "Provided comprehensive elementary education focusing on foundational skills in mathematics, reading, and social development.",
      achievements: [
        "Achieved 98% student reading proficiency in classroom",
        "Created inclusive learning environment for diverse student population",
        "Collaborated with parents to support at-home learning"
      ]
    }
  ]
}) => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container xl">
        <div className="space-y-16">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium">
              Professional Journey
            </div>
            <h2 className="text-headline text-gray-900">
              Work Experience
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              A timeline of my professional growth and the impact I've made in educational institutions across the Bay Area.
            </p>
          </div>
          
          {/* Experience Timeline */}
          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <ExperienceCard key={index} {...experience} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;