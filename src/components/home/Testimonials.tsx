import { testimonials } from "@/data/Testimonials";

export default function Testimonials() {
  return (
    <div className="mt-[100px] text-center">
    <h2 className="mb-8 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl lg:text-5xl">
        Opinion <span className="text-sky-500">of Our</span> Pupils
    </h2>

    <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial, index) => (
        <div
            key={index}
            className="rounded-xl border border-sky-200 bg-white p-6 text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 dark:hover:border-sky-700/60 dark:hover:shadow-black/30"
        >
            <h3 className="text-lg font-bold text-sky-500 dark:text-sky-400">
              {testimonial.title}
            </h3>
            <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">
              {testimonial.text}
            </p>

            <div className="mt-4 flex items-center">
            <img
                src={testimonial.img}
                alt={testimonial.name}
                className="mr-3 size-12 rounded-full object-cover ring-2 ring-sky-100 dark:ring-slate-700"
            />
            <div className="text-left">
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {testimonial.name}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {testimonial.role}
                </p>
            </div>
            </div>
        </div>
        ))}
    </div>
    </div>
  )
}
