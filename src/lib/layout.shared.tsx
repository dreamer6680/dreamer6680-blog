import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';

export function BrandLogo() {
  return (
    <span className="inline-flex shrink-0 items-center">
      <img
        src="/logo-header-light.png"
        alt={appName}
        className="h-9 w-auto shrink-0 object-contain sm:h-10 dark:hidden"
      />
      <img
        src="/logo-home-dark.png"
        alt={appName}
        className="hidden h-9 w-auto shrink-0 object-contain sm:h-10 dark:block"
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
