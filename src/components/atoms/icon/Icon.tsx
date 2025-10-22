import React from 'react';
import HeartIcon from '../../../assets/heart.png';
import WorkIcon from '../../../assets/work.png';
import MindIcon from '../../../assets/mind.png';
import OtherIcon from '../../../assets/other.png';

export const icons = {
  heart: HeartIcon,
  work: WorkIcon,
  mind: MindIcon,
  other: OtherIcon,
};

export type IconName = keyof typeof icons;

export interface IconProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  name: IconName;
  size?: number;
}

/**
 * Standardized Icon Component
 * - Icons are imported from the /assets/icons folder
 * - Default size is 24x24 px
 */
export function Icon({
  name,
  size = 24,
  alt,
  style,
  ...props
}: IconProps) {
  const src = icons[name];
  return (
    <img
      src={src}
      alt={alt || name}
      width={size}
      height={size}
      style={{
        display: 'inline-block',
        objectFit: 'contain',
        width: size,
        height: size,
        ...style,
      }}
      {...props}
    />
  );
};
