import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Shield, Coins, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
import { useProjectContext } from '../context/ProjectContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';

const NFTMinting = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { projects, updateProject } = useProjectContext();
  const { createSession } = usePaymentContext();
  
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [nftData, setNftData] = useState({
    title: '',
    description: '',
    royaltyRate: '5',
    licensingTerms: '',
    price: '0.01'
  });

  const project = projects.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-screen-xl mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-dark-text mb-4">Project not found</h1>
          <Button onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const handleInputChange = (field: string, value: string) => {
    setNftData(prev => ({ ...prev, [field]: value }));
  };

  const handleMintNFT = async () => {
    try {
      setIsProcessing(true);
      
      // Create payment session for minting fee
      await createSession();
      
      // Simulate NFT minting process
      setTimeout(() => {
        // Update project to mark as NFT minted
        updateProject(project.id, { nftMinted: true });
        setStep(3); // Success step
        setIsProcessing(false);
      }, 2000);
      
    } catch (error) {
      console.error('Minting failed:', error);
      setIsProcessing(false);
      alert('Failed to mint NFT. Please try again.');
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-dark-text mb-2">Mint NFT</h1>
          <p className="text-dark-muted">Secure your video rights on the blockchain</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((stepNumber) => (
              <React.Fragment key={stepNumber}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                  stepNumber <= step 
                    ? 'bg-primary-500 text-white' 
                    : 'bg-dark-surface text-dark-muted border border-dark-border'
                }`}>
                  {stepNumber === 3 && step === 3 ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    stepNumber
                  )}
                </div>
                {stepNumber < 3 && (
                  <div className={`w-8 h-0.5 transition-all ${
                    stepNumber < step ? 'bg-primary-500' : 'bg-dark-border'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Step Content */}
        {step === 1 && (
          <Card className="glass-card p-8">
            <div className="flex items-center mb-6">
              <Shield className="w-6 h-6 text-primary-500 mr-3" />
              <h2 className="text-2xl font-semibold text-dark-text">NFT Metadata</h2>
            </div>

            {/* Project Preview */}
            <div className="bg-dark-surface rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-dark-text mb-4">Project: {project.title}</h3>
              <div className="aspect-video bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-lg relative mb-4">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Shield className="w-12 h-12 text-white/80 mx-auto mb-2" />
                    <p className="text-white/60 text-sm">Video Preview</p>
                  </div>
                </div>
              </div>
              <p className="text-dark-muted text-sm">{project.script}</p>
            </div>

            <div className="space-y-6">
              <Input
                label="NFT Title"
                placeholder="Enter a title for your NFT"
                value={nftData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
              />
              
              <Textarea
                label="Description"
                placeholder="Describe your video and its rights..."
                rows={4}
                value={nftData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Royalty Rate (%)"
                  type="number"
                  min="0"
                  max="50"
                  placeholder="5"
                  value={nftData.royaltyRate}
                  onChange={(e) => handleInputChange('royaltyRate', e.target.value)}
                />
                
                <Input
                  label="Initial Price (ETH)"
                  type="number"
                  step="0.001"
                  placeholder="0.01"
                  value={nftData.price}
                  onChange={(e) => handleInputChange('price', e.target.value)}
                />
              </div>

              <Textarea
                label="Licensing Terms"
                placeholder="Define how others can use your content..."
                rows={3}
                value={nftData.licensingTerms}
                onChange={(e) => handleInputChange('licensingTerms', e.target.value)}
              />
            </div>

            <div className="flex justify-end mt-8">
              <Button 
                className="btn-primary text-white"
                disabled={!nftData.title || !nftData.description}
                onClick={() => setStep(2)}
              >
                Review & Mint
              </Button>
            </div>
          </Card>
        )}

        {step === 2 && (
          <Card className="glass-card p-8">
            <div className="flex items-center mb-6">
              <Coins className="w-6 h-6 text-primary-500 mr-3" />
              <h2 className="text-2xl font-semibold text-dark-text">Review & Confirm</h2>
            </div>

            {/* NFT Summary */}
            <div className="space-y-6 mb-8">
              <div className="bg-dark-surface rounded-lg p-6">
                <h3 className="text-lg font-semibold text-dark-text mb-4">NFT Details</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-dark-muted">Title:</span>
                    <span className="text-dark-text">{nftData.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-muted">Royalty Rate:</span>
                    <span className="text-dark-text">{nftData.royaltyRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-muted">Initial Price:</span>
                    <span className="text-dark-text">{nftData.price} ETH</span>
                  </div>
                </div>
              </div>

              {/* Cost Breakdown */}
              <div className="bg-dark-surface rounded-lg p-6">
                <h3 className="text-lg font-semibold text-dark-text mb-4">Cost Breakdown</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-dark-muted">Minting Fee:</span>
                    <span className="text-dark-text">$0.001</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-muted">Platform Fee:</span>
                    <span className="text-dark-text">$0.001</span>
                  </div>
                  <div className="border-t border-dark-border pt-2 mt-2">
                    <div className="flex justify-between font-semibold">
                      <span className="text-dark-text">Total:</span>
                      <span className="text-dark-text">$0.002</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Warning */}
              <div className="flex items-start space-x-3 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-yellow-500 font-medium mb-1">Important</p>
                  <p className="text-dark-muted">
                    Once minted, this NFT will provide immutable proof of ownership for your video. 
                    Make sure all details are correct before proceeding.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back to Edit
              </Button>
              <Button 
                className="btn-primary text-white"
                onClick={handleMintNFT}
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : 'Mint NFT'}
              </Button>
            </div>
          </Card>
        )}

        {step === 3 && (
          <Card className="glass-card p-8 text-center">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            
            <h2 className="text-2xl font-semibold text-dark-text mb-4">NFT Successfully Minted!</h2>
            <p className="text-dark-muted mb-8">
              Your video rights are now secured on the blockchain. You can view and manage 
              your NFT from your dashboard or on OpenSea.
            </p>

            <div className="bg-dark-surface rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-dark-text mb-4">NFT Information</h3>
              <div className="space-y-2 text-sm text-left">
                <div className="flex justify-between">
                  <span className="text-dark-muted">Token ID:</span>
                  <span className="text-dark-text">#12345</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dark-muted">Contract:</span>
                  <span className="text-dark-text">0x1234...5678</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dark-muted">Network:</span>
                  <span className="text-dark-text">Base</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-primary text-white">
                <ExternalLink className="w-5 h-5 mr-2" />
                View on OpenSea
              </Button>
              <Button variant="outline" onClick={() => navigate('/dashboard')}>
                Back to Dashboard
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default NFTMinting;