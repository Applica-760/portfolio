import type { Element, Root } from 'hast';
import type { ReactNode } from 'react';
import Markdown, { type ExtraProps } from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import type { LinkItem } from '../../contents';
import classes from '../../styles/MarkdownRenderer.module.css';
import ImageRow from './ImageRow';
import LinkCard from './LinkCard';
import LinkCardContainer from './LinkCardContainer';

interface MarkdownRendererProps {
  content: string;
  fallbackImage: string;
}

// 本文の # はページタイトルの下の章にする。# から始まらない記事では ## も章として扱う。
function groupSections() {
  return (tree: Root) => {
    const blocks: Root['children'] = [];
    let body: Element | undefined;
    let hasH1 = false;

    for (const node of tree.children) {
      if (node.type === 'element') {
        if (node.tagName === 'br') continue;
        if (node.tagName === 'h1' || (node.tagName === 'h2' && !hasH1)) {
          if (node.tagName === 'h1') hasH1 = true;
          node.tagName = 'h2';
          body = { type: 'element', tagName: 'div', properties: {}, children: [] };
          blocks.push({ type: 'element', tagName: 'section', properties: {}, children: [node, body] });
          continue;
        }
        if (node.tagName === 'h2') node.tagName = 'h3';
      }
      if (body && node.type !== 'doctype') body.children.push(node);
      else blocks.push(node);
    }
    tree.children = blocks;
  };
}

function MarkdownRenderer({ content, fallbackImage }: MarkdownRendererProps) {
  const components = {
    p: ({ node, children }: ExtraProps & { children?: ReactNode }) => {
      const hasBlock = node?.children.some(child =>
        child.type === 'element' && ['linkcard', 'linkcard-container', 'image-row'].includes(child.tagName)
      );
      return hasBlock ? <>{children}</> : <p>{children}</p>;
    },
    linkcard: ({ url, title, description, image, imagefit }: LinkItem & { imagefit?: LinkItem['imageFit'] }) => (
      <LinkCard
        url={url}
        title={title}
        description={description}
        image={image || fallbackImage}
        imageFit={image ? imagefit : 'height'}
      />
    ),
    'linkcard-container': LinkCardContainer,
    'image-row': ImageRow,
  };

  return (
    <div className={classes.content}>
      <Markdown rehypePlugins={[rehypeRaw, groupSections]} components={components}>
        {content}
      </Markdown>
    </div>
  );
}

export default MarkdownRenderer;
