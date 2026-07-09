import { Crown, User, Shield, Star, Users } from 'lucide-react';
import { type UserRole, ROLE_CONFIGS } from '../../types/roles';
import { DEMO_COUNCILORS } from '../../data/committees';
import { useCouncilorOptional } from '../../context/CouncilorContext';

const roleIcons: Record<UserRole, typeof Crown> = {
  'system-admin': Shield,
  chairperson: Crown,
  'vice-chairperson': Star,
  councilor: Users,
};

interface RoleSwitcherProps {
  activeRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export function RoleSwitcher({ activeRole, onRoleChange }: RoleSwitcherProps) {
  const roles = Object.values(ROLE_CONFIGS);
  const councilorCtx = useCouncilorOptional();

  return (
    <div className="bg-navy-800/50 border border-navy-700 rounded-lg p-3 space-y-3">
      <div>
        <div className="text-xs font-semibold text-gold-400 uppercase tracking-wider mb-2">
          Role-Based Dashboard (RBAC Demo)
        </div>
        <div className="flex flex-wrap gap-2">
          {roles.map((role) => {
            const Icon = roleIcons[role.id];
            const active = activeRole === role.id;
            return (
              <button
                key={role.id}
                onClick={() => onRoleChange(role.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  active ? 'bg-gold-500 text-navy-900 shadow-sm' : 'bg-navy-900/60 text-navy-200 hover:bg-navy-700 hover:text-white border border-navy-600'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {role.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeRole === 'councilor' && councilorCtx && (
        <div className="pt-2 border-t border-navy-700">
          <div className="text-[10px] font-semibold text-navy-400 uppercase tracking-wider mb-2">
            Switch Councilor Profile (same account type)
          </div>
          <div className="flex flex-wrap gap-2">
            {DEMO_COUNCILORS.map((c) => (
              <button
                key={c.id}
                onClick={() => councilorCtx.setCouncilorId(c.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium ${
                  councilorCtx.councilorId === c.id
                    ? 'bg-navy-700 text-gold-400 border border-gold-500/30'
                    : 'bg-navy-900/40 text-navy-300 border border-navy-600 hover:text-white'
                }`}
              >
                <User className="w-3 h-3" />
                {c.label}
              </button>
            ))}
          </div>
          <p className="text-[10px] text-navy-500 mt-2">
            Each councilor has one profile with different roles per committee — not separate user accounts.
          </p>
        </div>
      )}
    </div>
  );
}
