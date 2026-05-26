import { Player }

from "@lottiefiles/react-lottie-player";

import loadingAnimation

from "../assets/fitness-animation.json";

function LoadingScreen() {

  return (

    <div className="min-h-screen bg-[#0b1120] overflow-hidden flex items-center justify-center relative">

      {/* Glow Effects */}

      <div className="absolute w-[300px] h-[300px] bg-cyan-500/20 blur-[120px] rounded-full top-20 left-20" />

      <div className="absolute w-[300px] h-[300px] bg-indigo-500/20 blur-[120px] rounded-full bottom-10 right-10" />

      {/* Main Content */}

      <div className="relative z-10 flex flex-col items-center">

        {/* Animation */}

        <Player
          autoplay
          loop
          src={loadingAnimation}
          style={{
            height: "220px",
            width: "220px"
          }}
        />

        {/* Title */}

        <h1 className="text-5xl font-bold text-white mt-2 tracking-tight">

          FitTrack AI

        </h1>

        {/* Subtitle */}

        <p className="text-slate-400 mt-4 text-lg">

          Preparing your insights...

        </p>

        {/* Progress Bar */}

        <div className="w-[280px] h-3 rounded-full bg-white/10 overflow-hidden mt-8">

          <div className="h-full w-[60%] bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full animate-pulse" />

        </div>

      </div>

    </div>

  )

}

export default LoadingScreen;