import { BadgeCheck } from "lucide-react";

const TONE_CLASSES = [
  "bg-orange-100 text-orange-800 border-orange-200",
  "bg-blue-100 text-blue-800 border-blue-200",
  "bg-green-100 text-green-800 border-green-200",
  "bg-yellow-100 text-yellow-900 border-yellow-200",
  "bg-neutral-100 text-neutral-800 border-neutral-200",
];

const SIZE_CLASSES = {
  xs: "h-5 w-5 text-[9px]",
  sm: "h-6 w-6 text-[10px]",
  md: "h-7 w-7 text-xs",
  lg: "h-9 w-9 text-xs",
};

function getInitials(name) {
  const parts = String(name || "L")
    .trim()
    .split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
}

function getToneClass(name) {
  const str = String(name || "");
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) % TONE_CLASSES.length;
  }
  return TONE_CLASSES[Math.abs(hash) % TONE_CLASSES.length];
}

export default function CreatorAvatar({
  name,
  avatarUrl = null,
  verified = false,
  size = "sm",
  showName = true,
  className = "",
}) {
  const avatarSize = SIZE_CLASSES[size] || SIZE_CLASSES.sm;
  const avatarNode = avatarUrl ? (
    <img
      src={avatarUrl}
      alt={name || "Kreator"}
      className={`${avatarSize} shrink-0 rounded-full border border-neutral-200 object-cover`}
    />
  ) : (
    <span
      className={`${avatarSize} ${getToneClass(
        name
      )} inline-flex shrink-0 items-center justify-center rounded-full border font-display font-bold`}
    >
      {getInitials(name)}
    </span>
  );

  if (!showName) {
    return <span className={`inline-flex shrink-0 ${className}`}>{avatarNode}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {avatarNode}
      <span className="truncate text-xs font-medium text-neutral-800">
        {name}
      </span>
      {verified && (
        <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-green-600" />
      )}
    </span>
  );
}
