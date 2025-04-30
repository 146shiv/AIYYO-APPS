import React from "react";
import { Button } from "../../components/ui/Button";
import { ArrowRight } from "lucide-react";

const ProPlanCard = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6 space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Pro Plan</h2>
        <p className="text-sm text-gray-500 mt-1">Senior-Level Designer</p>
      </div>

      <p className="text-gray-600 text-sm">
        A seasoned Designer embedded in your team — ideal for scaling product design, UX overhauls, or launching new features.
      </p>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <span className="text-green-600 font-semibold">Free Trial</span>
        <div>
          <label htmlFor="pro-discovery" className="text-sm text-gray-600 block mb-1">
            Discovery Week
          </label>
          <select
            id="pro-discovery"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            <option>Explore Options</option>
            <option>Start Immediately</option>
            <option>Schedule Next Month</option>
          </select>
        </div>
      </div>

      <ul className="text-sm text-gray-700 list-disc list-inside space-y-1 mt-2">
        <li>Unlimited design & UX strategy</li>
        <li>24hr weekly schedule</li>
        <li>Daily async updates & insights</li>
        <li>2 alignment calls per week</li>
      </ul>

      <div className="mt-4 text-left">
        <div className="text-3xl font-bold text-gray-800">
          $6,999 <span className="text-base font-normal text-gray-500">p/m</span>
        </div>
        <Button size="lg" className="mt-4 flex items-center gap-2 hover:bg-white">
          Book a free call
          <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export { ProPlanCard };
