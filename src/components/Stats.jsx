const stats = [
  { value: "10K+", label: "Properties Listed" },
  { value: "8K+", label: "Happy Clients" },
  { value: "25+", label: "Cities Covered" },
  { value: "15+", label: "Years Experience" },
];

const Stats = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
      <div className="px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 fade-in hover-lift transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-4xl md:text-5xl font-bold mb-2">
                {stat.value}
              </h3>
              <p className="text-blue-100 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;