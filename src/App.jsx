import { useState, useEffect } from "react";

export default function CounterApp() {
  // State management using useState
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [allowNegative, setAllowNegative] = useState(true);
  const [upperBound, setUpperBound] = useState(100);
  const [lowerBound, setLowerBound] = useState(-100);
  const [lastAction, setLastAction] = useState("");

  // Load state from memory on component mount (simulating localStorage)
  const [savedCount, setSavedCount] = useState(null);

  useEffect(() => {
    // Simulate loading from localStorage
    if (savedCount !== null) {
      setCount(savedCount);
    }
  }, [savedCount]);

  // Save to memory when count changes (simulating localStorage)
  useEffect(() => {
    setSavedCount(count);
  }, [count]);

  // Event handlers
  const increment = () => {
    const newValue = count + step;
    if (newValue <= upperBound) {
      setCount(newValue);
      setLastAction("increment");
      setTimeout(() => setLastAction(""), 300);
    }
  };

  const decrement = () => {
    const newValue = count - step;
    const minValue = allowNegative ? lowerBound : 0;
    if (newValue >= minValue) {
      setCount(newValue);
      setLastAction("decrement");
      setTimeout(() => setLastAction(""), 300);
    }
  };

  const reset = () => {
    setCount(0);
    setLastAction("reset");
    setTimeout(() => setLastAction(""), 300);
  };

  // Conditional rendering logic
  const isAtUpperBound = count >= upperBound;
  const isAtLowerBound = count <= (allowNegative ? lowerBound : 0);
  const canIncrement = !isAtUpperBound;
  const canDecrement = !isAtLowerBound;

  // Dynamic styling based on state
  const getCounterColor = () => {
    if (count > 50) return "text-green-300 drop-shadow-lg";
    if (count < 0) return "text-red-300 drop-shadow-lg";
    if (count === 0) return "text-blue-300 drop-shadow-lg";
    return "text-white drop-shadow-lg";
  };

  const getCounterBg = () => {
    if (count > 50)
      return "bg-green-500/20 border-green-400/50 shadow-green-500/25";
    if (count < 0) return "bg-red-500/20 border-red-400/50 shadow-red-500/25";
    if (count === 0)
      return "bg-blue-500/20 border-blue-400/50 shadow-blue-500/25";
    return "bg-white/5 border-white/30 shadow-white/10";
  };

  const getButtonAnimation = (action) => {
    return lastAction === action ? "transform scale-95" : "transform scale-100";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 p-4 sm:p-8">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-6xl font-bold text-center mb-8 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent drop-shadow-lg">
          🔢 Interactive Counter App
        </h1>

        {/* Main Counter Display */}
        <div
          className={`text-center mb-8 p-8 sm:p-12 rounded-3xl border-2 backdrop-blur-lg bg-white/10 shadow-2xl transition-all duration-500 hover:scale-105 ${getCounterBg()}`}
        >
          <div
            className={`text-6xl sm:text-8xl font-black mb-4 transition-all duration-500 drop-shadow-2xl ${getCounterColor()}`}
          >
            {count}
          </div>
          <div className="text-sm sm:text-base text-white/80 font-medium tracking-wide">
            CURRENT VALUE
          </div>
          {lastAction && (
            <div className="mt-4 inline-block px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium capitalize rounded-full animate-bounce shadow-lg">
              ✨ {lastAction} action performed!
            </div>
          )}
        </div>

        {/* Control Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <button
            onClick={decrement}
            disabled={!canDecrement}
            className={`group relative py-6 px-8 rounded-2xl font-bold text-white text-lg transition-all duration-300 transform hover:-translate-y-1 ${
              canDecrement
                ? "bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 shadow-lg hover:shadow-2xl shadow-red-500/25"
                : "bg-gradient-to-r from-gray-400 to-gray-500 cursor-not-allowed opacity-50"
            } ${getButtonAnimation("decrement")}`}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-red-400 to-pink-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            <span className="relative flex items-center justify-center gap-2">
              <span className="text-2xl">−</span>
              <span>Decrement</span>
            </span>
            {!canDecrement && (
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-xs text-white">!</span>
              </div>
            )}
          </button>

          <button
            onClick={reset}
            className={`group relative py-6 px-8 rounded-2xl font-bold text-white text-lg bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 shadow-lg hover:shadow-2xl shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1 ${getButtonAnimation(
              "reset"
            )}`}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400 to-cyan-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            <span className="relative flex items-center justify-center gap-2">
              <span className="text-2xl animate-spin">↻</span>
              <span>Reset</span>
            </span>
          </button>

          <button
            onClick={increment}
            disabled={!canIncrement}
            className={`group relative py-6 px-8 rounded-2xl font-bold text-white text-lg transition-all duration-300 transform hover:-translate-y-1 ${
              canIncrement
                ? "bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 shadow-lg hover:shadow-2xl shadow-green-500/25"
                : "bg-gradient-to-r from-gray-400 to-gray-500 cursor-not-allowed opacity-50"
            } ${getButtonAnimation("increment")}`}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-400 to-emerald-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            <span className="relative flex items-center justify-center gap-2">
              <span className="text-2xl">+</span>
              <span>Increment</span>
            </span>
            {!canIncrement && (
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-xs text-white">!</span>
              </div>
            )}
          </button>
        </div>

        {/* Settings Panel */}
        <div className="backdrop-blur-lg bg-white/10 rounded-3xl shadow-2xl p-8 border border-white/20">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-white flex items-center gap-3">
            <span className="text-3xl">⚙️</span>
            Settings
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Step Size */}
            <div className="space-y-4">
              <label className="block text-lg font-semibold text-white/90">
                Step Size: <span className="text-yellow-300">{step}</span>
              </label>
              <div className="relative">
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={step}
                  onChange={(e) => setStep(parseInt(e.target.value))}
                  className="w-full h-3 bg-white/20 rounded-lg appearance-none cursor-pointer slider backdrop-blur-sm"
                  style={{
                    background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${
                      (step - 1) * 5.26
                    }%, rgba(255,255,255,0.2) ${
                      (step - 1) * 5.26
                    }%, rgba(255,255,255,0.2) 100%)`,
                  }}
                />
                <div className="flex justify-between text-sm text-white/60 mt-2">
                  <span className="bg-white/10 px-2 py-1 rounded-full">1</span>
                  <span className="bg-white/10 px-2 py-1 rounded-full">20</span>
                </div>
              </div>
            </div>

            {/* Upper Bound */}
            <div className="space-y-4">
              <label className="block text-lg font-semibold text-white/90">
                Upper Limit
              </label>
              <input
                type="number"
                value={upperBound}
                onChange={(e) => setUpperBound(parseInt(e.target.value) || 100)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 text-white placeholder-white/50 backdrop-blur-sm transition-all duration-300"
                placeholder="Enter upper limit"
              />
            </div>

            {/* Lower Bound */}
            <div className="space-y-4">
              <label className="block text-lg font-semibold text-white/90">
                Lower Limit
              </label>
              <input
                type="number"
                value={lowerBound}
                onChange={(e) =>
                  setLowerBound(parseInt(e.target.value) || -100)
                }
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 text-white placeholder-white/50 backdrop-blur-sm transition-all duration-300"
                placeholder="Enter lower limit"
              />
            </div>

            {/* Allow Negative Toggle */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="checkbox"
                  id="allowNegative"
                  checked={allowNegative}
                  onChange={(e) => setAllowNegative(e.target.checked)}
                  className="sr-only"
                />
                <label
                  htmlFor="allowNegative"
                  className={`flex items-center cursor-pointer select-none transition-all duration-300 ${
                    allowNegative ? "text-green-300" : "text-white/60"
                  }`}
                >
                  <div
                    className={`relative w-14 h-8 rounded-full transition-all duration-300 ${
                      allowNegative ? "bg-green-500" : "bg-white/20"
                    }`}
                  >
                    <div
                      className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${
                        allowNegative ? "transform translate-x-6" : ""
                      }`}
                    ></div>
                  </div>
                  <span className="ml-4 text-lg font-medium">
                    Allow Negative Values
                  </span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Status Information */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="group backdrop-blur-lg bg-white/10 p-6 rounded-2xl shadow-xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1">
            <div className="text-sm text-white/70 font-medium tracking-wide mb-2">
              CURRENT RANGE
            </div>
            <div className="font-bold text-xl text-white flex items-center gap-2">
              <span className="text-blue-400">
                {allowNegative ? lowerBound : 0}
              </span>
              <span className="text-white/50">to</span>
              <span className="text-green-400">{upperBound}</span>
            </div>
          </div>
          <div className="group backdrop-blur-lg bg-white/10 p-6 rounded-2xl shadow-xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1">
            <div className="text-sm text-white/70 font-medium tracking-wide mb-2">
              STEP SIZE
            </div>
            <div className="font-bold text-xl text-white flex items-center gap-2">
              <span className="text-yellow-400">±{step}</span>
              <span className="text-xs text-white/50">per click</span>
            </div>
          </div>
          <div className="group backdrop-blur-lg bg-white/10 p-6 rounded-2xl shadow-xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1">
            <div className="text-sm text-white/70 font-medium tracking-wide mb-2">
              ACTIONS LEFT
            </div>
            <div className="font-bold text-xl text-white flex items-center gap-3">
              <span
                className={`text-2xl ${
                  canDecrement ? "text-green-400" : "text-red-400 opacity-50"
                }`}
              >
                {canDecrement ? "↓" : "🚫"}
              </span>
              <span
                className={`text-2xl ${
                  canIncrement ? "text-green-400" : "text-red-400 opacity-50"
                }`}
              >
                {canIncrement ? "↑" : "🚫"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
