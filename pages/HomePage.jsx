export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center bg-[url('/championsleagubg.jpg')] bg-cover bg-center bg-no-repeat p-4">
      <div className="absolute inset-0 bg-black opacity-40"></div>

      <div className="relative z-10 w-full max-w-4xl">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-center my-8 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] tracking-wider">
          Football Prognostic Faking App
        </h1>

        <div className="rounded-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform hover:scale-[1.01] transition duration-300 ease-in-out">
          <div className="flex justify-around items-center space-x-4">
            <div className="flex flex-col items-center p-4">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full shadow-xl overflow-hidden bg-[#0E184F] flex items-center justify-center">
                <span className="text-xl font-extrabold text-gray-700 opacity-50">
                  LOGO
                </span>
              </div>
              <h2 className="mt-4 text-xl sm:text-2xl font-semibold text-white text-center drop-shadow-md">
                Chelsea
              </h2>
              <p className="text-sm font-light text-gray-300">HOME</p>
            </div>

            <div className="flex justify-center items-center space-x-6">
              <div className="flex flex-col items-center justify-center">
                <div className="text-6xl sm:text-8xl font-extrabold text-white bg-opacity-70 rounded-lg py-2 px-6 shadow-2xl min-w-[100px] text-center mb-4">
                  3
                </div>
                <div className="flex space-x-2">
                  <button
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full shadow-lg transition duration-200"
                    aria-label="Increase score"
                  >
                    +
                  </button>
                  <button
                    className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full shadow-lg transition duration-200"
                    aria-label="Decrease score"
                  >
                    -
                  </button>
                </div>
              </div>

              <div className="text-7xl sm:text-8xl font-extrabold text-white mx-6 mb-18">
                :
              </div>

              <div className="flex flex-col items-center justify-center">
                <div className="text-6xl sm:text-8xl font-extrabold text-white bg-opacity-70 rounded-lg py-2 px-6 shadow-2xl min-w-[100px] text-center mb-4">
                  0
                </div>
                <div className="flex space-x-2">
                  <button
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full shadow-lg transition duration-200"
                    aria-label="Increase score"
                  >
                    +
                  </button>
                  <button
                    className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full shadow-lg transition duration-200"
                    aria-label="Decrease score"
                  >
                    -
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center p-4">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full shadow-xl overflow-hidden bg-[#0E184F] flex items-center justify-center">
                <span className="text-xl font-extrabold text-gray-700 opacity-50">
                  LOGO
                </span>
              </div>
              <h2 className="mt-4 text-xl sm:text-2xl font-semibold text-white text-center drop-shadow-md">
                Barcelona
              </h2>
              <p className="text-sm font-light text-gray-300">AWAY</p>
            </div>
          </div>

          <div className="mt-6 text-center text-sm font-medium text-gray-300 border-t border-gray-600 pt-4">
            UEFA Champions League Final
          </div>
        </div>
      </div>
      <button className="text-white py-10rounded-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform hover:scale-[1.01] transition duration-300 ease-in-out cursor-pointer mt-8 px-6 py-3 rounded-full font-semibold shadow-lg">
        Print Predictions
      </button>
    </div>
  );
}
