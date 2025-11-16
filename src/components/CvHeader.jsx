import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

export default function CVHeader({ personalInfo }) {
  return (
    <div className='bg-gradient-to-r from-slate-800 to-slate-700 text-white p-8 print:bg-slate-800'>
      <h1 className='text-4xl font-bold mb-2'>{personalInfo.name}</h1>
      <p className='text-xl text-slate-200 mb-4'>{personalInfo.title}</p>

      <div className='flex flex-wrap gap-4 text-sm'>
        <div className='flex items-center gap-2'>
          <Mail size={16} />
          <span>{personalInfo.email}</span>
        </div>
        <div className='flex items-center gap-2'>
          <Phone size={16} />
          <span>{personalInfo.phone}</span>
        </div>
        <div className='flex items-center gap-2'>
          <MapPin size={16} />
          <span>{personalInfo.location}</span>
        </div>
        <div className='flex items-center gap-2'>
          <Linkedin size={16} />
          <span>{personalInfo.linkedin}</span>
        </div>
        {personalInfo.website && (
          <div className='flex items-center gap-2'>
            <Globe size={16} />
            <span>{personalInfo.website}</span>
          </div>
        )}
      </div>
    </div>
  );
}
