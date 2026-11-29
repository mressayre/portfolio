import { useState } from "react";
import VersionPanel from "./VersionPanel";

export default function VersionSwitcher({ versions }) {
  const [activeId, setActiveId] = useState(versions[0].id);
  const activeIndex = versions.findIndex((version) => version.id === activeId);

  return (
    <div className="onb-panel onb-versions">
      <div className="onb-version-track" role="group" aria-label="Version du projet">
        {versions.map((version, index) => (
          <button
            key={version.id}
            type="button"
            className={`onb-version-tab ${index < activeIndex ? "is-done" : ""}`}
            aria-pressed={version.id === activeId}
            onClick={() => setActiveId(version.id)}
          >
            <span className="onb-version-dot" aria-hidden="true">
              {version.id.toUpperCase()}
            </span>
            {version.tab}
          </button>
        ))}
      </div>

      <VersionPanel key={activeId} version={versions[activeIndex]} />
    </div>
  );
}
