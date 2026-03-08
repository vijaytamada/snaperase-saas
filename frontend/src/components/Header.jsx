import { assets } from '../assets/assets'

const Header = () => {
  return (
    <section className="bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 px-8 md:px-12 lg:px-20 py-10 md:py-18 items-center max-w-7xl mx-auto">
        {/* Left side: Video Banner */}
        <div className="order-2 md:order-1 flex items-center justify-center">
          <video
            src={assets.video_banner}
            autoPlay
            loop
            muted
            className="w-full max-w-[400px] rounded-2xl shadow-xl"
          ></video>
        </div> 

        {/* Right side: Text Banner */}
        <div className="order-1 md:order-2 flex flex-col items-start justify-center gap-3">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight mb-2">
            Erase the background,<br />
            <span className="text-cyan-500">Highlight the focus</span> — effortlessly with AI.
          </h1>
          <p className="text-gray-600 text-lg font-normal mb-2">
            Instantly remove backgrounds from any image with AI. Perfect for creators, sellers, and marketers.<br />
            Just upload your photo, let our AI do the work, and download a clean, professional result in seconds.<br />
            No design skills or software needed—simple, fast, and reliable.
          </p>
          <a href="#try-now">
          <button className="px-7 py-3 rounded-lg bg-cyan-600 text-white font-semibold shadow hover:bg-cyan-700 transition text-lg mt-2">
            Try Now!
          </button>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Header