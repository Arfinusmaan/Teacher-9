import { Mail, Phone, MapPin, Calendar, MessageCircle, Send } from "lucide-react";

const ContactCard = ({
  icon: IconComponent,
  title,
  value,
  link,
  description
}) => {
  return (
    <div className="surface-elevated p-6 hover:shadow-lg transition-all duration-300 group">
      <div className="space-y-4">
        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
          <IconComponent className="w-6 h-6 text-blue-600" />
        </div>
        
        <div className="space-y-2">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          {link ? (
            <a 
              href={link}
              className="text-blue-600 hover:text-blue-700 transition-colors font-medium"
            >
              {value}
            </a>
          ) : (
            <p className="text-gray-700 font-medium">{value}</p>
          )}
          {description && (
            <p className="text-sm text-gray-600">{description}</p>
          )}
        </div>
      </div>
    </div>
  );
};

const ContactForm = () => {
  return (
    <div className="surface-elevated p-8">
      <div className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold text-gray-900">Send a Message</h3>
          <p className="text-gray-600">I'd love to hear from you. Send me a message and I'll respond as soon as possible.</p>
        </div>
        
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First Name
              </label>
              <input 
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="John"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Name
              </label>
              <input 
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Doe"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input 
              type="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="john@example.com"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subject
            </label>
            <input 
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="How can I help you?"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <textarea 
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
              placeholder="Tell me about your educational needs or questions..."
            ></textarea>
          </div>
          
          <button type="submit" className="btn-primary w-full group">
            <Send className="mr-2 w-4 h-4" />
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

const ContactSection = ({
  contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "sarah.mitchell@email.com",
      link: "mailto:sarah.mitchell@email.com",
      description: "Best way to reach me for inquiries"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+1 (555) 123-4567",
      link: "tel:+15551234567",
      description: "Available weekdays 9AM - 5PM PST"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "San Francisco, CA",
      description: "Available for in-person consultations"
    },
    {
      icon: Calendar,
      title: "Schedule a Meeting",
      value: "Book a consultation",
      link: "#",
      description: "30-minute free consultation available"
    }
  ]
}) => {
  return (
    <section className="py-24 bg-white">
      <div className="container xl">
        <div className="space-y-16">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium">
              Get In Touch
            </div>
            <h2 className="text-headline text-gray-900">
              Contact Me
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Ready to discuss educational opportunities, curriculum development, or teaching consultation? 
              I'm here to help you achieve your educational goals.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-gray-900">Let's Connect</h3>
                <p className="text-gray-600 leading-relaxed">
                  Whether you're a parent seeking educational guidance, a school looking for curriculum development, 
                  or an educator interested in collaboration, I'm excited to connect with you.
                </p>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {contactInfo.map((contact, index) => (
                  <ContactCard key={index} {...contact} />
                ))}
              </div>
              
              {/* Quick Response Promise */}
              <div className="p-6 bg-green-50 rounded-2xl border border-green-100">
                <div className="flex items-center gap-3 mb-2">
                  <MessageCircle className="w-5 h-5 text-green-600" />
                  <h4 className="font-semibold text-green-900">Quick Response Guarantee</h4>
                </div>
                <p className="text-green-700 text-sm">
                  I respond to all inquiries within 24 hours during business days. 
                  Urgent educational matters receive priority response.
                </p>
              </div>
            </div>
            
            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;