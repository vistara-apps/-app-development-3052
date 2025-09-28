import React from 'react';
import { Play, Zap, Github, Twitter, Discord } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="glass-card border-t border-dark-border mt-20">
      <div className="max-w-screen-xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Play className="w-8 h-8 text-primary-500" fill="currentColor" />
                <Zap className="absolute -top-1 -right-1 w-4 h-4 text-accent-500" />
              </div>
              <span className="text-xl font-bold gradient-text">BlockVideo</span>
            </div>
            <p className="text-dark-muted text-sm">
              Empowering creators with decentralized video creation and on-chain IP ownership.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-dark-text font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-dark-muted">
              <li><a href="#" className="hover:text-primary-500 transition-colors">Video Generator</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Media Library</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">NFT Minting</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Smart Contracts</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-dark-text font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-dark-muted">
              <li><a href="#" className="hover:text-primary-500 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Tutorials</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-dark-text font-semibold mb-4">Community</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-dark-muted hover:text-primary-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-dark-muted hover:text-primary-500 transition-colors">
                <Discord className="w-5 h-5" />
              </a>
              <a href="#" className="text-dark-muted hover:text-primary-500 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-dark-border mt-8 pt-8 text-center text-sm text-dark-muted">
          <p>&copy; 2024 BlockVideo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;