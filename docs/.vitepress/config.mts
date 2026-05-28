import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'zh-CN',
  title: 'resohub',
  description: '资源与教程聚合站点',
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/'
    },
    'zh-TW': {
      label: '繁體中文',
      lang: 'zh-TW',
      link: '/zh-TW/'
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/'
    },
    ja: {
      label: '日本語',
      lang: 'ja-JP',
      link: '/ja/'
    },
    ko: {
      label: '한국어',
      lang: 'ko-KR',
      link: '/ko/'
    }
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      {
        text: 'AI工具',
        items: [
          { text: 'AI绘图', link: '/ai-tools/image/' },
          { text: 'AI视频', link: '/ai-tools/video/' }
        ]
      },
      { text: 'Github仓库推荐', link: '/github-repos/' },
      {
        text: '软件应用',
        items: [
          { text: 'Chrome扩展', link: '/software-apps/chrome-extensions/' }
        ]
      },
      { text: '教程指南', link: '/guides/' },
      { text: '关于本站', link: '/about/' }
    ],

    sidebar: {
      '/': [
        {
          text: '示例',
          items: [
            { text: 'Markdown 示例', link: '/markdown-examples' },
            { text: 'Runtime API 示例', link: '/api-examples' }
          ]
        }
      ],
      '/software-apps/': [
        {
          text: '软件应用',
          items: [
            { text: '软件应用首页', link: '/software-apps/' },
            { text: 'Chrome扩展', link: '/software-apps/chrome-extensions/' }
          ]
        }
      ],
      '/software-apps/chrome-extensions/': [
        {
          text: 'Chrome扩展',
          items: [
            { text: '专题首页', link: '/software-apps/chrome-extensions/' },
            { text: '效率工具', link: '/software-apps/chrome-extensions/efficiency' },
            { text: '开发工具', link: '/software-apps/chrome-extensions/developer' },
            { text: 'AI工具', link: '/software-apps/chrome-extensions/ai' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
