import React, { useState } from 'react';
import { Search, Filter, Play, Download, Heart, Tag } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';

const MediaLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'business', name: 'Business' },
    { id: 'technology', name: 'Technology' },
    { id: 'nature', name: 'Nature' },
    { id: 'urban', name: 'Urban' },
    { id: 'lifestyle', name: 'Lifestyle' },
    { id: 'abstract', name: 'Abstract' }
  ];

  const types = [
    { id: 'all', name: 'All Types' },
    { id: 'video', name: 'Videos' },
    { id: 'image', name: 'Images' },
    { id: 'audio', name: 'Audio' }
  ];

  const mediaAssets = [
    {
      id: 'asset-1',
      name: 'City Skyline Timelapse',
      type: 'video',
      category: 'urban',
      duration: '0:15',
      tags: ['cityscape', 'timelapse', 'modern'],
      likes: 234,
      downloads: 1240
    },
    {
      id: 'asset-2',
      name: 'Corporate Background Music',
      type: 'audio',
      category: 'business',
      duration: '2:30',
      tags: ['corporate', 'upbeat', 'professional'],
      likes: 189,
      downloads: 890
    },
    {
      id: 'asset-3',
      name: 'Tech Innovation',
      type: 'image',
      category: 'technology',
      duration: null,
      tags: ['innovation', 'digital', 'future'],
      likes: 156,
      downloads: 567
    },
    {
      id: 'asset-4',
      name: 'Forest Waterfall',
      type: 'video',
      category: 'nature',
      duration: '0:20',
      tags: ['nature', 'peaceful', 'water'],
      likes: 298,
      downloads: 1450
    },
    {
      id: 'asset-5',
      name: 'Ambient Workspace',
      type: 'audio',
      category: 'lifestyle',
      duration: '3:45',
      tags: ['ambient', 'calm', 'focus'],
      likes: 167,
      downloads: 723
    },
    {
      id: 'asset-6',
      name: 'Abstract Geometry',
      type: 'image',
      category: 'abstract',
      duration: null,
      tags: ['geometric', 'colorful', 'modern'],
      likes: 134,
      downloads: 456
    },
    {
      id: 'asset-7',
      name: 'Office Collaboration',
      type: 'video',
      category: 'business',
      duration: '0:12',
      tags: ['teamwork', 'office', 'meeting'],
      likes: 201,
      downloads: 987
    },
    {
      id: 'asset-8',
      name: 'Digital Transformation',
      type: 'image',
      category: 'technology',
      duration: null,
      tags: ['digital', 'transformation', 'data'],
      likes: 178,
      downloads: 654
    }
  ];

  const filteredAssets = mediaAssets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || asset.category === selectedCategory;
    const matchesType = selectedType === 'all' || asset.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play className="w-4 h-4" />;
      case 'audio':
        return <span className="w-4 h-4 flex items-center justify-center text-xs">♪</span>;
      case 'image':
        return <span className="w-4 h-4 flex items-center justify-center text-xs">🖼</span>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-dark-text mb-2">Media Library</h1>
          <p className="text-dark-muted">Thousands of royalty-free assets for your projects</p>
        </div>

        {/* Filters */}
        <Card className="glass-card p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-muted w-5 h-5" />
                <Input
                  placeholder="Search assets, tags, or categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="w-full lg:w-48">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 bg-dark-surface border border-dark-border rounded-md text-dark-text focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div className="w-full lg:w-48">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 bg-dark-surface border border-dark-border rounded-md text-dark-text focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {types.map(type => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Results */}
        <div className="mb-6">
          <p className="text-dark-muted">
            Showing {filteredAssets.length} of {mediaAssets.length} assets
          </p>
        </div>

        {/* Asset Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAssets.map((asset) => (
            <Card key={asset.id} className="glass-card overflow-hidden hover:border-primary-500/50 transition-all duration-300">
              {/* Asset Preview */}
              <div className="aspect-video bg-gradient-to-br from-slate-600 to-slate-700 relative group">
                <div className="absolute inset-0 flex items-center justify-center">
                  {getTypeIcon(asset.type)}
                </div>
                
                {/* Type Badge */}
                <div className="absolute top-2 left-2 bg-dark-surface/80 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-dark-text">
                  {asset.type}
                </div>

                {/* Duration Badge */}
                {asset.duration && (
                  <div className="absolute top-2 right-2 bg-dark-surface/80 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-dark-text">
                    {asset.duration}
                  </div>
                )}

                {/* Hover Actions */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
                  <Button size="sm" className="btn-primary text-white">
                    <Play className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Asset Info */}
              <div className="p-4">
                <h3 className="font-semibold text-dark-text mb-2 line-clamp-1">{asset.name}</h3>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {asset.tags.slice(0, 3).map((tag) => (
                    <span 
                      key={tag}
                      className="inline-flex items-center px-2 py-1 bg-dark-surface rounded-full text-xs text-dark-muted"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-dark-muted">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center">
                      <Heart className="w-4 h-4 mr-1" />
                      {asset.likes}
                    </div>
                    <div className="flex items-center">
                      <Download className="w-4 h-4 mr-1" />
                      {asset.downloads}
                    </div>
                  </div>
                  <Button size="sm" className="btn-secondary text-white">
                    Use
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredAssets.length === 0 && (
          <Card className="glass-card p-12 text-center">
            <Search className="w-16 h-16 text-dark-muted mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-dark-text mb-2">No assets found</h3>
            <p className="text-dark-muted">Try adjusting your search terms or filters</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MediaLibrary;