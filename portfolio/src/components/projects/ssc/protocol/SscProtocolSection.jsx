import { useState } from "react";
import {
  COUNTERBALANCING,
  PROTOCOL_BRANCHES,
  PROTOCOL_CENTER,
} from "../../../../data/sscData/sscProtocolData";
import CounterbalanceBadge from "./CounterbalanceBadge";
import ProtocolDetailPanel from "./ProtocolDetailPanel";
import ProtocolMindmap from "./ProtocolMindmap";
import "./SscProtocol.css";

export default function SscProtocolSection() {
  const [activeBranchId, setActiveBranchId] = useState(PROTOCOL_BRANCHES[0].id);
  const [activeNodeId, setActiveNodeId] = useState(PROTOCOL_BRANCHES[0].nodes[0].id);

  const activeBranch =
    PROTOCOL_BRANCHES.find((branch) => branch.id === activeBranchId) ?? PROTOCOL_BRANCHES[0];

  const handleSelectBranch = (branchId) => {
    const branch = PROTOCOL_BRANCHES.find((item) => item.id === branchId);
    setActiveBranchId(branchId);
    setActiveNodeId(branch.nodes[0].id);
  };

  return (
    <section id="ssc-protocole" className="ssc-proto-section" aria-labelledby="ssc-protocole-title">
      <header className="ssc-proto-header">
        <h2 id="ssc-protocole-title" className="ssc-proto-heading">
          Protocole expérimental
        </h2>
        <p className="ssc-proto-intro">
          Architecture de l'étude autour d'un plan intra-sujets : chaque pilote vole dans les deux
          conditions. Clique sur une branche puis sur un sous-nœud pour inspecter ses détails techniques.
        </p>
      </header>

      <div className="ssc-proto-box">
        <CounterbalanceBadge data={COUNTERBALANCING} />
        <ProtocolMindmap
          center={PROTOCOL_CENTER}
          branches={PROTOCOL_BRANCHES}
          activeBranchId={activeBranch.id}
          onSelectBranch={handleSelectBranch}
        />
        <ProtocolDetailPanel
          branch={activeBranch}
          activeNodeId={activeNodeId}
          onSelectNode={setActiveNodeId}
        />
      </div>
    </section>
  );
}
