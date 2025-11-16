import React from 'react';

export default function AdditionalSections({ additionalSections }) {
  return (
    <>
      {additionalSections.certifications.length > 0 && (
        <section className='mb-6'>
          <h2 className='text-2xl font-bold text-slate-800 border-b-2 border-slate-300 pb-2 mb-4'>
            Certifications
          </h2>
          <ul className='list-disc list-inside space-y-1 text-slate-700'>
            {additionalSections.certifications.map((cert, index) => (
              <li key={index}>{cert}</li>
            ))}
          </ul>
        </section>
      )}

      {additionalSections.languages.length > 0 && (
        <section className='mb-6'>
          <h2 className='text-2xl font-bold text-slate-800 border-b-2 border-slate-300 pb-2 mb-4'>
            Languages
          </h2>
          <div className='flex flex-wrap gap-3 text-slate-700'>
            {additionalSections.languages.map((lang, index) => (
              <span key={index}>{lang}</span>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className='text-2xl font-bold text-slate-800 border-b-2 border-slate-300 pb-2 mb-4'>
          References
        </h2>
        <p className='text-slate-700'>Available upon request</p>
      </section>
    </>
  );
}
