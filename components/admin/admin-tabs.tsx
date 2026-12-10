'use client'

import { useState, type ReactNode } from 'react'

export type AdminTab = {
  id: string
  label: string
  content: ReactNode
}

export function AdminTabs({ tabs }: { tabs: AdminTab[] }) {
  const [activeId, setActiveId] = useState(tabs[0]?.id)
  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0]

  return (
    <div className="flex flex-col gap-6">
      <div
        role="tablist"
        aria-label="أقسام لوحة التحكم"
        className="grid grid-cols-3 gap-1.5 rounded-2xl border border-border bg-card p-1.5"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActiveId(tab.id)}
              className={
                isActive
                  ? 'min-h-11 rounded-xl bg-primary px-2 text-sm font-bold text-primary-foreground'
                  : 'min-h-11 rounded-xl px-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground'
              }
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${activeTab.id}`}
        aria-labelledby={`tab-${activeTab.id}`}
      >
        {activeTab.content}
      </div>
    </div>
  )
}
