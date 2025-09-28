import React from 'react';

const Features = () => {
  const features = [
    {
      icon: "🔍",
      title: "AI-Powered OCR Analysis",
      description: "Advanced optical character recognition extracts text from medical reports with 99.5% accuracy, supporting multiple languages and formats.",
      benefits: ["Multi-language support", "High accuracy", "Fast processing"]
    },
    {
      icon: "🧠",
      title: "Intelligent Medical Interpretation",
      description: "Our AI analyzes medical reports and provides clear, comprehensive interpretations with urgency levels and detailed explanations.",
      benefits: ["Clear explanations", "Urgency assessment", "Comprehensive analysis"]
    },
    {
      icon: "💊",
      title: "Comprehensive Medicine Database",
      description: "Access detailed information about over 50,000 medicines including uses, dosage, side effects, and contraindications.",
      benefits: ["50K+ medicines", "Detailed information", "Safety guidelines"]
    },
    {
      icon: "📄",
      title: "PDF Report Generation",
      description: "Generate professional PDF reports of your medical analysis for easy sharing with healthcare providers and family members.",
      benefits: ["Professional format", "Easy sharing", "Printable reports"]
    },
    {
      icon: "🔒",
      title: "Secure & Private",
      description: "Your medical data is encrypted and processed securely. We never store your personal information or medical reports.",
      benefits: ["End-to-end encryption", "No data storage", "HIPAA compliant"]
    },
    {
      icon: "⚡",
      title: "Real-time Processing",
      description: "Get instant results with our optimized AI models. Most reports are analyzed and interpreted within seconds.",
      benefits: ["Instant results", "Fast processing", "Real-time updates"]
    }
  ];

  return (
    <section className="py-16 px-4 bg-gray-50/50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Powerful Features for
            <span className="orange_gradient"> Medical Analysis</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Our comprehensive platform combines cutting-edge AI technology with user-friendly design to revolutionize medical report analysis and medicine information access.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="feature_card group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                {feature.description}
              </p>
              <ul className="space-y-1">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="text-sm text-primary-600 dark:text-primary-400 flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
