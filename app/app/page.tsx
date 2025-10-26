'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { TrendingUp, Zap, Shield, BarChart3, ArrowRight, Check } from 'lucide-react';
import { WalletProvider } from '@/components/WalletConnect';
import { Header } from './components/Header';

export default function Home() {
  const router = useRouter();
  return (
    <WalletProvider>
      <div className="min-h-screen bg-white">
        <Header />

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >


              <h1 className="text-6xl md:text-7xl font-extrabold text-black mb-6 leading-tight">
                Maximize Your <span className="text-indigo-600">DeFi Yields</span>
              </h1>

              <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                Auto-compound your earnings, optimize position ranges, and earn up to
                <span className="font-bold text-indigo-600"> 167% APY</span> with intelligent yield strategies on Push Chain.
              </p>

              <div className="flex items-center justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-indigo-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-indigo-600 transition flex items-center gap-2"
                  onClick={() => router.push('/vault')}
                >
                  Start Earning
                  <ArrowRight className="w-5 h-5" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-black px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-200 hover:border-indigo-500 transition"
                  onClick={() => router.push('/docs')}
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>

            {/* Stats Bar */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
              id="stats"
            >
              {[
                { label: 'Total Value Locked', value: '$2.5M', icon: BarChart3 },
                { label: 'Average APY', value: '26.7%', icon: TrendingUp },
                { label: 'Active Positions', value: '1,234', icon: Shield },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex items-center justify-between mb-2">
                    <stat.icon className="w-8 h-8 text-indigo-500" />
                  </div>
                  <div className="text-3xl font-bold text-black mb-1">{stat.value}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-black mb-4">Powerful Features</h2>
              <p className="text-xl text-gray-600">Everything you need to maximize your yields</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: 'Auto-Compounding',
                  description: 'Automatically reinvest your trading fees for exponential growth. Earn up to 69% more with daily compounding.',
                },
                {
                  icon: TrendingUp,
                  title: 'Smart Strategies',
                  description: 'Choose from Conservative, Moderate, or Aggressive strategies to match your risk tolerance.',
                },
                {
                  icon: Shield,
                  title: 'Automated Rebalancing',
                  description: 'Keep your position in range with automatic rebalancing when market conditions change.',
                },
                {
                  icon: BarChart3,
                  title: 'Real-time Analytics',
                  description: 'Track your APY, fees collected, and position performance with detailed dashboards.',
                },
                {
                  icon: Check,
                  title: 'Gas Optimized',
                  description: 'Low gas costs on Push Chain make frequent compounding economical for all position sizes.',
                },
                {
                  icon: Shield,
                  title: 'Secure & Audited',
                  description: 'Built on Push Swap infrastructure with transparent smart contracts on Push Chain.',
                },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-indigo-500 hover:shadow-xl transition group"
                >
                  <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-500 transition">
                    <feature.icon className="w-7 h-7 text-indigo-600 group-hover:text-white transition" />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-black mb-4">How It Works</h2>
              <p className="text-xl text-gray-600">Get started in 3 simple steps</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'Connect & Deposit',
                  description: 'Connect your wallet and deposit your tokens into PushYield vault.',
                },
                {
                  step: '02',
                  title: 'Enable Auto-Compound',
                  description: 'Turn on auto-compounding to automatically reinvest your trading fees.',
                },
                {
                  step: '03',
                  title: 'Earn Passive Yield',
                  description: 'Sit back and watch your position grow with automated optimization.',
                },
              ].map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative"
                >
                  <div className="text-8xl font-bold text-gray-100 absolute -top-8 -left-4 -z-10">
                    {step.step}
                  </div>
                  <div className="bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-indigo-500 transition">
                    <h3 className="text-2xl font-bold text-black mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 bg-indigo-600">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-bold text-white mb-6">
                Ready to Maximize Your Yields?
              </h2>
              <p className="text-xl text-indigo-100 mb-10">
                Join hundreds of users already earning passive income with PushYield
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-indigo-600 px-10 py-5 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition flex items-center gap-2 mx-auto"
                onClick={() => router.push('/vault')}
              >
                Launch App
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 bg-black text-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold">PushYield</span>
                </div>
                <p className="text-gray-400 text-sm">
                  Automated yield optimization for Push Swap on Push Chain.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Product</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><a href="#" className="hover:text-white transition">Features</a></li>
                  <li><a href="#" className="hover:text-white transition">Strategies</a></li>
                  <li><a href="#" className="hover:text-white transition">Analytics</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Resources</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>
                    <button onClick={() => router.push('/docs')} className="hover:text-white transition">
                      Documentation
                    </button>
                  </li>
                  <li>
                    <button onClick={() => router.push('/faucet')} className="hover:text-white transition">
                      Faucet
                    </button>
                  </li>
                  <li><a href="https://donut.push.network/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Explorer</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Community</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><a href="#" className="hover:text-white transition">Twitter</a></li>
                  <li><a href="#" className="hover:text-white transition">Discord</a></li>
                  <li><a href="#" className="hover:text-white transition">Telegram</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
              © 2025 PushYield. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </WalletProvider>
  );
}
