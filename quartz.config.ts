import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "AI外呼实战知识库",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "zh-CN",
    baseUrl: "localhost",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Noto Serif SC", // 匹配竞品的衬线字体风格
        body: "DM Sans", // 匹配竞品的无衬线字体风格
        code: "JetBrains Mono",
      },
      colors: {
        lightMode: {
          light: "#FAF7F2", // --bg 暖白色背景
          lightgray: "#E0D6C8", // --border 边框颜色
          gray: "#6B6560", // --text2 次要文本颜色
          darkgray: "#1B1B18", // --text 主要文本颜色
          dark: "#1A2332", // --navy 深海军蓝 (用于标题等)
          secondary: "#B8860B", // --gold 金色 (主强调色)
          tertiary: "#D4A843", // --gold-light 浅金色 (次强调色)
          highlight: "rgba(184, 134, 11, 0.12)", // --gold-glow 金色高亮背景
          textHighlight: "rgba(184, 134, 11, 0.2)", // 文本高亮
        },
        darkMode: {
          light: "#1A2332", // --navy 深海军蓝背景
          lightgray: "#2C3E50", // --navy-light 边框颜色
          gray: "#cbd5e1", // 侧边栏文字颜色
          darkgray: "#FAF7F2", // 主要文本颜色 (反转)
          dark: "#FFFFFF", // 标题颜色 (反转)
          secondary: "#D4A843", // --gold-light 在暗色下使用浅金
          tertiary: "#B8860B", // --gold 暗色下次强调色
          highlight: "rgba(212, 168, 67, 0.15)", // 暗色高亮背景
          textHighlight: "rgba(212, 168, 67, 0.2)", // 暗色文本高亮
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
