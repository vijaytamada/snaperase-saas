import { testimonialsData } from '../assets/assets'
import { LuQuote } from "react-icons/lu"

const Testimonials = () => {
    return (
        <section className="px-6 py-16 md:px-20 bg-gray-50">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
                They love us. You will too!
            </h2>
            <p className="text-center text-gray-500 mb-12 text-lg">
                Real feedback from creators, sellers, and professionals using Snaperase.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {testimonialsData.map((testimonial, idx) => (
                    <div
                        key={idx}
                        className="flex flex-col rounded-2xl shadow-lg border border-gray-200 bg-white overflow-hidden"
                    >
                        {/* Upper: Message with quotes */}
                        <div className="relative px-8 pt-8 pb-6 flex-1 flex flex-col justify-between">
                            <LuQuote size={20} strokeWidth={2.5} className="absolute top-5 left-5 text-cyan-300 opacity-40" />
                            <p className="text-gray-700 text-lg italic z-10 relative text-center p-2">
                                “{testimonial.message}”
                            </p>
                        </div>
                        {/* Lower: Name and avatar on cyan background */}
                        <div className="flex items-center gap-4 bg-cyan-50 px-8 py-4 border-t border-cyan-100">
                            <img
                                src={testimonial.avatar}
                                alt={testimonial.name}
                                className="w-12 h-12 rounded-full border-2 border-cyan-400 object-cover"
                            />
                            <div>
                                <div className="font-semibold text-cyan-700 text-lg">{testimonial.name}</div>
                                <div className="text-cyan-500 text-sm">{testimonial.title}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Testimonials