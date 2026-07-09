import { Image, FileImage, Film, Type, Layout, Eye, Download, Link2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { PageHeader } from '../components/ui/PageHeader';
import { mediaAssets } from '../data/dummyData';

const typeIcons: Record<string, typeof Image> = {
  Logos: Image,
  Templates: Layout,
  'Publication Materials': FileImage,
  Captions: Type,
  Photos: FileImage,
  Videos: Film,
};

const typeColors: Record<string, string> = {
  Logos: 'from-navy-700 to-navy-900',
  Templates: 'from-blue-600 to-blue-800',
  'Publication Materials': 'from-gold-500 to-gold-600',
  Captions: 'from-gray-500 to-gray-700',
  Photos: 'from-emerald-600 to-emerald-800',
  Videos: 'from-purple-600 to-purple-800',
};

export function MediaRepository() {
  const types = [...new Set(mediaAssets.map((a) => a.type))];

  return (
    <div>
      <PageHeader
        title="Media and Branding Repository"
        description="Official USC logos, templates, publication materials, and media assets."
      />

      <div className="flex flex-wrap gap-2 mb-6">
        {types.map((type) => {
          const count = mediaAssets.filter((a) => a.type === type).length;
          return (
            <span key={type} className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs font-medium text-navy-800">
              {type} ({count})
            </span>
          );
        })}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {mediaAssets.map((asset, i) => {
          const Icon = typeIcons[asset.type] || Image;
          const gradient = typeColors[asset.type] || 'from-navy-600 to-navy-800';
          return (
            <Card key={i} className="!p-0 overflow-hidden">
              <div className={`h-32 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                <Icon className="w-12 h-12 text-white/30" />
              </div>
              <div className="p-4">
                <div className="text-xs text-gold-600 font-medium mb-1">{asset.type}</div>
                <h3 className="text-sm font-bold text-navy-900">{asset.name}</h3>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                  <span>{asset.format}</span>
                  <span>•</span>
                  <span>{asset.size}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">Updated {asset.updated}</p>
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 bg-navy-800 text-white text-xs font-medium rounded hover:bg-navy-700">
                    <Eye className="w-3 h-3" />
                    View
                  </button>
                  <button className="flex items-center justify-center gap-1.5 px-2 py-1.5 border border-gray-200 text-gray-600 text-xs font-medium rounded hover:bg-gray-50">
                    <Download className="w-3 h-3" />
                  </button>
                  <button className="flex items-center justify-center gap-1.5 px-2 py-1.5 border border-gray-200 text-gray-600 text-xs font-medium rounded hover:bg-gray-50">
                    <Link2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
