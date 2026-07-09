import { Search, Upload, Filter, FileText, Download } from 'lucide-react';
import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { PageHeader } from '../components/ui/PageHeader';
import { documents, documentCategories } from '../data/dummyData';

export function DocumentRepository() {
  const [category, setCategory] = useState('All Categories');
  const [search, setSearch] = useState('');

  const filtered = documents.filter((d) => {
    const matchCat = category === 'All Categories' || d.category === category;
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div>
      <PageHeader
        title="Official Document Repository"
        description="Centralized storage for resolutions, bills, minutes, reports, and official USC documents."
        action={
          <button className="flex items-center gap-2 px-4 py-2 bg-gold-500 text-navy-900 text-sm font-semibold rounded-lg hover:bg-gold-400 transition-colors">
            <Upload className="w-4 h-4" />
            Upload Document
          </button>
        }
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {documentCategories.slice(1).map((cat) => {
          const count = documents.filter((d) => d.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`p-3 rounded-lg border text-left transition-colors ${
                category === cat ? 'border-gold-500 bg-gold-500/10' : 'border-gray-200 bg-white hover:border-navy-300'
              }`}
            >
              <FileText className="w-4 h-4 text-navy-600 mb-1" />
              <div className="text-xs font-medium text-navy-900 truncate">{cat}</div>
              <div className="text-xs text-gray-500">{count} files</div>
            </button>
          );
        })}
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy-500/20 focus:border-navy-500"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-navy-500/20"
          >
            {documentCategories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            More Filters
          </button>
        </div>

        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Document Name</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Category</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Date Uploaded</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Uploader</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Access Level</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-navy-500 shrink-0" />
                      <span className="font-medium text-navy-900">{d.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2"><Badge>{d.category}</Badge></td>
                  <td className="py-3 px-2 text-gray-600">{d.date}</td>
                  <td className="py-3 px-2 text-gray-600">{d.uploader}</td>
                  <td className="py-3 px-2 text-gray-600">{d.access}</td>
                  <td className="py-3 px-2">
                    <button className="p-1.5 text-gray-400 hover:text-navy-700 rounded">
                      <Download className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
