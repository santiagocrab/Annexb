import { RoleSwitcher } from './RoleSwitcher';

interface HeaderProps {
  activeRole?: string;
  onRoleChange?: (role: import('../../types/roles').UserRole) => void;
  showRoleSwitcher?: boolean;
}

export function Header({ activeRole, onRoleChange, showRoleSwitcher = true }: HeaderProps) {
  return (
    <header className="bg-navy-900 text-white border-b-4 border-gold-500">
      <div className="px-6 py-4">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center shrink-0">
            <span className="text-navy-900 font-bold text-sm">USC</span>
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold tracking-wider uppercase text-gold-400">
              Annex B: USC-GOMS System Mockup
            </h1>
            <p className="text-xs sm:text-sm text-navy-200 mt-0.5">
              University Student Council Governance and Operations Management System
            </p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-navy-300">
          <span className="bg-navy-800 px-2 py-0.5 rounded">Resolution No. 31, Series of 2026</span>
          <span className="hidden sm:inline">•</span>
          <span>Role-Based Access Control (RBAC)</span>
        </div>
        {showRoleSwitcher && activeRole && onRoleChange && (
          <div className="mt-4">
            <RoleSwitcher
              activeRole={activeRole as import('../../types/roles').UserRole}
              onRoleChange={onRoleChange}
            />
          </div>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-50 border-t border-navy-100 px-6 py-3 text-center">
      <p className="text-xs text-navy-600 font-medium">
        For pilot implementation, testing, and evaluation purposes only.
      </p>
      <p className="text-xs text-navy-400 mt-1">
        University Student Council • Academic Year 2025–2026
      </p>
    </footer>
  );
}
