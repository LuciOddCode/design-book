import { ShieldCheck, FlaskConical, Compass, Sparkles } from 'lucide-react';
import { RuleTag } from '@/types/playbook';

export function TagBadge({ tag }: { tag: RuleTag }) {
  const config = (() => {
    switch (tag) {
      case 'Standard':
        return {
          icon: ShieldCheck,
          bg: 'var(--danger-soft)',
          fg: 'var(--danger-fg)',
          border: 'color-mix(in oklch, var(--danger) 28%, transparent)',
        };
      case 'Evidence':
      case 'Evidence, contested':
        return {
          icon: FlaskConical,
          bg: 'var(--info-soft)',
          fg: 'var(--info-fg)',
          border: 'color-mix(in oklch, var(--info) 28%, transparent)',
        };
      case 'Convention':
        return {
          icon: Compass,
          bg: 'var(--bg-muted)',
          fg: 'var(--fg)',
          border: 'var(--border)',
        };
      case 'Taste':
        return {
          icon: Sparkles,
          bg: 'var(--warning-soft)',
          fg: 'var(--warning-fg)',
          border: 'color-mix(in oklch, var(--warning) 28%, transparent)',
        };
    }
  })();

  const Icon = config.icon;

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-tight"
      style={{
        backgroundColor: config.bg,
        color: config.fg,
        border: `1px solid ${config.border}`,
      }}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{tag}</span>
    </span>
  );
}
