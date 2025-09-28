import React from 'react';

const Stats = () => {
  const stats = [
    {
      number: "10K+",
      label: "Medical Reports Analyzed",
      description: "Accurate AI-powered analysis"
    },
    {
      number: "50K+",
      label: "Medicines Database",
      description: "Comprehensive medicine information"
    },
    {
      number: "99.5%",
      label: "Accuracy Rate",
      description: "Reliable medical insights"
    },
    {
      number: "24/7",
      label: "Available Support",
      description: "Always here to help"
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Trusted by Healthcare Professionals
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Our AI-powered platform has revolutionized medical report analysis and medicine information access
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="feature_card text-center">
              <div className="text-4xl md:text-5xl font-bold orange_gradient mb-2">
                {stat.number}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {stat.label}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
