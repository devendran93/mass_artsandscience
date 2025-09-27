import { FaFilePdf, FaEye, FaArrowDown } from 'react-icons/fa';

const BASE = "/mass_artsandscience";  // for path of pdf

const files = [
    { name: 'Information Brochure', path: '/arts_images/pdf/application/brochure.pdf' },
    { name: 'UG Application', path: '/arts_images/pdf/application/arts&science ug.pdf' },
    { name: 'PG Application', path: '/arts_images/pdf/application/arts&science pg.pdf' },
    { name: 'Transport Application', path: '/arts_images/pdf/application/transport.pdf' },
    { name: 'Academic Calendar', path: '/arts_images/pdf/application/academic_calendar.pdf' },
    { name: 'Scholarship Form', path: '/arts_images/pdf/application/scholarship.pdf' },
    { name: 'Scholarship Renewal Form', path: '/arts_images/pdf/application/scholarship_renewal.pdf' },
    { name: 'UG Regulation', path: '/arts_images/pdf/application/syllabusug.pdf' },
    { name: 'PG Regulation', path: '/arts_images/pdf/application/syllabuspg.pdf' }
];

export default function ApplicationDownloads() {
    return (
        <div className="p-4 md:p-8 max-w-4xl mx-auto bg-white rounded-lg shadow-md">

        <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
            <h1 className="text-4xl font-bold text-center">Application Downloads</h1>
        </div>

            <ul className="space-y-3 border border-gray-800">
                {files.map((file, index) => (
                    <li
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-100 rounded-md shadow-sm"
                    >
                        {/* PDF Icon + File Name */}
                        <div className="flex items-center gap-2">
                            <FaFilePdf className="text-red-500 text-2xl" />
                            <span className="font-medium">{file.name}</span>
                        </div>

                        {/* Action Icons */}
                        <div className="flex gap-4">
                            {/* Eye Icon (View PDF) */}
                            <a
                                href={`${BASE}${file.path}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="View PDF"

                            >
                                <FaEye className="text-blue-500 text-2xl cursor-pointer" />
                            </a>

                            {/* Arrow Down Icon (Download PDF) */}
                            <a
                                href={file.path}
                                download
                                title="Download PDF"
                            >
                                <FaArrowDown className="text-green-500 text-2xl cursor-pointer" />
                            </a>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
