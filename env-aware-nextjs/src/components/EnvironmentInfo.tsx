'use client';

import { clientEnv } from '@/lib/client-env';

export function EnvironmentInfo() {
  const bgColor = {
    development: 'bg-blue-100 border-blue-300 text-blue-900',
    staging: 'bg-yellow-100 border-yellow-300 text-yellow-900',
    production: 'bg-red-100 border-red-300 text-red-900',
  }[clientEnv.environment as keyof typeof bgColor];

  return (
    <div className={`p-6 border-2 rounded-lg ${bgColor} my-8`}>
      <h2 className="text-lg font-semibold mb-4">📊 Environment Information</h2>
      <div className="space-y-2">
        <div>
          <span className="font-semibold">Application:</span> {clientEnv.appName}
        </div>
        <div>
          <span className="font-semibold">Environment:</span> 
          <span className="ml-2 px-3 py-1 bg-white bg-opacity-50 rounded font-mono">
            {clientEnv.environment.toUpperCase()}
          </span>
        </div>
        <div>
          <span className="font-semibold">API URL:</span> 
          <span className="ml-2 px-3 py-1 bg-white bg-opacity-50 rounded font-mono text-sm">
            {clientEnv.apiUrl}
          </span>
        </div>
      </div>
    </div>
  );
}

export function EnvironmentAlert() {
  if (clientEnv.environment === 'production') {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
        <p className="font-semibold text-red-700">⚠️ Production Environment</p>
        <p className="text-red-600 text-sm">
          You are currently viewing the PRODUCTION environment. Be careful with any data modifications.
        </p>
      </div>
    );
  }

  if (clientEnv.environment === 'staging') {
    return (
      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6">
        <p className="font-semibold text-yellow-700">⚠️ Staging Environment</p>
        <p className="text-yellow-600 text-sm">
          This is a staging environment for testing deployments before production.
        </p>
      </div>
    );
  }

  if (clientEnv.environment === 'development') {
    return (
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
        <p className="font-semibold text-blue-700">✨ Development Environment</p>
        <p className="text-blue-600 text-sm">
          You are running in development mode. All features are available for testing.
        </p>
      </div>
    );
  }

  return null;
}
