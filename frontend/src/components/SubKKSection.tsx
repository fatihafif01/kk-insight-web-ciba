'use client';

import { Boxes, ExternalLink, ArrowRight, User } from 'lucide-react';
import { LabLogo } from '@/components/LabLogo';
import Link from 'next/link';
import { subKKs } from '@/services/content';
import type { Lab, SubKK } from '@/types';

type SubKKSectionProps = {
  activeSubKK: number;
  setActiveSubKK: (value: number | ((prev: number) => number)) => void;
  setSelectedLab: (value: { lab: Lab; subKK: SubKK } | null) => void;
};

export function SubKKSection({ activeSubKK, setActiveSubKK, setSelectedLab }: SubKKSectionProps) {
  return (
    <section className="subkk section" id="subkk">
      <div className="container">
        <div className="subkk-heading">
          <div className="eyebrow"><span /> Struktur Keahlian</div>
          <h2>Empat Sub-KK,<br /><em>satu ekosistem riset.</em></h2>
          <p>KK Insight menaungi empat Sub-KK dengan lab riset yang menjadi rumah bagi penelitian, inovasi, dan kolaborasi lintas disiplin Telkom University Jakarta.</p>
        </div>
        <div className="subkk-layout">
          <div className="subkk-tabs">
            {subKKs.map((sub, index) => {
              return (
                <button key={sub.code} className={activeSubKK === index ? 'subkk-tab active' : 'subkk-tab'} onClick={() => setActiveSubKK(index)} style={activeSubKK === index ? { borderColor: sub.color } : {}}>
                  <span className="subkk-tab-icon subkk-logo" style={activeSubKK === index ? { background: sub.color, color: '#fff' } : {}}><LabLogo name={sub.name} color={sub.color} size={34} /></span>
                  <div className="subkk-tab-info"><strong>{sub.name}</strong><small>{sub.fullName}</small></div>
                </button>
              );
            })}
          </div>
          <div className="subkk-detail">
            {(() => {
              const sub = subKKs[activeSubKK];
              return (
                <>
                  <div className="subkk-detail-header" style={{ borderBottomColor: sub.color }}>
                    <span className="subkk-detail-badge" style={{ background: sub.color, color: '#fff' }}><LabLogo name={sub.name} color={sub.color} size={28} /> {sub.code}</span>
                    <div>
                      <h3>{sub.fullName}</h3>
                      <p>{sub.focus}</p>
                      <div className="subkk-detail-image"><img src={sub.image} alt={sub.fullName} loading="lazy" /></div>
                      <div className="subkk-coordinator">
                        <div className="subkk-coordinator-heading">
                          <span className="subkk-coordinator-kicker"><i /> Koordinator Sub-KK</span>
                          <span className="subkk-coordinator-rule" />
                        </div>
                        <div className="subkk-coordinator-card">
                          <div className="subkk-coordinator-photo">
                            {sub.coordinatorPhoto ? (
                              <img src={sub.coordinatorPhoto} alt={`Pas foto ${sub.coordinator}`} loading="lazy" />
                            ) : (
                              <div className="subkk-coordinator-photo-placeholder">
                                <User size={25} strokeWidth={1.5} />
                                <small>Foto</small>
                              </div>
                            )}
                          </div>
                          <div className="subkk-coordinator-copy">
                            <span>Penanggung jawab</span>
                            <strong>{sub.coordinator}</strong>
                            <div className="subkk-coordinator-mark"><i /> KK Insight · Telkom University Jakarta</div>
                          </div>
                        </div>
                      </div>
                      {sub.researchGroup && <div className="subkk-research-group"><strong>{sub.researchGroup.name}</strong><span>{sub.researchGroup.fullName}</span><small>Koordinator: {sub.researchGroup.coordinator}</small></div>}
                    </div>
                  </div>
                  <div className="subkk-labs">
                    {sub.labs.map((lab) => {
                      return (
                        <div className="subkk-lab-card" key={lab.name}>
                          <div className="subkk-lab-image">
                            <img src={lab.image} alt={lab.name} loading="lazy" />
                            <span className="subkk-lab-overlay" style={{ background: `linear-gradient(0deg, ${sub.color}cc, transparent 60%)` }} />
                          </div>
                          <div className="subkk-lab-body">
                            <div className="subkk-lab-top">
                              <span className="subkk-lab-icon"><LabLogo name={lab.name} color={sub.color} size={38} variant="circle" /></span>
                              <div className="subkk-profile"><LabLogo name={lab.name} color={sub.color} size={42} variant="circle" /></div>
                            </div>
                            <strong>{lab.name}</strong>
                            <small>{lab.fullName}</small>
                            <p>{lab.desc}</p>
                            <div className="subkk-leader"><span>Ketua Lab</span><b>{lab.leader}</b></div>
                            <button className="lab-open-button" style={{ color: sub.color }} onClick={() => setSelectedLab({ lab, subKK: sub })}>Lihat halaman lab <ExternalLink size={14} /></button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()}
          </div>
        </div>
        <div className="subkk-footer">
          <span><Boxes size={17} /> 4 Sub-KK • 10 Lab Riset • Lintas disiplin</span>
          <Link className="text-button" href="/kolaborasi">Jelajahi peluang riset <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
