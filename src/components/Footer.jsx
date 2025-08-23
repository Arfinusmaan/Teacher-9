import { Heart, Mail, Linkedin, Twitter, Github, ExternalLink } from "lucide-react";

const Footer = ({
  copyrightText = "© 2024 Sarah Mitchell. All rights reserved.",
  socialMediaLinks = [
    {
      icon: Linkedin,
      link: "https://linkedin.com/in/sarah-mitchell-educator",
      label: "LinkedIn"
    },
    {
      icon: Twitter,
      link: "https://twitter.com/sarahmitchell_edu",
      label: "Twitter"
    },
    {
      icon: Github,
      link: "https://github.com/sarahmitchell",
      label: "GitHub"
    },
    {
      icon: Mail,
      link: "mailto:sarah.mitchell@email.com",
      label: "Email"
    }
  ]
}) => {
  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" }
  ];

  const services = [
    { name: "Curriculum Development", href: "#" },
    { name: "Educational Consulting", href: "#" },
    { name: "Teacher Training", href: "#" },
    { name: "Workshop Facilitation", href: "#" }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container xl">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-1 space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Sarah Mitchell</h3>
                <p className="text-gray-300 leading-relaxed">
                  Passionate educator dedicated to transforming learning experiences 
                  through innovative teaching methods and personalized approaches.
                </p>
              </div>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {socialMediaLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-gray-300 group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>
            
            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 group"
                    >
                      {link.name}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Services */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold">Services</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <a 
                      href={service.href}
                      className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 group"
                    >
                      {service.name}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold">Get In Touch</h4>
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-gray-300">
                    <strong>Email:</strong> sarah.mitchell@email.com
                  </p>
                  <p className="text-gray-300">
                    <strong>Phone:</strong> +1 (555) 123-4567
                  </p>
                  <p className="text-gray-300">
                    <strong>Location:</strong> San Francisco, CA
                  </p>
                </div>
                
                <div className="p-4 bg-gray-800 rounded-lg">
                  <p className="text-sm text-gray-300">
                    <span className="flex items-center gap-2 text-green-400 mb-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      Available for consultation
                    </span>
                    Response within 24 hours guaranteed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="py-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-gray-300">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>for education</span>
            </div>
            
            <p className="text-gray-400 text-sm">
              {copyrightText}
            </p>
            
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;