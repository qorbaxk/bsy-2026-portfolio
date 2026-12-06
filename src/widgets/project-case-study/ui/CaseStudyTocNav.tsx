'use client'

import { SectionNav } from '@/features/section-nav'
import type { NavItem } from '@/shared/types/navigation'

interface CaseStudyTocNavProps {
  items: readonly NavItem[]
  ariaLabel: string
  projectSlug: string
}

type GoogleAnalyticsWindow = Window & {
  gtag?: (
    command: 'event',
    eventName: 'project_toc_click',
    parameters: { project_slug: string; section_id: string },
  ) => void
}

export function CaseStudyTocNav({ items, ariaLabel, projectSlug }: CaseStudyTocNavProps) {
  function trackSectionClick(sectionId: string) {
    const { gtag } = window as GoogleAnalyticsWindow
    gtag?.('event', 'project_toc_click', { project_slug: projectSlug, section_id: sectionId })
  }

  return <SectionNav items={items} ariaLabel={ariaLabel} orientation="vertical" onNavigate={trackSectionClick} />
}
