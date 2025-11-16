import React from 'react';

export default function Skills({ skills }) {
  return (
    <section className='mb-8'>
      <h2 className='text-2xl font-bold text-slate-800 border-b-2 border-slate-300 pb-2 mb-4'>
        Key Skills
      </h2>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <div>
          <h3 className='font-semibold text-slate-700 mb-2'>
            Technical Skills
          </h3>
          <div className='flex flex-wrap gap-2'>
            {skills.technical.map((skill, index) => (
              <span
                key={index}
                className='bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm'
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className='font-semibold text-slate-700 mb-2'>Soft Skills</h3>
          <div className='flex flex-wrap gap-2'>
            {skills.soft.map((skill, index) => (
              <span
                key={index}
                className='bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm'
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
