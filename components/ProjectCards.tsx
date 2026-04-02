'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowUpRight } from '@phosphor-icons/react'

interface Project {
  id: number
  title: string
  description: string
  metrics: string[]
  imageUrl: string
  tag: string
}

// Replace imageUrl with actual screenshot paths when available
// e.g. imageUrl: '/screenshots/project-1.png'
const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'GHL CRM Pipeline Automation',
    description:
      'End-to-end automated sales pipeline built in GoHighLevel — lead intake, SMS/email nurturing, appointment booking, and post-sale follow-up. Zero manual admin.',
    metrics: ['28 hrs saved/week', '100% automated pipeline', '3x faster onboarding'],
    imageUrl: 'https://picsum.photos/seed/crm-pipeline-automation/800/450',
    tag: 'CRM · GoHighLevel',
  },
  {
    id: 2,
    title: 'Make.com Multi-Step Workflow',
    description:
      '40+ step automation connecting CRM, email, social media, project management, and payments. Entire operations running on autopilot from lead capture to invoicing.',
    metrics: ['40+ integrations', '90% less manual tasks', '5x faster ops'],
    imageUrl: 'https://picsum.photos/seed/makecom-workflow-system/800/450',
    tag: 'Automation · Make.com',
  },
  {
    id: 3,
    title: 'AI Landing Page + Lead Gen System',
    description:
      'AI-powered landing pages built with Claude AI, integrated with automated lead capture, qualification scoring, and personalized follow-up sequences.',
    metrics: ['4.2x ROAS', '200+ leads/month', '60% lower CPL'],
    imageUrl: 'https://picsum.photos/seed/ai-landing-lead-gen/800/450',
    tag: 'AI · Lead Gen',
  },
]

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const cardVariant = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
}

export default function ProjectCards() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="w-full mt-3 grid grid-cols-1 gap-3"
    >
      {PROJECTS.map((project) => (
        <motion.div
          key={project.id}
          variants={cardVariant}
          className="group relative overflow-hidden rounded-2xl"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
          }}
          whileHover={{
            borderColor: 'var(--accent)',
            boxShadow: '0 0 0 1px var(--accent), 0 8px 24px rgba(6,182,212,0.1)',
            transition: { duration: 0.2 },
          }}
        >
          {/* Screenshot */}
          <div className="relative w-full h-36 overflow-hidden">
            <Image
              src={project.imageUrl}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 600px) 100vw, 560px"
            />
            {/* Overlay gradient */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to bottom, transparent 50%, var(--surface) 100%)',
              }}
            />
            {/* Tag badge */}
            <span
              className="absolute top-3 left-3 text-xs font-mono px-2 py-1 rounded-full"
              style={{
                background: 'var(--accent-glow)',
                color: 'var(--accent)',
                border: '1px solid var(--accent)',
                backdropFilter: 'blur(8px)',
              }}
            >
              {project.tag}
            </span>
          </div>

          {/* Content */}
          <div className="px-4 pb-4 pt-2">
            <div className="flex items-start justify-between gap-2">
              <h3
                className="font-semibold text-sm leading-snug"
                style={{ color: 'var(--text-primary)' }}
              >
                {project.title}
              </h3>
              <motion.div
                className="shrink-0 mt-0.5"
                style={{ color: 'var(--text-muted)' }}
                whileHover={{ color: 'var(--accent)', x: 2, y: -2 }}
              >
                <ArrowUpRight size={14} weight="bold" />
              </motion.div>
            </div>

            <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {project.description}
            </p>

            {/* Metric badges */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {project.metrics.map((metric) => (
                <span
                  key={metric}
                  className="text-xs font-mono px-2 py-0.5 rounded-md"
                  style={{
                    background: 'var(--surface-raised)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {metric}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}

      {/* CTA */}
      <motion.a
        href="https://calendly.com/calixtocreatives/30min"
        target="_blank"
        rel="noopener noreferrer"
        variants={cardVariant}
        className="flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-medium transition-all"
        style={{
          background: 'var(--accent)',
          color: '#fff',
        }}
        whileHover={{ scale: 1.02, boxShadow: '0 6px 24px rgba(6,182,212,0.4)' }}
        whileTap={{ scale: 0.97 }}
      >
        Want results like these? Book a free call
        <ArrowUpRight size={15} weight="bold" />
      </motion.a>
    </motion.div>
  )
}
