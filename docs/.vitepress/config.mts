import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/aetlas-wiki/',
  cleanUrls: true,
  lastUpdated: true,
  appearance: 'dark',

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/aetlas-wiki/images/logo.png' }],
    ['meta', { name: 'theme-color', content: '#c77dff' }]
  ],

  themeConfig: {
    logo: '/images/logo.png',
    siteTitle: 'Aetlas',
    search: {
      provider: 'local',
      options: {
        locales: {
          es: {
            translations: {
              button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar en la wiki' },
              modal: {
                noResultsText: 'No se encontraron resultados para',
                resetButtonTitle: 'Limpiar búsqueda',
                footer: { selectText: 'seleccionar', navigateText: 'navegar', closeText: 'cerrar' }
              }
            }
          }
        }
      }
    },
    footer: {
      message: 'Aetlas — Interactive 3D Floating Maps, Cinematics & VFX for Minecraft',
      copyright: 'Developed by Nexarys (favi0ne)'
    }
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      title: 'Aetlas Wiki',
      description: 'Official documentation for Aetlas — Interactive 3D floating maps, Studio editor, modular tooltips, actions, cinematic warps, and zero-pack VFX.',
      themeConfig: {
        nav: [
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Configuration', link: '/config/canvas' },
          { text: 'Actions', link: '/actions/waypoint-actions' },
          { text: 'Integrations', link: '/integrations/packs-and-hooks' }
        ],
        sidebar: [
          {
            text: 'Getting Started',
            items: [
              { text: 'How to Get Started', link: '/guide/getting-started' },
              { text: 'Controls & Live Editor', link: '/guide/controls-and-editor' },
              { text: 'Commands & Permissions', link: '/guide/commands' }
            ]
          },
          {
            text: 'Configuration',
            items: [
              { text: 'Canvas Configuration', link: '/config/canvas' },
              { text: 'Island Configuration', link: '/config/islands' },
              { text: 'Waypoint Configuration', link: '/config/waypoints' },
              { text: 'Floating Text Configuration', link: '/config/texts' }
            ]
          },
          {
            text: 'Actions & Cinematics',
            items: [
              { text: 'Waypoint Actions', link: '/actions/waypoint-actions' },
              { text: 'Cinematic Warps & Animations', link: '/actions/warps-animations' },
              { text: 'Zero-Pack VFX Engine', link: '/actions/vfx-engine' }
            ]
          },
          {
            text: 'Integrations',
            items: [
              { text: 'Resource Packs & Hooks', link: '/integrations/packs-and-hooks' }
            ]
          }
        ],
        outline: { label: 'On this page', level: [2, 3] },
        docFooter: { prev: 'Previous', next: 'Next' },
        lastUpdated: { text: 'Last updated' }
      }
    },

    es: {
      label: 'Español',
      lang: 'es-ES',
      title: 'Wiki de Aetlas',
      description: 'Documentación oficial de Aetlas — Mapas flotantes 3D interactivos, editor Studio, tooltips modulares, acciones, warps con cinemática y motor VFX sin pack.',
      themeConfig: {
        nav: [
          { text: 'Cómo Comenzar', link: '/es/guide/getting-started' },
          { text: 'Configuración', link: '/es/config/canvas' },
          { text: 'Acciones', link: '/es/actions/waypoint-actions' },
          { text: 'Integraciones', link: '/es/integrations/packs-and-hooks' }
        ],
        sidebar: [
          {
            text: 'Primeros Pasos',
            items: [
              { text: 'Cómo Comenzar', link: '/es/guide/getting-started' },
              { text: 'Controles y Editor en Vivo', link: '/es/guide/controls-and-editor' },
              { text: 'Comandos y Permisos', link: '/es/guide/commands' }
            ]
          },
          {
            text: 'Configuración',
            items: [
              { text: 'Configurar el Canvas', link: '/es/config/canvas' },
              { text: 'Configurar una Isla', link: '/es/config/islands' },
              { text: 'Configurar un Waypoint', link: '/es/config/waypoints' },
              { text: 'Configurar Textos Flotantes', link: '/es/config/texts' }
            ]
          },
          {
            text: 'Acciones y Cinemáticas',
            items: [
              { text: 'Acciones de Waypoints', link: '/es/actions/waypoint-actions' },
              { text: 'Warps con Cinemática y Animaciones', link: '/es/actions/warps-animations' },
              { text: 'Motor VFX sin Resource Pack', link: '/es/actions/vfx-engine' }
            ]
          },
          {
            text: 'Integraciones',
            items: [
              { text: 'Resource Packs y Hooks', link: '/es/integrations/packs-and-hooks' }
            ]
          }
        ],
        outline: { label: 'En esta página', level: [2, 3] },
        docFooter: { prev: 'Anterior', next: 'Siguiente' },
        lastUpdated: { text: 'Actualizado el' }
      }
    }
  }
})
