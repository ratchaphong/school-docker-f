"use client";

import { useEffect, useState } from "react";

interface EnvInfo {
  NODE_ENV: string;
  NEXT_PUBLIC_APP_NAME: string;
  NEXT_PUBLIC_API_URL: string;
  NEXT_PUBLIC_ENV: string;
  BUILD_TIME: string;
  // ENV_FILE: string;
}

export default function EnvironmentInfo() {
  const [envInfo, setEnvInfo] = useState<EnvInfo | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Get environment info from window object (production) or create from env vars
    if (typeof window !== "undefined") {
      const windowEnvInfo = (window as Window & { __ENV_INFO__?: EnvInfo })
        .__ENV_INFO__;
      if (windowEnvInfo) {
        setEnvInfo(windowEnvInfo);
      } else {
        // Fallback for development
        setEnvInfo({
          NODE_ENV: process.env.NODE_ENV || "unknown",
          NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME || "unknown",
          NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || "unknown",
          NEXT_PUBLIC_ENV: process.env.NEXT_PUBLIC_ENV || "unknown",
          BUILD_TIME: new Date().toISOString(),
          // ENV_FILE:
          //   process.env.NODE_ENV === "development"
          //     ? ".env.development"
          //     : ".env.production",
        });
      }
    }
  }, []);

  if (!envInfo) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Toggle button */}
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium shadow-lg"
      >
        {isVisible ? "🔽" : "🌍"} ENV
      </button>

      {/* Environment info panel */}
      {isVisible && (
        <div className="absolute bottom-12 right-0 bg-white border border-gray-200 rounded-lg shadow-xl p-4 min-w-80">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            🌍 Environment Info
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Environment:</span>
              <span
                className={`font-medium ${
                  envInfo.NODE_ENV === "development"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {envInfo.NODE_ENV}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">App Name:</span>
              <span className="font-medium">
                {envInfo.NEXT_PUBLIC_APP_NAME}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">API URL:</span>
              <span className="font-medium text-blue-600">
                {envInfo.NEXT_PUBLIC_API_URL}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">ENV:</span>
              <span className="font-medium">{envInfo.NEXT_PUBLIC_ENV}</span>
            </div>
            {/* <div className="flex justify-between">
              <span className="text-gray-600">Config File:</span>
              <span className="font-medium text-purple-600">
                {envInfo.ENV_FILE}
              </span>
            </div> */}
            <div className="flex justify-between">
              <span className="text-gray-600">Build Time:</span>
              <span className="font-medium text-gray-500 text-xs">
                {new Date(envInfo.BUILD_TIME).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
