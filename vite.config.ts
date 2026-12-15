import { readFile } from 'node:fs/promises'
import { parseFragment, type DefaultTreeAdapterMap } from 'parse5'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'work-link-cards',
      async load(id) {
        const [file, query] = id.split('?')
        if (!file.endsWith('.md') || query !== 'linkcards') return

        const cards: Record<string, string>[] = []
        const visit = (node: DefaultTreeAdapterMap['node']) => {
          if ('tagName' in node && node.tagName === 'linkcard') {
            const { url, title, description, image, imagefit } = Object.fromEntries(
              node.attrs.map(attr => [attr.name, attr.value]),
            )
            cards.push({ url, title, description, image, imageFit: imagefit })
          }
          if ('childNodes' in node) node.childNodes.forEach(visit)
        }

        visit(parseFragment(await readFile(file, 'utf8')))
        return `export default ${JSON.stringify(cards)}`
      },
    },
  ],
  base: '/portfolio/',
})
