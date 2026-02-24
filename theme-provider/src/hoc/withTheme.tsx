import React from 'react';
import type { ThemeType } from '../types';

interface WithThemeProps {
  theme: ThemeType;
}

export function withTheme<P extends object>(
  WrappedComponent: React.ComponentType<P & WithThemeProps>
) {
  const ComponentWithTheme = (props: P & WithThemeProps) => {
    return <WrappedComponent {...props} />;
  };

  const wrappedComponentName =
    WrappedComponent.displayName || WrappedComponent.name || 'Component';

  ComponentWithTheme.displayName = `withTheme(${wrappedComponentName})`;

  return ComponentWithTheme;
}