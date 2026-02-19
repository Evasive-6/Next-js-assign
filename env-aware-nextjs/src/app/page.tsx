import Image from "next/image";
import { EnvironmentInfo, EnvironmentAlert } from "@/components/EnvironmentInfo";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-black">
      <main className="flex-1 w-full max-w-4xl mx-auto py-16 px-6">
        {/* Header */}
        <div className="mb-12">
          <Image
            className="dark:invert mb-6"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
          <h1 className="text-4xl font-bold text-black dark:text-white mb-4">
            Environment-Aware Builds
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Multi-environment deployment with secure secrets management
          </p>
        </div>

        {/* Environment Alert */}
        <EnvironmentAlert />

        {/* Environment Info */}
        <EnvironmentInfo />

        {/* Setup Guide */}
        <section className="my-12">
          <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
            🚀 Quick Start
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-3">Build Development</h3>
              <code className="text-sm bg-black text-green-400 p-3 rounded block overflow-x-auto">
                npm run build:dev
              </code>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-3">Build Staging</h3>
              <code className="text-sm bg-black text-yellow-400 p-3 rounded block overflow-x-auto">
                npm run build:staging
              </code>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-3">Build Production</h3>
              <code className="text-sm bg-black text-red-400 p-3 rounded block overflow-x-auto">
                npm run build:prod
              </code>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="my-12">
          <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
            ✨ Key Features
          </h2>
          <ul className="space-y-4 text-gray-700 dark:text-gray-300">
            <li className="flex items-start">
              <span className="text-green-500 mr-3">✓</span>
              <div>
                <strong>Environment-Specific Build Scripts</strong>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Load different configurations for development, staging, and production
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-3">✓</span>
              <div>
                <strong>Secure Secrets Management</strong>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Server-only secrets never exposed to the browser
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-3">✓</span>
              <div>
                <strong>Type-Safe Configuration</strong>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  TypeScript ensures all required variables are provided
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-3">✓</span>
              <div>
                <strong>GitHub Secrets Integration Ready</strong>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  CI/CD workflows can inject secrets from GitHub Secrets, AWS, or Azure
                </p>
              </div>
            </li>
          </ul>
        </section>

        {/* Environment Files */}
        <section className="my-12">
          <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
            📁 Environment Files
          </h2>
          <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              The following files are tracked in git:
            </p>
            <ul className="space-y-2 text-sm font-mono">
              <li className="text-green-600 dark:text-green-400">.env.example ✓ (tracked)</li>
              <li className="text-red-600 dark:text-red-400">.env.development ✗ (ignored)</li>
              <li className="text-red-600 dark:text-red-400">.env.staging ✗ (ignored)</li>
              <li className="text-red-600 dark:text-red-400">.env.production ✗ (ignored)</li>
            </ul>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-4">
              All .env files are in .gitignore to prevent committing secrets
            </p>
          </div>
        </section>

        {/* Secrets Management */}
        <section className="my-12">
          <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
            🔐 Secrets Management
          </h2>
          <div className="space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-300 dark:border-blue-700 p-4 rounded">
              <p className="font-bold text-blue-900 dark:text-blue-100 mb-2">GitHub Secrets</p>
              <p className="text-sm text-blue-800 dark:text-blue-200">
                Add secrets in Settings → Secrets and Variables → Actions, then reference in CI/CD workflows
              </p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-300 dark:border-purple-700 p-4 rounded">
              <p className="font-bold text-purple-900 dark:text-purple-100 mb-2">AWS Parameter Store</p>
              <p className="text-sm text-purple-800 dark:text-purple-200">
                Store secrets in AWS Systems Manager Parameter Store and inject during CI/CD
              </p>
            </div>
            <div className="bg-cyan-50 dark:bg-cyan-900/20 border border-cyan-300 dark:border-cyan-700 p-4 rounded">
              <p className="font-bold text-cyan-900 dark:text-cyan-100 mb-2">Azure Key Vault</p>
              <p className="text-sm text-cyan-800 dark:text-cyan-200">
                Use Azure Key Vault for production secret management and CI/CD integration
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-gray-600 dark:text-gray-400">
          <p className="text-sm">
            Learn more about{" "}
            <a
              href="https://nextjs.org/docs/basic-features/environment-variables"
              className="text-blue-600 dark:text-blue-400 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Next.js Environment Variables
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}
