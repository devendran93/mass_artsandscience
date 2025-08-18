import { useState } from 'react';
import { BookOpen, Search, X, ChevronRight, Users, Bookmark, Calendar, FileText } from 'lucide-react';

const BASE = "/mass_artsandscience2";

const Journals = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJournal, setSelectedJournal] = useState(null);
  
  // Sample journal data
  const journals = [
    {
      id: 5,
      title: 'NEW TEACHING METHODOLOGIES',
      date: '2025-07-19',
      authors: [
        { name: 'Mr. A. Thamaraiselvan' },
      ],
      abstract: '',
      fullContent: '',
      images: [
        '/arts_images/journals/Thamaraiselvan1.jpg',
      ],
      publisher: 'INSTITUTIONS INNOVATION COUNCIL',
      volume: '',
      issue: '',
    },
    {
      id: 4,
      title: 'CUSTOMER SATISFACTION AND EMPIRICAL EVIDENCE FROM TRAVEL AND TOURISM INDUSTRY',
      date: '2025-04-15',
      authors: [
        { name: 'Mrs. R. Revathi' },
        { name: 'Mr. E. Abinash' },
        { name: 'Mr. M. Akash' }
      ],
      abstract: 'This paper examines or provides a theoretical perspective on “travel and tourism management system” that is used to automate all process of the travel and tourism, which deals with creation, booking and confirmation of user details. As travel and tourism became an essential part of our lives in recent world, so it is required to organize things in a way that everything should be available at one place, so a framework for understanding and creating knowledge about travel and tourism is presented. Travel and tourism management system is used to book a tour from anywhere in the world by a single dynamic website which will help the user to know about all the places and tour details in a single website. This paper focuses on insights of tourism, research, objective and emerging themes and issues. It also presents a roadmap for research activity of travel and tourism management system. Keywords: Automate, Booking, Confirmation, Dynamic. The aim of this paper is to explore the influence of training and development on employee’s performance through different dimensions. Moreover, this study proposes a model in the area of human resource development to be used for testing and improving the performance of employees in the Indian travel and tourism sector. An integrated model was developed highlighting the relationship between the training and development and employee performance. Using the sample of 146 employees, structural equation modelling (SEM) was employed to validate the hypothesized relationship by evaluating the responses of employees working in the Indian travel agencies. The findings of this study demonstrate a strong relationship between training and development and employee performance in the travel industry and also can be used by managers and HR professionals for organizing exclusive training programs for improving employees performance based on the dimensions used in this paper. The present study provides an empirical and theoretical explanation of different dimensions associated with training and development and employee performance, especially in the Indian tourism industry.',
      fullContent: 'Travel and Tourism management system is used to book a tour from anywhere in the world by a single dynamic website which will help the user to know all about the places and tour details in a single website. The admin can add packages to the website from a certain travel agents and hotels through create a tour page. Then the users can sign in and book each package, then it can be confirmed by the admin in their manage booking page. The user can see the confirmation in my booking page. It is a easiest platform for all travellers which can be easily booked and know all the details. Tour Management system is a dynamic website for tourism business. It is dynamic and responsive web design. It is also called travel technology solution for agencies & tour operation. Nearly Everyone goes on a vacation, for this ‘a Tourism management system’ would play a vital role in planning the perfect trip. The tourism management system allows the user of the system access all the details such as location, events, etc. The main purpose is to help tourism companies to manage customer and hotels etc. The system can also be used for both professional and business trips. In other words, in line with the increase in the demand for tourist services, a distinct offer of services has gradually developed, whose volume and structures imposed the organization and continuous improvement of an economic and organizational program able to guide the services provided by tourists. According to the steps, a tourist travels from the permanent residence to the destination and back, e.g. there is a complex of activities designed to meet the various consumption needs. Tours & Travel Management System is an web application which will help in maintaining the operations performed related to sight-seeing and travelling. Most of the people in this world like to travel from one place to another no matter whether it is a small or large distance. Some people like to travel by train, flight, bus or by any other means of transport. The tours & travel management system application is designed for the travel agency in which there is an option of doing the railway or air ticket reservation in order to reach the intended destination. The tours & travel management system application is one of the applications that will help the customers to book the air ticket or the railway tickets through this application of the travel agency. Booking of tickets will be done with a great ease and without any difficulty. This will be one of the interesting projects that one can work on and implement in real time world. The user interface must be simple and easy to understand.',
      images: [
        '/arts_images/journals/revathi1.jpg',
      ],
      publisher: 'IAPQR Transactions',
      volume: '50',
      issue: '01',
    },
    {
      id: 3,
      title: 'A STUDY ON HOURS AND TRAVEL MANAGEMENT SYSTEM',
      date: '2025-04-15',
      authors: [
        { name: 'Mr. A. Thamaraiselvan' },
      ],
      abstract: '',
      fullContent: '',
      images: [
        '/arts_images/journals/Thamaraiselvan3.jpg',
      ],
      publisher: 'IAPQR Transactions',
      volume: '50',
      issue: '01',
    },
    {
      id: 2,
      title: 'EFFICIENT APPROXIMATE QUERY PROCESSING IN PEER-TO-PEER NETWORKS',
      date: '2023-03-03',
      authors: [
        { name: 'Mrs. R. Vithishkumar' },
      ],
      abstract: '',
      fullContent: '',
      images: [
        '/arts_images/journals/vithishkumar1.jpg',
      ],
      publisher: 'INTERNATIONAL JOURNAL OF CREATIVE RESEARCH THOUGHTS',
      volume: '13',
      issue: '03',
    },
    {
      id: 1,
      title: 'A Mechanism Design Approach to Resource Allocation and Optimization in Cloud Computing Using Containers',
      date: '2023-03-03',
      authors: [
        { name: 'Mr. A. Thamaraiselvan' },
      ],
      abstract: '',
      fullContent: '',
      images: [
        '/arts_images/journals/Thamaraiselvan2.jpg',
      ],
      publisher: 'IAPQR Transactions',
      volume: '13',
      issue: '03',
    },
    // Add more journals as needed
  ];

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
                      src={`${BASE}${journal.images[0]}`} 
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
                          src={`${BASE}${selectedJournal.images[0]}`}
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