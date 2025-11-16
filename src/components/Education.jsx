import React from 'react';

export default function Education({ education }) {
  return (
    <section className='mb-8'>
      <h2 className='text-2xl font-bold text-slate-800 border-b-2 border-slate-300 pb-2 mb-4'>
        Education
      </h2>
      {education.map((edu, index) => (
        <div key={index} className='mb-4 last:mb-0'>
          <div className='flex justify-between items-start'>
            <div>
              <h3 className='text-lg font-semibold text-slate-800'>
                {edu.degree}
              </h3>
              <p className='text-slate-600'>
                {edu.institution} - {edu.location}
              </p>
              <p className='text-slate-700'>{edu.details}</p>
            </div>
            <span className='text-sm text-slate-500 font-medium whitespace-nowrap ml-4'>
              {edu.period}
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}
