import { ExternalLink, Github, Eye } from "lucide-react";

const ProjectCard = ({
  projectName,
  imageSrc,
  description,
  technologies = [],
  githubLink,
  liveLink,
  category = "Education"
}) => {
  return (
    <div className="surface-elevated overflow-hidden hover:shadow-xl transition-all duration-300 group">
      {/* Project Image */}
      <div className="relative h-48 bg-gradient-to-br from-blue-100 to-purple-100 overflow-hidden">
        {imageSrc ? (
          <img 
            src={imageSrc} 
            alt={projectName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-6xl text-blue-200">📚</div>
          </div>
        )}
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-600 rounded-full">
            {category}
          </span>
        </div>
        
        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex gap-3">
            {liveLink && (
              <button className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors">
                <Eye className="w-5 h-5 text-gray-700" />
              </button>
            )}
            {githubLink && (
              <button className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors">
                <Github className="w-5 h-5 text-gray-700" />
              </button>
            )}
          </div>
        </div>
      </div>
      
      {/* Project Content */}
      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
            {projectName}
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {description}
          </p>
        </div>
        
        {/* Technologies */}
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
        
        {/* Links */}
        <div className="flex items-center gap-4 pt-2">
          {liveLink && (
            <a 
              href={liveLink}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              View Project
            </a>
          )}
          {githubLink && (
            <a 
              href={githubLink}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-700 text-sm font-medium transition-colors"
            >
              <Github className="w-4 h-4" />
              Source Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const ProjectsSection = ({
  projects = [
    {
      projectName: "Interactive Math Learning Platform",
      description: "A web-based platform that gamifies mathematics learning for middle school students, featuring adaptive difficulty and real-time progress tracking.",
      technologies: ["React", "Node.js", "MongoDB", "Chart.js"],
      category: "EdTech",
      liveLink: "#",
      githubLink: "#"
    },
    {
      projectName: "Virtual Science Laboratory",
      description: "An immersive virtual environment where students can conduct safe chemistry experiments with realistic simulations and guided instruction.",
      technologies: ["Unity", "C#", "WebGL", "Firebase"],
      category: "VR/AR",
      liveLink: "#",
      githubLink: "#"
    },
    {
      projectName: "Student Assessment Dashboard",
      description: "A comprehensive dashboard for tracking student performance, generating reports, and identifying areas for improvement with data visualization.",
      technologies: ["Vue.js", "Python", "PostgreSQL", "D3.js"],
      category: "Analytics",
      liveLink: "#",
      githubLink: "#"
    },
    {
      projectName: "Collaborative Writing Workshop",
      description: "A digital platform enabling students to collaborate on writing projects with peer review features and instructor feedback tools.",
      technologies: ["React", "Socket.io", "Express", "MySQL"],
      category: "Collaboration",
      liveLink: "#",
      githubLink: "#"
    },
    {
      projectName: "Adaptive Learning Algorithm",
      description: "Machine learning model that personalizes learning paths based on student performance, learning style, and progress patterns.",
      technologies: ["Python", "TensorFlow", "Scikit-learn", "REST API"],
      category: "AI/ML",
      liveLink: "#",
      githubLink: "#"
    },
    {
      projectName: "Parent-Teacher Communication App",
      description: "Mobile application facilitating seamless communication between parents and teachers with scheduling, progress updates, and messaging.",
      technologies: ["React Native", "Firebase", "Node.js", "Push Notifications"],
      category: "Mobile",
      liveLink: "#",
      githubLink: "#"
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
              Innovation Showcase
            </div>
            <h2 className="text-headline text-gray-900">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              A collection of educational technology projects and teaching innovations that demonstrate 
              my commitment to enhancing learning experiences through creative solutions.
            </p>
          </div>
          
          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
          
          {/* Call to Action */}
          <div className="text-center">
            <button className="btn-primary">
              View All Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;