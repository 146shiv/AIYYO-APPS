import React from "react";
import { Button } from "../../components/ui/Button";
import { ArrowRight } from "lucide-react";

const LitePlanCard = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6 space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Lite Plan</h2>
        <p className="text-sm text-gray-500 mt-1">Plug & Play Designer</p>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm">
        Add a self-led Designer to extend your team, perfect to fast track deliverables or design your MVP at a low cost.
      </p>

      {/* Free Trial and Dropdown */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <span className="text-green-600 font-semibold">Free Trial</span>
        <div>
          <label htmlFor="discovery" className="text-sm text-gray-600 block mb-1">
            Discovery Week
          </label>
          <select
            id="discovery"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            <option>Explore Options</option>
            <option>Start Next Week</option>
            <option>Schedule Later</option>
          </select>
        </div>
      </div>

      {/* Features */}
      <ul className="text-sm text-gray-700 list-disc list-inside space-y-1 mt-2">
        <li>Unlimited requests & revisions</li>
        <li>12hr weekly schedule</li>
        <li>1 optional alignment call per task</li>
      </ul>

      {/* Price + CTA */}
      <div className="mt-4 text-left">
        <div className="text-3xl font-bold text-gray-800">
          $3,999 <span className="text-base font-normal text-gray-500">p/m</span>
        </div>
        <Button size="lg" className="mt-4 flex items-center gap-2 hover:bg-white">
          Book a free call
          <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export { LitePlanCard };
