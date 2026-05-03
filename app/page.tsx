"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-yellow-50">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-yellow-400 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <span className="text-2xl font-bold text-gray-800">
              Agentica <span className="text-orange-500">by Shyam</span>
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-600 hover:text-orange-500 transition-colors">
              Features
            </a>
            <a href="#services" className="text-gray-600 hover:text-orange-500 transition-colors">
              Services
            </a>
            <a href="#about" className="text-gray-600 hover:text-orange-500 transition-colors">
              About
            </a>
            <a href="#contact" className="text-gray-600 hover:text-orange-500 transition-colors">
              Contact
            </a>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full font-medium transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6">
              Build Powerful{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-400">
                AI Agents
              </span>{" "}
              for Your Business
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Transform your operations with intelligent, autonomous AI agents that work 24/7 to automate tasks, enhance productivity, and drive growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105">
                Start Building Today
              </button>
              <button className="border-2 border-orange-500 text-orange-500 hover:bg-orange-50 px-8 py-4 rounded-full font-semibold text-lg transition-colors">
                Watch Demo
              </button>
            </div>
          </div>
          <div className="lg:w-1/2 mt-12 lg:mt-0">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-yellow-300 rounded-3xl blur-3xl opacity-30"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-orange-100">
                <div className="flex items-center space-x-2 mb-6">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-orange-500">🤖</span>
                    </div>
                    <div className="bg-gray-50 rounded-2xl rounded-tl-none p-4">
                      <p className="text-gray-700">Analyzing customer data...</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 justify-end">
                    <div className="bg-orange-500 rounded-2xl rounded-tr-none p-4 max-w-xs">
                      <p className="text-white">I&apos;ve identified 3 key opportunities for automation!</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-orange-500">🤖</span>
                    </div>
                    <div className="bg-gray-50 rounded-2xl rounded-tl-none p-4">
                      <p className="text-gray-700">Implementing workflow automation...</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Why Choose <span className="text-orange-500">Agentica</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our AI agents are designed to seamlessly integrate with your existing workflows and deliver measurable results.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-orange-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-yellow-400 rounded-xl flex items-center justify-center mb-6">
              <span className="text-white text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Lightning Fast</h3>
            <p className="text-gray-600">
              Our agents process information in milliseconds, enabling real-time decision making and instant responses.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-orange-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-yellow-400 rounded-xl flex items-center justify-center mb-6">
              <span className="text-white text-2xl">🔒</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Enterprise Security</h3>
            <p className="text-gray-600">
              Bank-grade encryption and compliance with industry standards ensure your data remains protected at all times.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-orange-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-yellow-400 rounded-xl flex items-center justify-center mb-6">
              <span className="text-white text-2xl">🎯</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Custom Solutions</h3>
            <p className="text-gray-600">
              Tailored AI agents designed specifically for your business needs and industry requirements.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-orange-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-yellow-400 rounded-xl flex items-center justify-center mb-6">
              <span className="text-white text-2xl">📊</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Analytics Dashboard</h3>
            <p className="text-gray-600">
              Comprehensive insights and real-time monitoring to track agent performance and ROI.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-orange-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-yellow-400 rounded-xl flex items-center justify-center mb-6">
              <span className="text-white text-2xl">🔄</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Seamless Integration</h3>
            <p className="text-gray-600">
              Connect with your favorite tools and platforms through our extensive API ecosystem.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-orange-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-yellow-400 rounded-xl flex items-center justify-center mb-6">
              <span className="text-white text-2xl">💬</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">24/7 Support</h3>
            <p className="text-gray-600">
              Round-the-clock assistance from our expert team to ensure your agents run smoothly.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-gradient-to-br from-orange-500 to-orange-600 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Services</h2>
            <p className="text-xl text-orange-100 max-w-2xl mx-auto">
              Comprehensive AI solutions tailored to transform your business operations.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-4">Customer Support Agents</h3>
              <p className="text-orange-100 mb-4">
                Intelligent chatbots that handle customer inquiries, resolve issues, and escalate when needed.
              </p>
              <ul className="space-y-2 text-orange-100">
                <li className="flex items-center"><span className="mr-2">✓</span> 24/7 Availability</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Multi-language Support</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Sentiment Analysis</li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-4">Data Analysis Agents</h3>
              <p className="text-orange-100 mb-4">
                Automated insights and pattern recognition from your business data.
              </p>
              <ul className="space-y-2 text-orange-100">
                <li className="flex items-center"><span className="mr-2">✓</span> Real-time Processing</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Predictive Analytics</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Custom Reports</li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-4">Workflow Automation</h3>
              <p className="text-orange-100 mb-4">
                Streamline repetitive tasks and free your team for strategic work.
              </p>
              <ul className="space-y-2 text-orange-100">
                <li className="flex items-center"><span className="mr-2">✓</span> Task Scheduling</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Process Optimization</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Error Reduction</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl blur-3xl opacity-20"></div>
              <div className="relative bg-gradient-to-br from-orange-100 to-yellow-50 rounded-3xl p-12">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                    <div className="text-4xl font-bold text-orange-500 mb-2">500+</div>
                    <div className="text-gray-600">Agents Deployed</div>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                    <div className="text-4xl font-bold text-orange-500 mb-2">98%</div>
                    <div className="text-gray-600">Client Satisfaction</div>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                    <div className="text-4xl font-bold text-orange-500 mb-2">24/7</div>
                    <div className="text-gray-600">Support Available</div>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                    <div className="text-4xl font-bold text-orange-500 mb-2">50+</div>
                    <div className="text-gray-600">Industries Served</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              About <span className="text-orange-500">Agentica by Shyam</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Founded with a vision to democratize AI technology, Agentica by Shyam has been at the forefront of AI agent development. We believe that every business, regardless of size, deserves access to intelligent automation.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Our team of AI experts, data scientists, and business strategists work together to create solutions that not only meet but exceed expectations. We&apos;re committed to innovation, quality, and your success.
            </p>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition-colors">
              Learn More About Us
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gradient-to-br from-orange-50 to-yellow-50 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Get In Touch</h2>
              <p className="text-xl text-gray-600">
                Ready to transform your business with AI? Let&apos;s talk!
              </p>
            </div>
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Company</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                    placeholder="Your company name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all resize-none"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-[1.02]"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-yellow-400 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">A</span>
                </div>
                <span className="text-xl font-bold">Agentica</span>
              </div>
              <p className="text-gray-400">
                Empowering businesses with intelligent AI agents.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-orange-400 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">API</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-orange-400 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                  <span>𝕏</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                  <span>in</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                  <span>▶</span>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Agentica by Shyam. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
