import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      "项目主页": "https://github.com/your-org/ai-outbound-knowledgebase",
      "内部支持": "https://example.com/support",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.MonitorEntry() },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    Component.DesktopOnly(
      Component.Explorer({
        title: "业务资源目录",
        useSavedState: true,
        sortFn: (a, b) => {
          // 文件夹按照名称排序 (01-, 02-等)
          return a.displayName.localeCompare(b.displayName)
        },
        mapFn: (node) => {
          // 移除前面的数字前缀，例如 "01-话术管理" -> "话术管理"
          if (node.displayName) {
            node.displayName = node.displayName.replace(/^\d+-/, "")
          }
        },
        filterFn: (node) => {
          // 过滤掉不想在左侧导航展示的目录
          const excludeDirs = ["tags", "assets", "monitor"]
          return !excludeDirs.includes(node.slugSegment)
        },
      }),
    ),
    Component.DesktopOnly(Component.DataStats()),
  ],
  right: [
    Component.Graph(),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.MonitorEntry() },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.DesktopOnly(
      Component.Explorer({
        title: "资源管理器",
        useSavedState: true,
        sortFn: (a, b) => {
          // 文件夹按照名称排序 (01-, 02-等)
          return a.displayName.localeCompare(b.displayName)
        },
        mapFn: (node) => {
          // 移除前面的数字前缀，例如 "01-话术管理" -> "话术管理"
          if (node.displayName) {
            node.displayName = node.displayName.replace(/^\d+-/, "")
          }
        },
        filterFn: (node) => {
          // 过滤掉不想在左侧导航展示的目录
          const excludeDirs = ["tags", "assets", "monitor"]
          return !excludeDirs.includes(node.slugSegment)
        },
      }),
    ),
    Component.DesktopOnly(Component.DataStats()),
  ],
  right: [],
}
