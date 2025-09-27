import { useState, useEffect } from 'react';

const BASE = "/mass_artsandscience";

export default function CourseRegulation() {
    const [activeTab, setActiveTab] = useState('UG');
    const [isMobile, setIsMobile] = useState(false);

    // Detect screen size to switch behavior
    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        handleResize(); // Initial check
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const pdfPath = activeTab === 'UG' 
        ? `${BASE}/arts_images/pdf/CourseRegulation/syllabusug.pdf`
        : `${BASE}/arts_images/pdf/CourseRegulation/syllabuspg.pdf`;

    const handleMobileView = () => {
        if (isMobile) {
            window.open(pdfPath, '_blank');
        }
    };

    return (
        <div className="p-4 md:p-8 max-w-6xl mx-auto bg-white rounded-lg shadow-md">

        <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
            <h1 className="text-4xl font-bold text-center">Course Regulations</h1>
        </div>

            {/* Tabs Section */}
            <div className="flex justify-center gap-4 mb-4">
                <button
                    id="ug-btn"
                    name="regulation-btn"
                    type="button"
                    className={`w-28 py-2 rounded-md ${
                        activeTab === 'UG' ? 'bg-[#0B2E33] text-white' : 'bg-[#B8E3E9]'
                    }`}
                    onClick={() => {
                        setActiveTab('UG');
                        handleMobileView();
                    }}
                >
                    UG Regulation
                </button>

                <button
                    id="pg-btn"
                    name="regulation-btn"
                    type="button"
                    className={`w-28 py-2 rounded-md ${
                        activeTab === 'PG' ? 'bg-[#0B2E33] text-white' : 'bg-[#B8E3E9]'
                    }`}
                    onClick={() => {
                        setActiveTab('PG');
                        handleMobileView();
                    }}
                >
                    PG Regulation
                </button>
            </div>

            {/* PDF Viewer for Large Screens */}
            {!isMobile && (
                <iframe
                    src={pdfPath}
                    width="100%"
                    height="500px"
                    title={`${activeTab} Regulation`}
                    className="border rounded-md"
                />
            )}
        </div>
    );
}
