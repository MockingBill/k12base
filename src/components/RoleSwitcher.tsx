import { motion } from 'framer-motion'

export type Role = 'province' | 'school' | 'teacher'

interface RoleSwitcherProps {
  activeRole: Role
  onRoleChange: (role: Role) => void
}

const roles: { key: Role; label: string }[] = [
  { key: 'province', label: 'AI赋能全景' },
  { key: 'school', label: '本校AI成效' },
  { key: 'teacher', label: '我的AI助手' },
]

export default function RoleSwitcher({ activeRole, onRoleChange }: RoleSwitcherProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="flex items-center justify-center py-3"
    >
      <div className="inline-flex items-center bg-[#F3F4F6] rounded-lg p-1 relative">
        {roles.map((role) => (
          <button
            key={role.key}
            onClick={() => onRoleChange(role.key)}
            className={`relative z-10 px-5 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
              activeRole === role.key
                ? 'text-[#2563EB]'
                : 'text-[#6B7280] hover:text-[#1F2937]'
            }`}
          >
            {activeRole === role.key && (
              <motion.div
                layoutId="roleIndicator"
                className="absolute inset-0 bg-white rounded-md shadow-sm"
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 30,
                }}
              />
            )}
            <span className="relative z-10">{role.label}</span>
          </button>
        ))}
      </div>
    </motion.div>
  )
}
