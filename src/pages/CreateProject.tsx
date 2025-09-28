import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Wand2, Play, Download, ChevronRight } from 'lucide-react';
import { useProjectContext } from '../context/ProjectContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';

const CreateProject = () => {
  const navigate = useNavigate();
  const { addProject } = useProjectContext();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    script: '',
    templateId: '',
    selectedAssets: [] as string[]
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const templates = [
    {
      id: 'template-1',
      name: 'Product Demo',
      description: 'Perfect for showcasing products with dynamic animations',
      preview: '/api/placeholder/300/200'
    },
    {
      id: 'template-2',
      name: 'Social Media',
      description: 'Optimized for social platforms with engaging visuals',
      preview: '/api/placeholder/300/200'
    },
    {
      id: 'template-3',
      name: 'Corporate',
      description: 'Professional layout ideal for business presentations',
      preview: '/api/placeholder/300/200'
    },
    {
      id: 'template-4',
      name: 'Educational',
      description: 'Clean design perfect for tutorials and courses',
      preview: '/api/placeholder/300/200'
    }
  ];

  const mediaAssets = [
    { id: 'asset-1', type: 'video', name: 'City Skyline', category: 'urban' },
    { id: 'asset-2', type: 'audio', name: 'Upbeat Corporate', category: 'music' },
    { id: 'asset-3', type: 'image', name: 'Tech Background', category: 'technology' },
    { id: 'asset-4', type: 'video', name: 'Nature Scene', category: 'nature' },
    { id: 'asset-5', type: 'audio', name: 'Ambient Sound', category: 'ambient' },
    { id: 'asset-6', type: 'image', name: 'Office Space', category: 'business' }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTemplateSelect = (templateId: string) => {
    setFormData(prev => ({ ...prev, templateId }));
  };

  const handleAssetToggle = (assetId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedAssets: prev.selectedAssets.includes(assetId)
        ? prev.selectedAssets.filter(id => id !== assetId)
        : [...prev.selectedAssets, assetId]
    }));
  };

  const handleGenerateVideo = async () => {
    setIsGenerating(true);
    
    // Simulate video generation
    setTimeout(() => {
      const newProject = {
        id: `project-${Date.now()}`,
        title: formData.title,
        script: formData.script,
        templateId: formData.templateId,
        selectedAssets: formData.selectedAssets,
        createdAt: new Date().toISOString(),
        exported: true,
        nftMinted: false
      };

      addProject(newProject);
      setIsGenerating(false);
      navigate('/dashboard');
    }, 3000);
  };

  const canProceedToStep2 = formData.title && formData.script;
  const canProceedToStep3 = formData.templateId;
  const canGenerate = formData.selectedAssets.length > 0;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-dark-text mb-2">Create New Project</h1>
          <p className="text-dark-muted">Transform your ideas into professional videos</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-4">
            {[1, 2, 3, 4].map((stepNumber) => (
              <React.Fragment key={stepNumber}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                  stepNumber <= step 
                    ? 'bg-primary-500 text-white' 
                    : 'bg-dark-surface text-dark-muted border border-dark-border'
                }`}>
                  {stepNumber}
                </div>
                {stepNumber < 4 && (
                  <div className={`w-8 h-0.5 transition-all ${
                    stepNumber < step ? 'bg-primary-500' : 'bg-dark-border'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-4xl mx-auto">
          {step === 1 && (
            <Card className="glass-card p-8">
              <div className="flex items-center mb-6">
                <FileText className="w-6 h-6 text-primary-500 mr-3" />
                <h2 className="text-2xl font-semibold text-dark-text">Project Details</h2>
              </div>
              
              <div className="space-y-6">
                <Input
                  label="Project Title"
                  placeholder="Enter your project title"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                />
                
                <Textarea
                  label="Script or Description"
                  placeholder="Describe your video content or paste your script here..."
                  rows={6}
                  value={formData.script}
                  onChange={(e) => handleInputChange('script', e.target.value)}
                />
              </div>

              <div className="flex justify-end mt-8">
                <Button 
                  className="btn-primary text-white"
                  disabled={!canProceedToStep2}
                  onClick={() => setStep(2)}
                >
                  Next: Choose Template
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </Card>
          )}

          {step === 2 && (
            <Card className="glass-card p-8">
              <div className="flex items-center mb-6">
                <Wand2 className="w-6 h-6 text-primary-500 mr-3" />
                <h2 className="text-2xl font-semibold text-dark-text">Select Template</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    className={`cursor-pointer transition-all duration-300 ${
                      formData.templateId === template.id
                        ? 'ring-2 ring-primary-500'
                        : 'hover:ring-1 hover:ring-primary-500/50'
                    }`}
                    onClick={() => handleTemplateSelect(template.id)}
                  >
                    <Card className="glass-card overflow-hidden">
                      <div className="aspect-video bg-gradient-to-br from-primary-500/20 to-accent-500/20 relative">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Play className="w-12 h-12 text-white/80" fill="currentColor" />
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-dark-text mb-2">{template.name}</h3>
                        <p className="text-dark-muted text-sm">{template.description}</p>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button 
                  className="btn-primary text-white"
                  disabled={!canProceedToStep3}
                  onClick={() => setStep(3)}
                >
                  Next: Select Media
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </Card>
          )}

          {step === 3 && (
            <Card className="glass-card p-8">
              <div className="flex items-center mb-6">
                <Play className="w-6 h-6 text-primary-500 mr-3" />
                <h2 className="text-2xl font-semibold text-dark-text">Select Media Assets</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {mediaAssets.map((asset) => (
                  <div
                    key={asset.id}
                    className={`cursor-pointer transition-all duration-300 ${
                      formData.selectedAssets.includes(asset.id)
                        ? 'ring-2 ring-primary-500'
                        : 'hover:ring-1 hover:ring-primary-500/50'
                    }`}
                    onClick={() => handleAssetToggle(asset.id)}
                  >
                    <Card className="glass-card p-4">
                      <div className="aspect-video bg-gradient-to-br from-slate-600 to-slate-700 rounded-md mb-3 relative">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-white/60 text-xs uppercase">{asset.type}</span>
                        </div>
                      </div>
                      <h4 className="font-medium text-dark-text text-sm">{asset.name}</h4>
                      <p className="text-dark-muted text-xs capitalize">{asset.category}</p>
                    </Card>
                  </div>
                ))}
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button 
                  className="btn-primary text-white"
                  disabled={!canGenerate}
                  onClick={() => setStep(4)}
                >
                  Preview & Generate
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </Card>
          )}

          {step === 4 && (
            <Card className="glass-card p-8">
              <div className="flex items-center mb-6">
                <Download className="w-6 h-6 text-primary-500 mr-3" />
                <h2 className="text-2xl font-semibold text-dark-text">Generate Video</h2>
              </div>

              <div className="space-y-6 mb-8">
                <div className="bg-dark-surface rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-dark-text mb-4">Project Summary</h3>
                  <div className="space-y-3 text-sm">
                    <div><span className="text-dark-muted">Title:</span> <span className="text-dark-text">{formData.title}</span></div>
                    <div><span className="text-dark-muted">Template:</span> <span className="text-dark-text">{templates.find(t => t.id === formData.templateId)?.name}</span></div>
                    <div><span className="text-dark-muted">Media Assets:</span> <span className="text-dark-text">{formData.selectedAssets.length} selected</span></div>
                  </div>
                </div>

                <div className="aspect-video bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-lg relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    {isGenerating ? (
                      <div className="text-center">
                        <div className="w-16 h-16 border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-white">Generating your video...</p>
                      </div>
                    ) : (
                      <Play className="w-16 h-16 text-white/80" fill="currentColor" />
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(3)} disabled={isGenerating}>
                  Back
                </Button>
                <Button 
                  className="btn-primary text-white"
                  onClick={handleGenerateVideo}
                  disabled={isGenerating}
                >
                  {isGenerating ? 'Generating...' : 'Generate Video'}
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateProject;