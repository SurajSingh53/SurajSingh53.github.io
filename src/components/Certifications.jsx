import { useState } from 'react'
import { motion } from 'framer-motion'
import { BadgeCheck, GraduationCap, Award, ArrowUpRight } from 'lucide-react'
import { certifications, education, achievements } from '../data/content'
import Reveal from './Reveal'

const EASE = [0.22, 1, 0.36, 1]

function CertBadge({ cert }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="relative grid place-items-center w-12 h-12 rounded-xl bg-white border border-white/10 p-2 shrink-0">
      {failed || !cert.logo ? (
        <span className="font-display text-[10px] font-semibold text-slate-800 text-center leading-none">
          {cert.code}
        </span>
      ) : (
        <img
          src={cert.logo}
          alt={`${cert.issuer} logo`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain"
        />
      )}
    </div>
  )
}

export default function Certifications() {
  return (
    <section id="credentials" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Credentials</p>
          <h2 className="section-title">
            Certified, <span className="gradient-text">proven</span>, recognized.
          </h2>
          <p className="mt-5 max-w-xl text-white/55">
            Certifications and technical badges across data engineering, cloud platforms, analytics, and Snowflake.
          </p>
        </Reveal>

        {/* Certification badges */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.filter((c) => !c.additional).map((c, i) => (
            <motion.a
              key={c.name + c.code}
              href={c.verifyUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${c.name} — ${c.issuer} (view credential)`}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group glass p-5 flex items-center gap-4 hover:border-white/25 transition-colors"
            >
              <CertBadge cert={c} />
              <div className="flex-1 min-w-0">
                <div className="font-medium leading-snug">{c.name}</div>
                <div className="text-xs text-white/45 mt-0.5">{c.issuer}</div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <BadgeCheck
                  className="w-5 h-5 text-emerald-300/70 group-hover:text-emerald-300 transition-colors"
                  strokeWidth={1.75}
                />
                <ArrowUpRight
                  className="w-4 h-4 text-white/25 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  strokeWidth={1.75}
                />
              </div>
            </motion.a>
          ))}
        </div>
        {certifications.filter((c) => c.additional).map((c) => (
          <p key={c.name} className="mt-5 flex items-center gap-2 text-sm text-white/45">
            <img src={c.logo} alt="" loading="lazy" className="h-4 w-4 object-contain" />
            Additional learning: {c.name}
          </p>
        ))}

        {/* Education + Achievements */}
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <Reveal>
            <div className="glass h-full p-7">
              <p className="eyebrow flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-indigo-300" strokeWidth={1.75} /> Education
              </p>
              <ul className="mt-4 divide-y divide-white/[0.08]">
                {education.map((item) => (
                  <li key={item.level} className="grid grid-cols-[1fr_auto] items-center gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <div className="font-medium">{item.level} <span className="text-white/45">· {item.institution}</span></div>
                      <p className="mt-1 text-sm text-white/50">
                        {[item.program, item.period].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                    <span className="gradient-text text-sm font-medium whitespace-nowrap">{item.score}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal i={1}>
            <div className="glass h-full p-7">
              <p className="eyebrow flex items-center gap-2">
                <Award className="w-4 h-4 text-indigo-300" strokeWidth={1.75} /> Recognition
              </p>
              <ul className="mt-4 space-y-4">
                {achievements.map((a) => (
                  <li key={a.title} className="flex gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r from-indigo-300 to-sky-300 shrink-0" />
                    <div>
                      <div className="font-medium">{a.title}</div>
                      <div className="text-sm text-white/50">{a.detail}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
