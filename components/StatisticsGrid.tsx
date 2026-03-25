import { Package, Truck, Globe } from "lucide-react";

export default function StatsGrid() {
  const stats = [
    {
      icon: Package, // ought to be a calender
      number: "15+ Years",
      label: "Industry Experience",
      border: "blue",
    },
    {
      icon: Truck, // ought to be a box like the delivery
      number: "50k+",
      label: "Successful Deliveries",
      border: "orange",
    },
    {
      icon: Globe,
      number: "36 States",
      label: "Nationwide Coverage",
      border: "blue",
    },
  ];

  return (
    <section className="-translate-y-10 md:block hidden">
      <div className="flex sm:flex sm:flex-row gap-6 w-full justify-between flex-col mx-auto px-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className={`flex items-center gap-6 p-8 rounded-xl bg-brand-white border-b-4 transition ${stat.border == "blue" ? "border-brand-blue" : "border-brand-orange"} w-full`}
            >
              <Icon
                className={`w-8 h-8 ${stat.border == "blue" ? "text-brand-blue" : "text-brand-orange"} bg-brand-ash rounded-full p-1`}
              />

              <div
                className="flex flex-col items-start
              "
              >
                <h3
                  className={`text-3xl font-bold ${stat.border == "blue" ? "text-brand-blue" : "text-brand-orange"} whitespace-nowrap`}
                >
                  {stat.number}
                </h3>
                <p className=" text-brand-blue">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
