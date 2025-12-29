"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const CATALOG_FOLDER = "/catalog";
const CATALOGS = [
  {
    id: "architectural-colors",
    name: "Architectural Colors",
    filename: "Architectural Colors 2.pdf",
    description: "Complete range of architectural powder coating colors for building facades and structures.",
    category: "Architectural"
  },
  {
    id: "automotive",
    name: "Automotive Catalog",
    filename: "Automotive Catalog .pdf",
    description: "Specialized powder coating solutions for automotive applications and vehicle finishes.",
    category: "Automotive"
  },
  {
    id: "ral-catalog",
    name: "RAL Color Catalog",
    filename: "RAL Catalog 2.pdf",
    description: "Standard RAL color matching system for precise color specifications and matching.",
    category: "RAL Colors"
  },
  {
    id: "special-effects",
    name: "Special Effects",
    filename: "special effects 2.pdf",
    description: "Unique and innovative powder coating effects including textures, metallics, and finishes.",
    category: "Special Effects"
  },
  {
    id: "wood-finish",
    name: "Wood Finish Powder Coating",
    filename: "Wood Finish Powder Coating .pdf",
    description: "Wood grain and wood-like finishes using powder coating technology.",
    category: "Wood Effects"
  }
];

export default function CatalogsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["All", ...new Set(CATALOGS.map(catalog => catalog.category))];

  const filteredCatalogs = CATALOGS.filter(catalog => {
    const matchesCategory = selectedCategory === "All" || catalog.category === selectedCategory;
    const matchesSearch = catalog.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         catalog.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 0v12h8V4H6z" clipRule="evenodd" />
              </svg>
              Product Catalogs
            </div>
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent mb-6">
              Coatech Coatings
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Discover our comprehensive range of powder coating solutions, colors, and finishes. 
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

        {/* Search and Filter */}
        <div className="mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6">
            <div className="flex flex-col lg:flex-row gap-4 items-center">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search catalogs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-200 placeholder-gray-500"
                />
              </div>

              {/* Category Filter */}
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="appearance-none bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-200 cursor-pointer"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-white/30">
            <svg className="w-4 h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium text-gray-700">
              {filteredCatalogs.length} catalog{filteredCatalogs.length !== 1 ? 's' : ''} found
              {selectedCategory !== "All" && ` in ${selectedCategory}`}
              {searchTerm && ` matching "${searchTerm}"`}
            </span>
          </div>
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCatalogs.map((catalog, index) => (
            <div 
              key={catalog.id} 
              className="transform transition-all duration-300 hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CatalogCard catalog={catalog} />
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredCatalogs.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-12 max-w-md mx-auto">
              <div className="text-gray-400 mb-6">
                <svg className="mx-auto h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">No catalogs found</h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search terms or category filter to find what you're looking for.
              </p>
              <button 
                onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Clear filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CatalogCard({ catalog }) {
  const [thumbnail, setThumbnail] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  
  useEffect(() => {
    const generateThumbnail = async () => {
      try {
        setIsLoading(true);
        const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf");
        const response = await fetch(`${CATALOG_FOLDER}/${catalog.filename}`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch PDF: ${response.status}`);
        }
        
        const arrayBuffer = await response.arrayBuffer();
        
        
        const loadingTask = pdfjsLib.getDocument({ 
          data: arrayBuffer, 
          disableWorker: true,
          cMapUrl: "https://unpkg.com/pdfjs-dist@3.11.174/cmaps/",
          cMapPacked: true
        });
        
        const pdf = await loadingTask.promise;
        
        
        const page = await pdf.getPage(1);
        
        
        const viewport = page.getViewport({ scale: 1 });
        const maxWidth = 300;
        const maxHeight = 400;
        const scale = Math.min(maxWidth / viewport.width, maxHeight / viewport.height, 0.4);
        
        const scaledViewport = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(scaledViewport.width);
        canvas.height = Math.floor(scaledViewport.height);
        const ctx = canvas.getContext("2d", { alpha: false });
        
        
        await page.render({ 
          canvasContext: ctx, 
          viewport: scaledViewport 
        }).promise;
        
        
        const thumbnailDataUrl = canvas.toDataURL("image/jpeg", 0.85);
        setThumbnail(thumbnailDataUrl);
        
        
        pdf.destroy();
        
      } catch (error) {
        console.error("Failed to generate thumbnail for", catalog.filename, ":", error);
        
        
        const canvas = document.createElement("canvas");
        canvas.width = 300;
        canvas.height = 400;
        const ctx = canvas.getContext("2d");
        
        
        ctx.fillStyle = "#f3f4f6";
        ctx.fillRect(0, 0, 300, 400);
        
        
        ctx.strokeStyle = "#d1d5db";
        ctx.lineWidth = 2;
        ctx.strokeRect(1, 1, 298, 398);
        
        
        ctx.fillStyle = "#6b7280";
        ctx.font = "bold 48px Arial";
        ctx.textAlign = "center";
        ctx.fillText("PDF", 150, 200);
        
        
        ctx.font = "14px Arial";
        ctx.fillText(catalog.name, 150, 250);
        
        setThumbnail(canvas.toDataURL("image/jpeg", 0.8));
      } finally {
        setIsLoading(false);
      }
    };

    generateThumbnail();
  }, [catalog.filename, catalog.name]);

  return (
    <div className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-white/20 hover:border-blue-200/50 hover:-translate-y-2">
      {/* Thumbnail */}
      <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
        {isLoading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
            <div className="relative">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200"></div>
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent absolute top-0 left-0"></div>
            </div>
            <span className="text-sm text-blue-600 font-medium mt-4">Generating preview...</span>
          </div>
        ) : thumbnail ? (
          <img
            src={"/images/"+catalog.filename.replace(".pdf", ".png")}
            alt={`${catalog.name} thumbnail - First page preview`}
            className="w-full h-full object-contain bg-white group-hover:scale-105 transition-transform duration-500"
            title={`${catalog.name} - First page preview`}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="bg-white rounded-full p-4 shadow-lg mb-4">
              <svg className="h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-sm text-gray-500 font-medium">Preview unavailable</span>
          </div>
        )}
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
            {catalog.category}
          </span>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex gap-2">
              <Link
                href={`/catalog?file=${encodeURIComponent(`${CATALOG_FOLDER}/${catalog.filename}`)}`}
                className="flex-1 bg-white/90 backdrop-blur-sm text-gray-900 text-center py-2 px-4 rounded-lg hover:bg-white transition-colors duration-200 text-sm font-semibold shadow-lg"
              >
                <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                View
              </Link>
              <a
                href={`${CATALOG_FOLDER}/${catalog.filename}`}
                download
                className="bg-white/90 backdrop-blur-sm text-gray-900 py-2 px-4 rounded-lg hover:bg-white transition-colors duration-200 shadow-lg"
                title="Download PDF"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
          {catalog.name}
        </h3>
        <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed">
          {catalog.description}
        </p>
        
        {/* Actions - Hidden on hover, shown in overlay */}
        {/* <div className="flex gap-3 group-hover:hidden">
          <Link
            href={`/catalog?file=${encodeURIComponent(`${CATALOG_FOLDER}/${catalog.filename}`)}`}
            className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center py-3 px-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 text-sm font-semibold shadow-lg hover:shadow-xl"
          >
            <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            View Catalog
          </Link>
          <a
            href={`${CATALOG_FOLDER}/${catalog.filename}`}
            download
            className="bg-gray-100 text-gray-700 py-3 px-4 rounded-xl hover:bg-gray-200 transition-colors duration-200 shadow-lg hover:shadow-xl"
            title="Download PDF"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </a>
        </div> */}
      </div>
    </div>
  );
}
