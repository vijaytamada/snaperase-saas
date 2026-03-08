import { steps } from '../assets/assets'

const Steps = () => {
      return (
    <section className="px-6 py-16 md:px-20 bg-gray-50">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
        How to remove background in seconds?
      </h2>
      <p className="text-center text-gray-500 mb-12 text-lg">
        Just three simple steps to get a perfect cutout. No design skills needed!
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center rounded-2xl shadow-lg border transition-all duration-200 px-8 py-10 bg-white border-gray-200 hover:shadow-xl hover:border-cyan-400"
          >
            <div className="mb-4 flex items-center justify-center w-14 h-14 rounded-full bg-cyan-100 text-cyan-700 text-2xl font-bold shadow">
              {idx + 1}
            </div>
            <h3 className="text-xl font-semibold text-cyan-700 mb-2 text-center">{step.title}</h3>
            <p className="text-gray-600 text-center">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Steps