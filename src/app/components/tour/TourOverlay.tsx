import { useState } from "react";
import { X, ArrowRight } from "lucide-react";

interface TourOverlayProps {
  onClose: () => void;
}

const tourSteps = [
  {
    target: "nav-dashboard",
    title: "Dashboard",
    description: "View your event statistics and quick overview here",
    position: "right" as const,
  },
  {
    target: "nav-events",
    title: "Events Management",
    description: "Create, edit, and manage all your events in one place",
    position: "right" as const,
  },
  {
    target: "nav-participants",
    title: "Participants",
    description: "Track registrations and manage participant information",
    position: "right" as const,
  },
  {
    target: "nav-calendar",
    title: "Calendar View",
    description: "See all events in a calendar layout for better planning",
    position: "right" as const,
  },
  {
    target: "nav-reports",
    title: "Reports & Analytics",
    description: "Analyze event data with interactive charts and graphs",
    position: "right" as const,
  },
];

export function TourOverlay({ onClose }: TourOverlayProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const step = tourSteps[currentStep];

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const handleSkip = () => {
    onClose();
  };

  // Get position of target element
  const getTargetPosition = () => {
    const element = document.getElementById(step.target);
    if (!element) return { top: 100, left: 300 };
    
    const rect = element.getBoundingClientRect();
    return {
      top: rect.top + rect.height / 2,
      left: rect.right + 20,
    };
  };

  const position = getTargetPosition();

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleSkip}
      />
      
      {/* Spotlight on target */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: position.top - 60,
          left: position.left - 280,
          width: 240,
          height: 60,
          border: '2px solid #4f46e5',
          borderRadius: '8px',
          boxShadow: '0 0 0 4px rgba(79, 70, 229, 0.2), 0 0 24px rgba(79, 70, 229, 0.4)',
        }}
      />

      {/* Tip Card */}
      <div
        className="absolute bg-white rounded-xl shadow-2xl p-6 w-80 animate-in fade-in slide-in-from-left-4 duration-300"
        style={{
          top: position.top - 50,
          left: position.left,
        }}
      >
        <button
          onClick={handleSkip}
          className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded transition-colors"
        >
          <X className="w-4 h-4 text-gray-600" />
        </button>

        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="text-xs font-semibold text-[#4f46e5] bg-[#4f46e5]/10 px-2 py-1 rounded">
              Step {currentStep + 1} of {tourSteps.length}
            </div>
          </div>
          <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
        </div>

        <p className="text-sm text-gray-600 mb-6">
          {step.description}
        </p>

        <div className="flex items-center justify-between">
          <button
            onClick={handleSkip}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Skip Tour
          </button>
          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#4f46e5] to-[#06b6d4] text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all"
          >
            <span>{currentStep < tourSteps.length - 1 ? "Next" : "Finish"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
