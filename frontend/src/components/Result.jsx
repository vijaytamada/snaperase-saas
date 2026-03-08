import { useAppContext } from "../context/AppContext"
import { LuDownload, LuRefreshCcw } from "react-icons/lu"
import { useNavigate } from "react-router"
import { useRef } from "react"

const Result = () => {
    const { image, resultImage, setImage, setResultImage } = useAppContext();
    const navigate = useNavigate();
    const downloadRef = useRef(null);

    // Download handler
    const handleDownload = () => {
        if (!resultImage) return;
        const link = document.createElement('a');
        link.href = resultImage;
        link.download = "snaperase-result.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Try another image handler
    const handleTryAnother = () => {
        setImage(null);
        setResultImage(null);
        navigate("/");

        // Wait for navigation and DOM update, then scroll to the section
        setTimeout(() => {
            const el = document.getElementById("try-now");
            if (el) el.scrollIntoView();
        }, 200);
    };

    return (
        <section className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 py-10 px-4">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 max-w-4xl w-full p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center justify-center">
                {/* Original Image */}
                <div className="flex flex-col items-center w-full md:w-1/2">
                    <p className="text-cyan-700 font-semibold mb-2 text-lg">Original Image</p>
                    <div className="bg-gray-50 rounded-xl border border-gray-100 p-4 w-full flex items-center justify-center min-h-[220px]">
                        {image ? (
                            <img
                                src={URL.createObjectURL(image)}
                                alt="Original"
                                className="rounded-lg max-h-64 object-contain"
                            />
                        ) : (
                            <span className="text-gray-400 italic">No image selected</span>
                        )}
                    </div>
                </div>

                {/* Result Image */}
                <div className="flex flex-col items-center w-full md:w-1/2">
                    <p className="text-cyan-700 font-semibold mb-2 text-lg">Result Image</p>
                    <div className="bg-gray-50 rounded-xl border border-gray-100 p-4 w-full flex items-center justify-center min-h-[220px]">
                        {/* Loader */}
                        {image && !resultImage && (
                            <div className="flex flex-col items-center">
                                <span className="loader mb-2"></span>
                                <span className="text-cyan-500">Processing...</span>
                            </div>
                        )}
                        {image && resultImage && (
                            <img
                                src={resultImage}
                                alt="Result"
                                className="rounded-lg max-h-64 object-contain"
                                ref={downloadRef}
                            />
                        )}
                        {!image && (
                            <span className="text-gray-400 italic">No result yet</span>
                        )}
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            {resultImage && (
                <div className="flex gap-6 mt-10">
                    <button
                        onClick={handleTryAnother}
                        className="flex items-center gap-2 px-6 py-3 rounded-lg bg-cyan-50 border border-cyan-200 text-cyan-700 font-semibold shadow hover:bg-cyan-100 transition"
                    >
                        <LuRefreshCcw size={20} className="text-cyan-500" />
                        Try Other
                    </button>
                    <button
                        onClick={handleDownload}
                        className="flex items-center gap-2 px-6 py-3 rounded-lg bg-cyan-600 text-white font-semibold shadow hover:bg-cyan-700 transition"
                    >
                        <LuDownload size={20} className="text-white" />
                        Download
                    </button>
                </div>
            )}
        </section>
    )
}

export default Result