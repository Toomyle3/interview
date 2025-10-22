import React from 'react';
import { typography, colors } from '../../../theme/tokens';

type Variant =
  | 'titleLarge'
  | 'titleMedium'
  | 'body'
  | 'subtitle'
  | 'caption';

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: Variant;
  color?: keyof typeof colors;
  as?: keyof React.JSX.IntrinsicElements; // allow span, h1, etc.
  align?: 'left' | 'center' | 'right';
}

const variantStyles: Record<Variant, React.CSSProperties> = {
  titleLarge: typography.interBold36,
  titleMedium: typography.interMedium36,
  body: typography.interMedium17,
  subtitle: typography.interBold17,
  caption: typography.interSemiBold12,
};

export function Text({
  variant = 'body',
  color = 'textPrimary',
  align = 'left',
  style,
  children,
  ...rest
}: TextProps) {
  return (
    <p
      {...rest}
      style={{
        ...variantStyles[variant],
        color: colors[color] || colors.textPrimary,
        textAlign: align,
        margin: 0,
        ...style,
      }}
    >
      {children}
    </p>
  );
};
