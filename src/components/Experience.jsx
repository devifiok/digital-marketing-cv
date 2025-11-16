import React from 'react';

export default function Experience({ experience }) {
  return (
    <section className='mb-8'>
      <h2 className='text-2xl font-bold text-slate-800 border-b-2 border-slate-300 pb-2 mb-4'>
        Professional Experience
      </h2>
      {experience.map((job, index) => (
        <div key={index} className='mb-6 last:mb-0'>
          <div className='flex justify-between items-start mb-2'>
            <div>
              <h3 className='text-xl font-semibold text-slate-800'>
                {job.title}
              </h3>
              <p className='text-lg text-slate-600'>
                {job.company} - {job.location}
              </p>
            </div>
            <span className='text-sm text-slate-500 font-medium whitespace-nowrap ml-4'>
              {job.period}
            </span>
          </div>
          <ul className='list-disc list-inside space-y-1 text-slate-700'>
            {job.responsibilities.map((resp, idx) => (
              <li key={idx} className='leading-relaxed'>
                {resp}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
