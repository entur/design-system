import React from 'react';

type TriggerHeadingProps = {
  level?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  className: string;
  children: React.ReactElement;
};

export const TriggerHeading = ({
  level: Heading,
  className,
  children,
}: TriggerHeadingProps) =>
  Heading ? <Heading className={className}>{children}</Heading> : children;
