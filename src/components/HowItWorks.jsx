import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      step: "01",
      title: "Upload Your Medical Report",
      description: "Simply upload a clear image of your medical report in PNG or JPG format. Our system supports various report types including lab results, prescriptions, and diagnostic reports.",
      icon: "📤"
    },
    {
      step: "02", 
      title: "AI Analysis & Text Extraction",
      description: "Our advanced OCR technology extracts text from your report with high accuracy, then our AI analyzes the medical content to understand the context and meaning.",
      icon: "🤖"
    },
    {
      step: "03",
      title: "Get Comprehensive Insights",
      description: "Receive detailed analysis including condition explanation, urgency level, recommended precautions, and future implications in easy-to-understand language.",
      icon: "📊"
    },
    {
      step: "04",
      title: "Download & Share",
      description: "Download your analysis as a professional PDF report to share with healthcare providers, family members, or keep for your records.",
      icon: "💾"
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Get started with Medical Medico in just a few simple steps. Our intuitive process makes medical report analysis accessible to everyone.
          </p>
        </div>

        <div className="relative">
          {/* Connection lines for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-200 via-secondary-200 to-primary-200 dark:from-primary-800 dark:via-secondary-800 dark:to-primary-800 transform -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="feature_card mb-6">
                  <div className="text-6xl mb-4">{step.icon}</div>
                  <div className="text-3xl font-bold orange_gradient mb-2">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <div className="glass_card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Join thousands of users who trust Medical Medico for their medical report analysis needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/ocr" className="primary_btn inline-block text-center">
                Analyze Report Now
              </a>
              <a href="/medical" className="secondary_btn inline-block text-center">
                Browse Medicines
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
