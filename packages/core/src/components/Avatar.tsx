import { useEffect, useState } from 'react';
import { cn } from './cn.js';

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'squircle';
  status?: 'online' | 'busy' | 'offline';
  className?: string;
}

function getInitials(name?: string): string {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

export function Avatar({
  src,
  alt,
  name,
  size = 'md',
  shape = 'circle',
  status,
  className,
}: AvatarProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [src]);

  return (
    <span className={cn('cu-avatar', `cu-avatar--${size}`, `cu-avatar--${shape}`, className)}>
      <span className={cn('cu-avatar-body', status && 'cu-avatar-body--masked')}>
        {src && !imgError ? (
          <img
            src={src}
            alt={alt ?? name ?? 'Avatar'}
            className="cu-avatar-img"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="cu-avatar-fallback" role="img" aria-label={alt ?? name}>
            {getInitials(name)}
          </span>
        )}
      </span>
      {status && <span className={cn('cu-avatar-status', `cu-avatar-status--${status}`)} />}
    </span>
  );
}
