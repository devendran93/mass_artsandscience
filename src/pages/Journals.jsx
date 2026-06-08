import React, { useState, useEffect } from "react";
import { BookOpen, Search, X, ChevronRight, Users, Bookmark, Calendar, FileText } from 'lucide-react';


  const BASEURL = import.meta.env.BASE_URL;

  const Journals = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedJournal, setSelectedJournal] = useState(null);
    
    // Sample journal data
  const [journals, setJournals] = useState([]);

  useEffect(() => {
    fetch(
      "https://opensheet.elk.sh/1BXrSqKaHetqjaFRjNOOSM8-zWomNcNMl6A1RywWeYw8/journals"
    )
      .then((res) => res.json())
      .then((data) => {
        const formatted = [...data]
          .reverse()
          .map((item, index) => ({
            id: item.id || index + 1,
            title: item.title || "",
            date: item.date || "",
            abstract: item.abstract || "",
            fullContent: item.fullContent || "",
            publisher: item.publisher || "",
            volume: item.volume || "",
            issue: item.issue || "",
            images: item.images
              ? item.images.split(",").map((img) => img.trim())
              : [],
            authors: item.authors
              ? item.authors
                  .split(",")
                  .map((name) => ({
                    name: name.trim(),
                  }))
              : [],
          }));

        setJournals(formatted);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const filteredJournals = journals.filter(journal =>
    journal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    journal.abstract.toLowerCase().includes(searchQuery.toLowerCase()) ||
    journal.authors.some(author => author.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const closeModal = () => {
    setSelectedJournal(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Research Journals</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our collection of academic publications and research findings
          </p>
        </div>

        {/* Search */}
        <div className="flex justify-center mb-10">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="text-gray-400 w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="Search journals by title, author, or keywords..."
              className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 placeholder-gray-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Journals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredJournals.length > 0 ? (
            filteredJournals.map((journal) => (
              <div 
                key={journal.id} 
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group"
                onClick={() => setSelectedJournal(journal)}
              >
                {journal.images?.[0] && (
                  <div className="h-56 overflow-hidden relative">
                    <img 
                      src={`${BASEURL}/images/journals/${journal.images[0]}`}
                      alt={journal.title} 
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center text-sm text-blue-600 mb-2">
                    <BookOpen className="w-4 h-4 mr-1" />
                    <span>{journal.publisher}</span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{journal.title}</h2>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{new Date(journal.date).toLocaleDateString()}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-700 mb-4">
                    <Users className="w-4 h-4 mr-1" />
                    <span className="line-clamp-1">
                      {journal.authors.map(a => a.name).join(', ')}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">{journal.abstract}</p>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                      Vol. {journal.volume}, Iss. {journal.issue}
                    </div>
                    <button className="text-blue-600 hover:text-blue-800 flex items-center">
                      View details <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-16">
              <div className="mx-auto w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-medium text-gray-700 mb-2">No journals found</h3>
              <p className="text-gray-500 max-w-md mx-auto">
                Try adjusting your search query or browse our full collection
              </p>
            </div>
          )}
        </div>

        {/* Journal Detail Modal */}
        {selectedJournal && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="p-6">
                {/* Modal Header */}
                <div className="flex justify-between items-start mb-6 pb-4 border-b border-gray-200">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">{selectedJournal.title}</h2>
                    <div className="flex items-center text-blue-600 mt-2">
                      <BookOpen className="w-5 h-5 mr-2" />
                      <span className="font-medium">{selectedJournal.publisher}</span>
                    </div>
                  </div>
                  <button 
                    onClick={closeModal}
                    className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column */}
                  <div className="lg:col-span-2">
                    {/* Main Image */}
                    {selectedJournal.images?.[0] && (
                      <div className="rounded-xl overflow-hidden mb-6">
                        <img 
                          src={`${BASEURL}/images/journals/${selectedJournal.images[0]}`}
                          alt={selectedJournal.title}
                          className="w-full h-auto max-h-96 object-contain"
                        />
                      </div>
                    )}

                    {/* Abstract */}
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <FileText className="w-5 h-5 mr-2 text-blue-600" />
                        Abstract
                      </h3>
                      <p className="text-gray-700 leading-relaxed">{selectedJournal.abstract}</p>
                    </div>

                    {/* Full Content */}
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold text-gray-800 mb-4">Research Content</h3>
                      <div className="prose max-w-none text-gray-700">
                        {selectedJournal.fullContent}
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-6">
                    {/* Publication Details */}
                    <div className="bg-gray-50 rounded-xl p-5">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Publication Details</h3>
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm text-gray-500">Publication Date</p>
                          <p className="text-gray-800">
                            {new Date(selectedJournal.date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Volume/Issue</p>
                          <p className="text-gray-800">Volume {selectedJournal.volume}, Issue {selectedJournal.issue}</p>
                        </div>
                      </div>
                    </div>

                    {/* Authors */}
                    <div className="bg-gray-50 rounded-xl p-5">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                        <Users className="w-5 h-5 mr-2 text-blue-600" />
                        Authors
                      </h3>
                      <div className="space-y-3">
                        {selectedJournal.authors.map((author, index) => (
                          <div key={index} className="flex items-center">
                            <span className="text-gray-800">{author.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Journals;