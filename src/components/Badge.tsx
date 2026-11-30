interface BadgeProps {
  tags: string[];
  className?: string;
}

export default function Badge({ tags, className = '' }: BadgeProps) {
  if (!tags.includes('Sale')) return null;
  return <span className={`rf-badge ${className}`.trim()}>Sale</span>;
}
