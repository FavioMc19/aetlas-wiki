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
      message: 'Aetlas — Interactive 3D Floating Atlas, Cinematics & VFX for Minecraft',
      copyright: 'Developed by Nexarys (favi0ne)'
    }
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      title: 'Aetlas Wiki',
      description: 'Official documentation for Aetlas — Interactive 3D path-traced floating maps, visual Studio editor, cinematic warps, and zero-pack VFX for Minecraft.',
      themeConfig: {
        nav: [
          { text: 'Guide', link: '/guide/installation' },
          { text: 'Features', link: '/features/islands-and-canvases' },
          { text: 'Cinematics & VFX', link: '/cinematics/warps-and-animations' },
          { text: 'Configuration', link: '/config/configuration' }
        ],
        sidebar: [
          {
            text: 'Getting Started',
            items: [
              { text: 'Installation & Requirements', link: '/guide/installation' },
              { text: 'Quickstart (5 Minutes)', link: '/guide/quickstart' },
              { text: 'Commands & Permissions', link: '/guide/commands' }
            ]
          },
          {
            text: '3D Maps & Editor',
            items: [
              { text: '3D Islands & Canvases', link: '/features/islands-and-canvases' },
              { text: 'In-Game Studio Editor & Controls', link: '/features/editor-and-controls' },
              { text: 'Waypoints, Tooltips & Actions', link: '/features/waypoints-and-tooltips' },
              { text: 'Live Player Head Markers', link: '/features/player-markers' }
            ]
          },
          {
            text: 'Cinematics & VFX',
            items: [
              { text: 'Cinematic Warps & Animations', link: '/cinematics/warps-and-animations' },
              { text: 'Zero-Pack VFX Engine', link: '/cinematics/vfx-engine' }
            ]
          },
          {
            text: 'Configuration & Integrations',
            items: [
              { text: 'Configuration & Languages', link: '/config/configuration' },
              { text: 'Resource Pack Providers', link: '/config/resource-packs' },
              { text: 'Hooks, Networks & FAQ', link: '/config/integrations' }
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
      description: 'Documentación oficial de Aetlas — Mapas flotantes 3D interactivos con path-tracing, editor visual Studio, warps con cinemática y motor VFX sin resource pack.',
      themeConfig: {
        nav: [
          { text: 'Guía', link: '/es/guide/installation' },
          { text: 'Funciones', link: '/es/features/islands-and-canvases' },
          { text: 'Cinemáticas y VFX', link: '/es/cinematics/warps-and-animations' },
          { text: 'Configuración', link: '/es/config/configuration' }
        ],
        sidebar: [
          {
            text: 'Primeros Pasos',
            items: [
              { text: 'Instalación y Requisitos', link: '/es/guide/installation' },
              { text: 'Guía Rápida (5 Minutos)', link: '/es/guide/quickstart' },
              { text: 'Comandos y Permisos', link: '/es/guide/commands' }
            ]
          },
          {
            text: 'Mapas 3D y Editor',
            items: [
              { text: 'Islas 3D y Canvas Multi-Zona', link: '/es/features/islands-and-canvases' },
              { text: 'Editor Studio y Controles', link: '/es/features/editor-and-controls' },
              { text: 'Waypoints, Tooltips y Acciones', link: '/es/features/waypoints-and-tooltips' },
              { text: 'Marcadores de Jugadores en Vivo', link: '/es/features/player-markers' }
            ]
          },
          {
            text: 'Cinemáticas y VFX',
            items: [
              { text: 'Warps con Cinemática y Animaciones', link: '/es/cinematics/warps-and-animations' },
              { text: 'Motor VFX sin Resource Pack', link: '/es/cinematics/vfx-engine' }
            ]
          },
          {
            text: 'Configuración e Integraciones',
            items: [
              { text: 'Configuración e Idiomas', link: '/es/config/configuration' },
              { text: 'Proveedores de Resource Pack', link: '/es/config/resource-packs' },
              { text: 'Hooks, Networks y FAQ', link: '/es/config/integrations' }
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
