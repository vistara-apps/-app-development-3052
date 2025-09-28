import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Shield, Zap, Coins, ChevronRight, Star, Users, Award } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const LandingPage = () => {
  const features = [
    {
      icon: <Zap className="w-8 h-8 text-accent-500" />,
      title: "Automated Video Generation",
      description: "Turn scripts into professional videos with AI-powered automation and customizable templates."
    },
    {
      icon: <Play className="w-8 h-8 text-primary-500" />,
      title: "Royalty-Free Media Library",
      description: "Access thousands of high-quality video clips, images, and audio tracks licensed for commercial use."
    },
    {
      icon: <Shield className="w-8 h-8 text-green-500" />,
      title: "On-Chain IP Protection",
      description: "Secure your video rights with blockchain-verified NFTs and immutable ownership proof."
    },
    {
      icon: <Coins className="w-8 h-8 text-yellow-500" />,
      title: "Smart Contract Licensing",
      description: "Automate licensing and royalty payments with transparent smart contract technology."
    }
  ];

  const stats = [
    { label: "Videos Created", value: "50K+", icon: <Play className="w-6 h-6" /> },
    { label: "Creators", value: "2.5K+", icon: <Users className="w-6 h-6" /> },
    { label: "NFTs Minted", value: "15K+", icon: <Award className="w-6 h-6" /> },
    { label: "Revenue Generated", value: "$2M+", icon: <Coins className="w-6 h-6" /> }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-accent-500/20 blur-3xl" />
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>
        
        <div className="relative max-w-screen-xl mx-auto px-4 text-center">
          <div className="animate-slide-up">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-dark-text mb-6">
              Create, Mint, & Own
              <br />
              <span className="gradient-text">Blockchain Videos</span>
            </h1>
            <p className="text-xl sm:text-2xl text-dark-muted mb-8 max-w-3xl mx-auto">
              A platform empowering creators to generate videos effortlessly with royalty-free media, 
              while securing IP rights on-chain via NFTs and automated smart contracts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/create">
                <Button size="lg" className="btn-primary text-white px-8 py-4">
                  Start Creating
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="outline" size="lg" className="border-dark-border text-dark-text hover:border-primary-500 px-8 py-4">
                  View Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-dark-border">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-dark-surface rounded-lg mx-auto mb-4 text-primary-500">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-dark-text mb-2">{stat.value}</div>
                <div className="text-dark-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-dark-text mb-6">
              Everything you need to create and protect your content
            </h2>
            <p className="text-xl text-dark-muted max-w-3xl mx-auto">
              From automated video generation to blockchain-secured IP rights, 
              BlockVideo provides all the tools creators need in one platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="glass-card p-8 hover:border-primary-500/50 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-dark-text mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-dark-muted leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-screen-xl mx-auto px-4 text-center">
          <Card className="glass-card p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-text mb-6">
              Ready to revolutionize your video creation?
            </h2>
            <p className="text-xl text-dark-muted mb-8">
              Join thousands of creators who are already using BlockVideo to create, 
              protect, and monetize their content on the blockchain.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/create">
                <Button size="lg" className="btn-primary text-white px-8 py-4">
                  Get Started Free
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="border-dark-border text-dark-text hover:border-primary-500 px-8 py-4">
                Learn More
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;