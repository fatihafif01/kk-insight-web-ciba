'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { programs } from '@/services/content';

type ProgramsProps = {
  activeProgram: number;
  setActiveProgram: (value: number | ((prev: number) => number)) => void;
};

const programLinks = ['/penelitian', '/abdimas', '/inovasi', '/kolaborasi'];

export function Programs({ activeProgram, setActiveProgram }: ProgramsProps) {
  return (
    <section className="program-section section" id="program">
      <div className="container">
        <div className="section-heading">
          <div className="eyebrow"><span /> Fokus kegiatan</div>
          <h2>Empat jalur untuk<br /><em>menciptakan perubahan.</em></h2>
        </div>
        <div className="program-layout">
          <div className="program-list">
            {programs.map((program, index) => {
              const Icon = program.icon;
              return (
                <button
                  className={activeProgram === index ? 'program-item selected' : 'program-item'}
                  key={program.title}
                  onClick={() => setActiveProgram(index)}
                >
                  <span className="program-number">{program.number}</span>
                  <span className="program-icon"><Icon size={20} /></span>
                  <span>
                    <strong>{program.title}</strong>
                    <small>{index === 0 ? 'Riset strategis' : index === 1 ? 'Dampak sosial' : index === 2 ? 'Produk unggulan' : 'Jaringan kolaborasi'}</small>
                  </span>
                  <ArrowRight className="program-arrow" size={18} />
                </button>
              );
            })}
          </div>
          <div className="program-feature">
            <img src={programs[activeProgram].image} alt={programs[activeProgram].title} />
            <div className="program-feature-content">
              <span>PROGRAM 0{activeProgram + 1}</span>
              <h3>{programs[activeProgram].title}</h3>
              <p>{programs[activeProgram].copy}</p>
              <Link className="text-button light-button" href={programLinks[activeProgram]}>Lihat detail <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
