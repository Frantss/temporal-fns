import { defineConfig, defineDocs } from 'fumadocs-mdx/config';
import remarkBehaviors from './lib/remark-behaviors';

export const docs = defineDocs({
  dir: 'content/docs',
});

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [[remarkBehaviors, { featuresDirectory: '../test/features' }]],
  },
});
