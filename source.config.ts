import { defineConfig } from 'fumadocs-mdx/config';

export default defineConfig({
  mdxOptions: {
    remarkImageOptions: {
      // 跳过构建期抓取远程图片尺寸，避免海外构建节点访问国内图床超时导致构建失败
      external: false,
    },
  },
});
