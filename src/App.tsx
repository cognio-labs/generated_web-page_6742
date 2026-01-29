import React from 'react';
import { ArrowRight, CheckCircle, Lightbulb, Rocket, Star } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
    <div className="p-3 bg-indigo-100 rounded-full mb-4">
      <Icon className="w-8 h-8 text-indigo-600" />
    </div>
    <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const TestimonialCard = ({ quote, name, title, avatar }) => (
  <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col items-center text-center">
    <img src={avatar} alt={name} className="w-16 h-16 rounded-full mb-4 object-cover" />
    <p className="text-gray-700 italic mb-4">"{quote}"</p>
    <h4 className="font-semibold text-gray-900">{name}</h4>
    <p className="text-sm text-gray-500">{title}</p>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-indigo-600">YourBrand</a>
          <div className="hidden md:flex space-x-6">
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Features</a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Pricing</a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Testimonials</a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Contact</a>
          </div>
          <button className="bg-indigo-600 text-white px-5 py-2 rounded-md hover:bg-indigo-700 transition-colors hidden md:block">
            Get Started
          </button>
          <button className="md:hidden text-gray-600 hover:text-indigo-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Unlock Your Potential with Our Amazing Product
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto opacity-90">
            The ultimate solution designed to streamline your workflow, boost productivity, and achieve your goals faster than ever before.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg">
              Start Free Trial
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white hover:text-indigo-600 transition-colors shadow-lg">
              Learn More <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">Powerful Features for Your Success</h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Discover how our product can transform the way you work and help you achieve outstanding results.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={Rocket}
              title="Blazing Fast Performance"
              description="Experience unparalleled speed and efficiency with our optimized platform, designed for peak performance."
            />
            <FeatureCard
              icon={Lightbulb}
              title="Intuitive User Interface"
              description="Enjoy a seamless and user-friendly experience with our beautifully designed and easy-to-navigate interface."
            />
            <FeatureCard
              icon={CheckCircle}
              title="Robust Security"
              description="Your data is safe with us. We employ industry-leading security measures to protect your information."
            />
            <FeatureCard
              icon={Star}
              title="24/7 Premium Support"
              description="Our dedicated support team is always here to help you with any questions or issues, day or night."
            />
            <FeatureCard
              icon={Lightbulb}
              title="Smart Automation"
              description="Automate repetitive tasks and free up your time to focus on what truly matters with intelligent workflows."
            />
            <FeatureCard
              icon={Rocket}
              title="Scalable Solutions"
              description="Grow without limits. Our product scales with your needs, from small teams to large enterprises."
            />
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-indigo-700 text-white py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Join thousands of satisfied customers who are already transforming their businesses with our product.
          </p>
          <button className="bg-white text-indigo-700 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg">
            Sign Up Now
          </button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">What Our Customers Say</h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Hear directly from the people who love using our product every day.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TestimonialCard
              quote="This product has revolutionized our team's productivity. The intuitive interface and powerful features are a game-changer!"
              name="Jane Doe"
              title="CEO, Tech Solutions"
              avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29329?auto=format&fit=crop&w=128&h=128&q=80"
            />
            <TestimonialCard
              quote="I can't imagine working without it now. The support is fantastic, and the results speak for themselves. Highly recommended!"
              name="John Smith"
              title="Lead Developer, Innovate Corp"
              avatar="https://images.unsplash.com/photo-1535713875002-d1d0cfdfeeab?auto=format&fit=crop&w=128&h=128&q=80"
            />
            <TestimonialCard
              quote="From setup to daily use, everything is incredibly smooth. It's truly helped us scale our operations efficiently."
              name="Emily White"
              title="Marketing Director, Growth Agency"
              avatar="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=128&h=128&q=80"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4 text-center md:text-left grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">YourBrand</h3>
            <p className="text-gray-400">Simplifying your work, empowering your success.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Integrations</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-500">
          &copy; {new Date().getFullYear()} YourBrand. All rights reserved.
        </div>
      </footer>
    </div>
  );
}