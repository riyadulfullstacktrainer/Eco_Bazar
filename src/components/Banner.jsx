import { ChevronRight, Home } from "lucide-react";

export default function Banner({
  title,
  backgroundImage,
  breadcrumbs = [],
}) {
  return (
    <section
      className="relative h-56 bg-center bg-cover"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center">
        <div className="flex items-center gap-2 text-white/80 text-sm">
          <Home size={16} />

          {breadcrumbs.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <ChevronRight size={15} />
              <span
                className={
                  index === breadcrumbs.length - 1
                    ? "text-green-400"
                    : ""
                }
              >
                {item}
              </span>
            </div>
          ))}
        </div>

        <h1 className="mt-4 text-5xl font-bold text-white">
          {title}
        </h1>
      </div>
    </section>
  );
}