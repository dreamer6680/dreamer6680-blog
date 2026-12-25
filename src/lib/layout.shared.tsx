import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';

export function BrandLogo() {
  return (
    <span className="inline-flex items-center">
      <img
        src="/logo-header-light.png"
        alt={appName}
        className="h-11 w-auto dark:hidden"
      />
      <img
        src="/logo-home-dark.png"
        alt={appName}
        className="hidden h-11 w-auto dark:block"
      />
    </span>
  );
}

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <BrandLogo />,
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
