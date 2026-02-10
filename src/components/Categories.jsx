import {
  Home,
  Building2,
  Warehouse,
  Store
} from "lucide-react";

const categories = [
  { title: "Apartments", icon: Home },
  { title: "Villas", icon: Building2 },
  { title: "Commercial", icon: Store },
  { title: "Plots / Land", icon: Warehouse },
];

const Categories = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="px-6 max-w-7xl mx-auto">
        
        {/* Heading */}
        <h2
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800
          opacity-0 translate-y-6 animate-fadeUp"
        >
          Browse by <span className="text-blue-600">Property Types</span>
        </h2>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <div
                key={index}
                style={{ animationDelay: `${index * 120}ms` }}
                className="
                  group cursor-pointer
                  bg-gradient-to-br from-white via-blue-50/40 to-blue-100/30
                  border border-blue-100
                  rounded-2xl p-8 text-center
                  opacity-0 translate-y-6
                  animate-fadeUp
                  transition-all duration-500 ease-out
                  hover:-translate-y-3 hover:shadow-2xl
                  hover:border-blue-300
                "
              >
                {/* Icon */}
                <div
                  className="
                    w-16 h-16 mx-auto mb-6
                    rounded-full
                    bg-blue-100
                    flex items-center justify-center
                    transition-all duration-500
                    group-hover:bg-blue-600
                    group-hover:scale-110
                    group-hover:shadow-lg
                  "
                >
                  <Icon
                    className="
                      w-8 h-8
                      text-blue-600
                      transition-all duration-500
                      group-hover:text-white
                      group-hover:rotate-6
                    "
                  />
                </div>

                {/* Title */}
                <h3
                  className="
                    font-semibold text-lg text-gray-800
                    transition-colors duration-300
                    group-hover:text-blue-600
                  "
                >
                  {cat.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
