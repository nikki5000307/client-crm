import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

const Welcome: React.FC = () => {
  const [dateTime, setDateTime] = useState(new Date());

  // Update every second
  useEffect(() => {
    const interval = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Smarter Greeting
  const hours = dateTime.getHours();
  let greeting = "Hello";
  if (hours >= 5 && hours < 12) greeting = "🌞 Good Morning";
  else if (hours >= 12 && hours < 17) greeting = "🌤️ Good Afternoon";
  else if (hours >= 17 && hours < 21) greeting = "🌙 Good Evening";
  else greeting = "🌌 Good Night";

  // Formatted Date & Time (no seconds)
  const formattedDate = dateTime.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formattedTime = dateTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <div className="p-6 rounded-xl shadow-md bg-sky-200 text-white flex flex-col sm:flex-row items-center justify-between animate-fadeIn">
      {/* Left - Welcome text */}
      <div className="mb-4 sm:mb-0 flex justify-center flex-col text-center sm:text-left">
        <h1 className="flex text-2xl font-bold text-black">
          {greeting}, Nikki kumari!
        </h1>
        <p className="text-sm opacity-90 text-gray-500 mt-1">
          Here’s what’s happening today
        </p>
      </div>

      {/* Right - Date & Time */}
      <div className="flex items-center gap-3 text-gray-500 bg-white/20 px-4 py-2 rounded-xl backdrop-blur-md animate-slideIn">
        <Clock className="w-6 h-6 text-black animate-spin-slow drop-shadow-[0_0_6px_rgba(250,204,21,0.7)]" />
        <div>
          <p className="text-sm font-medium">{formattedDate}</p>
          <p className="text-lg font-bold tracking-wide transition-all duration-500 ease-in-out">
            {formattedTime}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
