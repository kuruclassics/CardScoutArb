"use client";

import { useState } from "react";
import { Save, Check } from "lucide-react";
import Header from "@/components/Header";
import type { GradingCompany, UserSettings } from "@/types";
import { GRADING_COSTS, formatCurrency } from "@/lib/arbitrage/calculator";

const DEFAULT_SETTINGS: UserSettings = {
  defaultMinROI: 30,
  defaultMinProfit: 100,
  preferredGradingCompany: "PSA",
  preferredGradingTier: "economy",
};

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    // In production, save to Supabase
    console.log("Saving settings:", settings);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const companies: GradingCompany[] = ["PSA", "BGS", "SGC"];
  const tiers: ("economy" | "regular" | "express")[] = ["economy", "regular", "express"];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
          <p className="text-gray-600">Customize your arbitrage preferences</p>
        </div>

        {/* Settings Form */}
        <div className="space-y-6">
          {/* ROI Thresholds */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              ROI Thresholds
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Set your minimum requirements for &ldquo;Strong Buy&rdquo;
              recommendations
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum ROI Percentage
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={settings.defaultMinROI}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        defaultMinROI: Number(e.target.value),
                      })
                    }
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                  />
                  <span className="w-16 text-right font-semibold text-gray-900">
                    {settings.defaultMinROI}%
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Net Profit
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0"
                    max="500"
                    step="25"
                    value={settings.defaultMinProfit}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        defaultMinProfit: Number(e.target.value),
                      })
                    }
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                  />
                  <span className="w-16 text-right font-semibold text-gray-900">
                    ${settings.defaultMinProfit}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-500 mt-4">
              Cards will be marked as &ldquo;Strong Buy&rdquo; if they meet{" "}
              <strong>either</strong> threshold.
            </p>
          </div>

          {/* Grading Preferences */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Grading Preferences
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Set your default grading company and service tier
            </p>

            <div className="space-y-6">
              {/* Company Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Grading Company
                </label>
                <div className="flex gap-2">
                  {companies.map((company) => (
                    <button
                      key={company}
                      onClick={() =>
                        setSettings({ ...settings, preferredGradingCompany: company })
                      }
                      className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm transition-colors ${
                        settings.preferredGradingCompany === company
                          ? "bg-primary-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {company}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tier Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Service Tier
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {tiers.map((tier) => {
                    const tierData =
                      GRADING_COSTS[settings.preferredGradingCompany][tier];
                    return (
                      <button
                        key={tier}
                        onClick={() =>
                          setSettings({ ...settings, preferredGradingTier: tier })
                        }
                        className={`py-3 px-3 rounded-lg border-2 transition-colors ${
                          settings.preferredGradingTier === tier
                            ? "border-primary-600 bg-primary-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <span className="block font-medium text-gray-900 capitalize">
                          {tier}
                        </span>
                        <span className="block text-lg font-bold text-primary-600">
                          {formatCurrency(tierData.cost)}
                        </span>
                        <span className="block text-xs text-gray-500">
                          {tierData.turnaround}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Account Section (Placeholder) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Account</h2>
            <p className="text-sm text-gray-500 mb-6">
              Sign in to sync your watchlist and settings across devices
            </p>

            <button className="w-full py-3 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
              Sign in with Email
            </button>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className={`w-full py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
              isSaved
                ? "bg-green-600 text-white"
                : "bg-primary-600 text-white hover:bg-primary-700"
            }`}
          >
            {isSaved ? (
              <>
                <Check className="w-5 h-5" />
                Saved!
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                Save Settings
              </>
            )}
          </button>
        </div>
      </main>
    </div>
  );
}
