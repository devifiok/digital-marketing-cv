import React from 'react';

export default function PersonalStatement({ statement }) {
  return (
    <section className='mb-8'>
      <h2 className='text-2xl font-bold text-slate-800 border-b-2 border-slate-300 pb-2 mb-4'>
        Personal Statement
      </h2>
      <p className='text-slate-700 leading-relaxed'>{statement}</p>
    </section>
  );
}
