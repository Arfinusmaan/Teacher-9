import { GraduationCap, Award, BookOpen, FileText } from "lucide-react";

const EducationCard = ({
  institution,
  degree,
  field,
  year,
  gpa,
  honors = [],
  description
}) => {
  return (
    <div className="surface-elevated p-8 hover:shadow-xl transition-all duration-300 group">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors">
            <GraduationCap className="w-6 h-6 text-blue-600" />
          </div>
          
          <div className="space-y-2 flex-1">
            <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
              {degree}
            </h3>
            <div className="space-y-1">
              <p className="text-lg text-blue-600 font-medium">{institution}</p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-500">
                <span>{field}</span>
                <span className="hidden sm:block">•</span>
                <span>{year}</span>
                {gpa && (
                  <>
                    <span className="hidden sm:block">•</span>
                    <span>GPA: {gpa}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Description */}
        {description && (
          <p className="text-gray-600 leading-relaxed">
            {description}
          </p>
        )}
        
        {/* Honors */}
        {honors.length > 0 && (
          <div className="space-y-2">
            <h5 className="text-sm font-medium text-gray-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-yellow-500" />
              Honors & Recognition
            </h5>
            <ul className="space-y-1">
              {honors.map((honor, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></span>
                  {honor}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

const CertificationCard = ({
  name,
  issuer,
  date,
  credentialId,
  description
}) => {
  return (
    <div className="surface-elevated p-6 hover:shadow-lg transition-all duration-300">
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5 text-green-600" />
          </div>
          
          <div className="space-y-1 flex-1">
            <h4 className="font-semibold text-gray-900">{name}</h4>
            <p className="text-sm text-green-600 font-medium">{issuer}</p>
            <div className="flex flex-col gap-1 text-xs text-gray-500">
              <span>{date}</span>
              {credentialId && <span>ID: {credentialId}</span>}
            </div>
          </div>
        </div>
        
        {description && (
          <p className="text-sm text-gray-600 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

const EducationSection = ({
  education = [
    {
      institution: "Stanford University",
      degree: "Master of Arts in Teaching",
      field: "Mathematics Education",
      year: "2016",
      gpa: "3.9",
      honors: [
        "Magna Cum Laude",
        "Outstanding Graduate Student Award",
        "Research Excellence in Educational Innovation"
      ],
      description: "Specialized in advanced pedagogical methods for mathematics instruction, with emphasis on technology integration and differentiated learning approaches."
    },
    {
      institution: "UC Berkeley",
      degree: "Bachelor of Science",
      field: "Mathematics with Education Minor",
      year: "2014",
      gpa: "3.7",
      honors: [
        "Dean's List - 6 semesters",
        "Golden Bear Scholar",
        "Phi Beta Kappa Honor Society"
      ],
      description: "Comprehensive study of pure and applied mathematics combined with foundational education courses, preparing for a career in teaching and curriculum development."
    }
  ],
  certifications = [
    {
      name: "California Clear Teaching Credential",
      issuer: "California Commission on Teacher Credentialing",
      date: "2016 - Present",
      credentialId: "CTC-2016-MAT-7439",
      description: "Authorized to teach Mathematics in California public schools grades 7-12."
    },
    {
      name: "Google for Education Certified Trainer",
      issuer: "Google for Education",
      date: "2020 - Present",
      credentialId: "GCT-EDU-2020-SM",
      description: "Qualified to train educators in Google Workspace for Education tools and pedagogical best practices."
    },
    {
      name: "National Board Certification",
      issuer: "National Board for Professional Teaching Standards",
      date: "2019 - Present",
      credentialId: "NBPTS-MAT-2019-415",
      description: "Advanced teaching certificate demonstrating accomplished practice in adolescent mathematics education."
    }
  ]
}) => {
  return (
    <section className="py-24 bg-white">
      <div className="container xl">
        <div className="space-y-16">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center px-3 py-1 bg-green-50 text-green-600 rounded-full text-sm font-medium">
              Academic Foundation
            </div>
            <h2 className="text-headline text-gray-900">
              Education & Certifications
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              A strong academic foundation and ongoing professional development ensure I deliver the highest quality education.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Education */}
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <BookOpen className="w-6 h-6 text-blue-600" />
                <h3 className="text-2xl font-semibold text-gray-900">Education</h3>
              </div>
              
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <EducationCard key={index} {...edu} />
                ))}
              </div>
            </div>
            
            {/* Certifications */}
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-green-600" />
                <h3 className="text-2xl font-semibold text-gray-900">Certifications</h3>
              </div>
              
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <CertificationCard key={index} {...cert} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;