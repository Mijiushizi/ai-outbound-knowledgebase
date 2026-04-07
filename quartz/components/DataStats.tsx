import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

const DataStats: QuartzComponent = ({
  allFiles,
  displayClass,
}: QuartzComponentProps) => {
  // Count stats based on directory prefix
  let scriptCount = 0; // 01-话术管理
  let agentCount = 0; // 02-数字员工配置
  let trainingCount = 0; // 03-培训与录音
  
  for (const file of allFiles) {
    if (!file.slug) continue;
    // Don't count index pages as content if we don't want to, but it's fine for now
    if (file.slug.startsWith("01-")) scriptCount++;
    else if (file.slug.startsWith("02-")) agentCount++;
    else if (file.slug.startsWith("03-")) trainingCount++;
  }

  return (
    <div class={classNames(displayClass, "data-stats")}>
      <h3>📊 知识库数据</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>🗣️ 核心话术</span>
          <span style={{ fontWeight: "bold", color: "var(--secondary)" }}>{scriptCount} 篇</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>🤖 数字员工规则</span>
          <span style={{ fontWeight: "bold", color: "var(--secondary)" }}>{agentCount} 项</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>🎧 培训录音</span>
          <span style={{ fontWeight: "bold", color: "var(--secondary)" }}>{trainingCount} 份</span>
        </div>
      </div>
    </div>
  )
}

DataStats.css = `
.data-stats {
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 8px;
  background-color: var(--light);
  border: 1px solid var(--lightgray);
}
.data-stats h3 {
  margin-top: 0;
  margin-bottom: 1rem;
  font-size: 1rem;
  color: var(--darkgray);
}
`

export default (() => DataStats) satisfies QuartzComponentConstructor
