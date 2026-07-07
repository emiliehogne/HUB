import {
  Compass,
  BarChart3,
  Sprout,
  Trophy,
  Shield,
  Footprints,
  Waves,
  Users,
  Home,
  Flag,
  type LucideIcon,
} from 'lucide-react';

const registry: Record<string, LucideIcon> = {
  compass: Compass,
  chart: BarChart3,
  sprout: Sprout,
  trophy: Trophy,
  shield: Shield,
  footprints: Footprints,
  waves: Waves,
  users: Users,
  home: Home,
  flag: Flag,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = registry[name] ?? Compass;
  return <Cmp className={className} strokeWidth={2} />;
}
