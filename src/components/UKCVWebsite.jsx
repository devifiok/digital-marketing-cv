import React, { useState } from 'react';
import { Download } from 'lucide-react';
import CVHeader from './CvHeader';
import PersonalStatement from './PersonalStatement';
import Experience from './Experience';
import Education from './Education';
import Skills from './Skills';
import AdditionalSections from './AdditionalSections';
import { cvData as initialCvData } from '../data';
import '../index.css';

export default function UKCVWebsite() {
  // CV data is imported from data.js
  const [cvData] = useState(initialCvData);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4'>
      <div className='max-w-4xl mx-auto'>
        {/* Print Button - Hidden when printing */}
        <div className='mb-6 print:hidden flex justify-end'>
          <button
            onClick={handlePrint}
            className='flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md'
          >
            <Download size={20} />
            Download / Print CV
          </button>
        </div>

        {/* CV Container */}
        <div className='bg-white shadow-2xl print:shadow-none'>
          <CVHeader personalInfo={cvData.personalInfo} />

          {/* Main Content */}
          <div className='p-8'>
            <PersonalStatement statement={cvData.personalStatement} />
            <Skills skills={cvData.skills} />
            <Experience experience={cvData.experience} />
            <Education education={cvData.education} />
            <AdditionalSections
              additionalSections={cvData.additionalSections}
            />
          </div>
        </div>

        {/* Footer Note - Hidden when printing */}
        <div className='mt-6 text-center text-sm text-slate-600 print:hidden'>
          <p>This page is developed and designed by Ifiok ❤️.</p>
        </div>
      </div>

      <style jsx>{`
        @media print {
          body {
            background: white;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
          .print\\:bg-slate-800 {
            background-color: #1e293b !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  );
}
