import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Video, FileText, Coins, TrendingUp, Play, Edit, Trash2 } from 'lucide-react';
import { useProjectContext } from '../context/ProjectContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Dashboard = () => {
  const { projects, deleteProject } = useProjectContext();

  const stats = [
    { label: "Total Projects", value: projects.length, icon: <Video className="w-6 h-6" />, color: "text-primary-500" },
    { label: "Videos Exported", value: projects.filter(p => p.exported).length, icon: <Play className="w-6 h-6" />, color: "text-green-500" },
    { label: "NFTs Minted", value: projects.filter(p => p.nftMinted).length, icon: <Coins className="w-6 h-6" />, color: "text-accent-500" },
    { label: "Revenue", value: "$1,250", icon: <TrendingUp className="w-6 h-6" />, color: "text-yellow-500" }
  ];

  const handleDeleteProject = (projectId: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      deleteProject(projectId);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-dark-text mb-2">Dashboard</h1>
            <p className="text-dark-muted">Manage your video projects and track your success</p>
          </div>
          <Link to="/create">
            <Button className="btn-primary text-white">
              <Plus className="w-5 h-5 mr-2" />
              New Project
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="glass-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-dark-muted text-sm mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-dark-text">{stat.value}</p>
                </div>
                <div className={`${stat.color}`}>
                  {stat.icon}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Projects Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-dark-text">Recent Projects</h2>
            <Link to="/create" className="text-primary-500 hover:text-primary-400 text-sm font-medium">
              View all projects
            </Link>
          </div>

          {projects.length === 0 ? (
            <Card className="glass-card p-12 text-center">
              <FileText className="w-16 h-16 text-dark-muted mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark-text mb-2">No projects yet</h3>
              <p className="text-dark-muted mb-6">Create your first video project to get started</p>
              <Link to="/create">
                <Button className="btn-primary text-white">
                  <Plus className="w-5 h-5 mr-2" />
                  Create Project
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Card key={project.id} className="glass-card overflow-hidden hover:border-primary-500/50 transition-all duration-300">
                  <div className="aspect-video bg-gradient-to-br from-primary-500/20 to-accent-500/20 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Play className="w-12 h-12 text-white/80" fill="currentColor" />
                    </div>
                    {project.nftMinted && (
                      <div className="absolute top-2 right-2 bg-accent-500 text-white text-xs px-2 py-1 rounded-full">
                        NFT
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-dark-text mb-2">{project.title}</h3>
                    <p className="text-dark-muted text-sm mb-4 line-clamp-2">{project.script}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-dark-muted">
                        {new Date(project.createdAt).toLocaleDateString()}
                      </span>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm" className="text-dark-muted hover:text-primary-500">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-dark-muted hover:text-red-500"
                          onClick={() => handleDeleteProject(project.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                        {!project.nftMinted && project.exported && (
                          <Link to={`/mint/${project.id}`}>
                            <Button size="sm" className="btn-secondary text-white">
                              Mint NFT
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="glass-card p-6 text-center hover:border-primary-500/50 transition-all duration-300">
            <div className="w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Plus className="w-6 h-6 text-primary-500" />
            </div>
            <h3 className="text-lg font-semibold text-dark-text mb-2">Create Video</h3>
            <p className="text-dark-muted text-sm mb-4">Start a new video project with our AI-powered tools</p>
            <Link to="/create">
              <Button variant="outline" className="border-dark-border text-dark-text hover:border-primary-500">
                Get Started
              </Button>
            </Link>
          </Card>

          <Card className="glass-card p-6 text-center hover:border-primary-500/50 transition-all duration-300">
            <div className="w-12 h-12 bg-accent-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Play className="w-6 h-6 text-accent-500" />
            </div>
            <h3 className="text-lg font-semibold text-dark-text mb-2">Media Library</h3>
            <p className="text-dark-muted text-sm mb-4">Browse thousands of royalty-free assets</p>
            <Link to="/library">
              <Button variant="outline" className="border-dark-border text-dark-text hover:border-primary-500">
                Explore
              </Button>
            </Link>
          </Card>

          <Card className="glass-card p-6 text-center hover:border-primary-500/50 transition-all duration-300">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Coins className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="text-lg font-semibold text-dark-text mb-2">Mint NFTs</h3>
            <p className="text-dark-muted text-sm mb-4">Secure your video rights on the blockchain</p>
            <Button variant="outline" className="border-dark-border text-dark-text hover:border-primary-500">
              Learn More
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;