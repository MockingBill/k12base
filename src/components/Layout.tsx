import { useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Role } from './RoleSwitcher'
import Header from './Header'
import ChatPanel from './ChatPanel'
import RoleSwitcher from './RoleSwitcher'
import Footer from './Footer'
import {
  provinceHeaderKpis,
  schoolHeaderKpis,
  teacherHeaderKpis,
  broadcastItems,
  roleConfig,
} from '@/data/mockData'

interface LayoutProps {
  children: (role: Role) => React.ReactNode
}

const roleKpis = {
  province: provinceHeaderKpis,
  school: schoolHeaderKpis,
  teacher: teacherHeaderKpis,
}

export default function Layout({ children }: LayoutProps) {
  const [activeRole, setActiveRole] = useState<Role>('province')

  const handleRoleChange = useCallback((role: Role) => {
    setActiveRole(role)
  }, [])

  const config = roleConfig[activeRole]

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-page)]">
      {/* Header */}
      <Header kpis={roleKpis[activeRole]} />

      {/* Chat Panel - Left Sidebar */}
      <ChatPanel visible={true} />

      {/* Main Content Area */}
      <div className="ml-[320px] pt-16 pb-10">
        {/* Role Switcher */}
        <RoleSwitcher activeRole={activeRole} onRoleChange={handleRoleChange} />

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.main
            key={activeRole}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{
              duration: 0.35,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
            className="px-4 overflow-y-auto"
            style={{
              height: 'calc(100vh - 64px - 40px - 48px)',
            }}
          >
            {children(activeRole)}
          </motion.main>
        </AnimatePresence>
      </div>

      {/* Footer */}
      <Footer items={broadcastItems} />
    </div>
  )
}
