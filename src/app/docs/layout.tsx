import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { baseOptions } from '@/lib/layout.shared';
import { AISearch, AISearchPanel, AISearchTrigger } from '@/components/ai/search';
import { MessageCircleIcon } from 'lucide-react';
import { cn } from '@/lib/cn';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';

export default function Layout({ children }: LayoutProps<'/docs'>) {

  const tab = [
    {
      title: "笔记",
      url: '/docs/study-note',
    },
    {
      title: "八股",
      url: '/docs/eight-part-essay',
    },
    {
      title: "思考",
      url:  '/docs/some-thinks'
    },
    {
      title: "算法",
      url: '/docs/algorithm'
    },
    {
      title: "后端",
      url: '/docs/backend'
    },
  ];
  return (
    <DocsLayout
    {...baseOptions()}
    nav={{
      title: (
        <div className="flex items-center justify-center h-14">
          <h1 className="text-2xl font-bold text-blue-500 text-center">dreamer6680</h1>
          <img src="/image.png" alt="logo" className='h-14 w-auto' />
        </div>
      ),
      mode: 'top'
    }}
    tree={source.getPageTree()}
    searchToggle={{
      enabled: true
    }}
    sidebar={{
      tabs: tab,
      collapsible: false,
    }}
    tabMode="navbar">
      <AISearch>
        <AISearchPanel />
        <AISearchTrigger
          position="float"
          className={cn(
            buttonVariants({
              variant: 'secondary',
              className: 'text-fd-muted-foreground rounded-2xl',
            }),
          )}
        >
          <MessageCircleIcon className="size-4.5" />
          Ask AI
        </AISearchTrigger>
      </AISearch>


      {children}
    </DocsLayout>
  );
}
