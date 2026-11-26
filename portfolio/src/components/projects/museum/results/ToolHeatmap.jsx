import { useState } from "react";
import HeatmapCell from "./HeatmapCell";

const MAX_VALUE = 7;

export default function ToolHeatmap({ tools, types }) {
  const [selected, setSelected] = useState({ toolId: "TOOL-009", typeIndex: 2 });

  const selectedTool = tools.find((tool) => tool.id === selected.toolId);
  const selectedValue = selectedTool.values[selected.typeIndex];
  const selectedTotal = selectedTool.values.reduce((sum, value) => sum + value, 0);

  return (
    <div className="mus-heatmap">
      <div className="mus-heatmap-wrap">
        <table className="mus-heatmap-table">
          <caption className="mus-visually-hidden">
            Frictions observées par outil de médiation et par type de problème UX
          </caption>
          <thead>
            <tr>
              <th scope="col">Outil</th>
              {types.map((type) => (
                <th key={type.id} scope="col">
                  {type.label}
                </th>
              ))}
              <th scope="col">Total</th>
            </tr>
          </thead>
          <tbody>
            {tools.map((tool) => (
              <tr key={tool.id} className={tool.hotspot ? "is-hotspot" : ""}>
                <th scope="row">
                  {tool.id}
                  {tool.hotspot && <span className="mus-hotspot-badge">Point chaud</span>}
                </th>
                {tool.values.map((value, typeIndex) => (
                  <HeatmapCell
                    key={types[typeIndex].id}
                    value={value}
                    max={MAX_VALUE}
                    label={`${tool.id}, ${types[typeIndex].label} : ${value} observation${value > 1 ? "s" : ""}`}
                    isSelected={selected.toolId === tool.id && selected.typeIndex === typeIndex}
                    onSelect={() => setSelected({ toolId: tool.id, typeIndex })}
                  />
                ))}
                <td className="mus-heatmap-total">
                  {tool.values.reduce((sum, value) => sum + value, 0)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mus-heatmap-footer">
        <p className="mus-heatmap-detail" aria-live="polite">
          <strong>{selectedTool.id}</strong> · {types[selected.typeIndex].label} :{" "}
          <strong>{selectedValue}</strong> observation{selectedValue > 1 ? "s" : ""} sur{" "}
          {selectedTotal} friction{selectedTotal > 1 ? "s" : ""} relevée{selectedTotal > 1 ? "s" : ""} sur
          cet outil
        </p>
        <div className="mus-heatmap-scale" aria-hidden="true">
          <span>0</span>
          <span className="mus-heatmap-gradient" />
          <span>{MAX_VALUE}</span>
        </div>
      </div>
    </div>
  );
}
