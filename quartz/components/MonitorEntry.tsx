import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { resolveRelative, SimpleSlug } from "../util/path"

const MonitorEntry: QuartzComponent = ({ displayClass, fileData }: QuartzComponentProps) => {
  const link = resolveRelative(fileData.slug!, "monitor" as SimpleSlug)
  
  return (
    <a 
      href={link} 
      class={classNames(displayClass, "monitor-entry")}
      aria-label="任务监控"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
        <polyline points="2 8 8 13 14 7 22 14"></polyline>
      </svg>
      <span>任务监控</span>
    </a>
  )
}

MonitorEntry.css = `
.monitor-entry {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--highlight);
  color: var(--secondary);
  padding: 0.4rem 0.8rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  text-decoration: none;
  transition: all 0.2s ease;
  margin-left: auto; /* Push to right if in flex */
}

.monitor-entry:hover {
  background-color: rgba(24, 144, 255, 0.25);
  color: var(--secondary);
}

.monitor-entry svg {
  width: 18px;
  height: 18px;
}
`

export default (() => MonitorEntry) satisfies QuartzComponentConstructor
