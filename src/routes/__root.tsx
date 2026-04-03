import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import appCss from '../styles.css?url'
import appIcon from '/review_FLCL.jpeg?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'Google Sans',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Porter Gramling\'s Homepage',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      }, {
        rel: 'icon',
        href: appIcon
      }, {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap',
      }
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" >
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
