import { useClerk } from '@clerk/clerk-react'
import React, { useRef } from 'react'
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const TryNow = () => {
  const fileInputRef = useRef(null)

  const {isSignedIn, openSignIn} = useClerk();
  const {removeBg, credits} = useAppContext();

  const handleButtonClick = () => {
    if(!isSignedIn){
      openSignIn();
      return;
    }

    if(credits === 0){
      toast.error("Insufficient credits!");
      return;
    }

    fileInputRef.current.click()
  }
  
  const handleFileChange = (e) => {
    const file = e.target.files[0]
    removeBg(file);
  }

  return (
    <section className="flex flex-col items-center py-20 bg-gray-50">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-6" id='try-now'>
        Try SnapErase Instantly
      </h2>
      <p className="text-center text-gray-500 mb-12 text-lg">
        Upload your image and see the magic of background removal in action!
      </p>
      <div className="bg-white rounded-2xl shadow-lg p-10 md:p-14 flex flex-col items-center max-w-md border border-gray-200">
        <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Upload Your File</h3>
        <p className="text-gray-500 mb-6 text-center">Upload your image and see the magic!</p>
        <button
          onClick={handleButtonClick}
          className="px-6 py-2 rounded-lg bg-cyan-600 text-white font-semibold hover:bg-cyan-700 transition mb-4"
        >
          Upload Your File
        </button>
        <input
          type="file"
          accept="image/png, image/jpeg"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
        <span className="text-xs text-gray-400">Only JPG and PNG images are supported.</span>
      </div>
    </section>
  )
}

export default TryNow