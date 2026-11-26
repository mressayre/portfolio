import { useMemo, useState } from "react";
import { REJECTION_BY_SUBJECT } from "../../../../data/sscData/sscPreprocessingData";
import RejectionFilterBar from "./RejectionFilterBar";
import RejectionMetricsTable from "./RejectionMetricsTable";
import "./SscPipeline.css";

export default function SscDataRejectionSection() {
  const [selectedSubject, setSelectedSubject] = useState("ALL");
  const [threshold, setThreshold] = useState(15);
  const [sortBy, setSortBy] = useState("subject");

  const subjects = useMemo(
    () => REJECTION_BY_SUBJECT.map((item) => item.subject),
    []
  );

  const processedRows = useMemo(() => {
    const filtered =
      selectedSubject === "ALL"
        ? [...REJECTION_BY_SUBJECT]
        : REJECTION_BY_SUBJECT.filter((item) => item.subject === selectedSubject);

    if (sortBy === "withDesc") {
      return filtered.sort((a, b) => b.withCondition - a.withCondition);
    }
    if (sortBy === "withoutDesc") {
      return filtered.sort((a, b) => b.withoutCondition - a.withoutCondition);
    }
    return filtered;
  }, [selectedSubject, sortBy]);

  return (
    <section id="ssc-rejet-donnees" className="ssc-pipe-section" aria-labelledby="ssc-rejet-title">
      <header className="ssc-pipe-header">
        <h2 id="ssc-rejet-title" className="ssc-pipe-title">Qualité des données : taux de rejet par sujet et condition</h2>
        <p className="ssc-pipe-text">
          Cette étape montre la part de données écartées lors du nettoyage dans les conditions <strong>AVEC</strong> et <strong>SANS</strong>.
        </p>
      </header>

      <RejectionFilterBar
        subjects={subjects}
        selectedSubject={selectedSubject}
        onSelectSubject={setSelectedSubject}
        threshold={threshold}
        onThresholdChange={setThreshold}
        sortBy={sortBy}
        onSortByChange={setSortBy}
      />

      <RejectionMetricsTable rows={processedRows} threshold={threshold} />

      <aside className="ssc-pipe-note">
        <h3 className="ssc-pipe-subtitle">Lecture pour le portfolio</h3>
        <p>
          Les <strong>Sujets 1, 3, 4 et 5</strong> conservent l'essentiel de leurs données (rejets compris entre <strong>0,05%</strong> et <strong>5,85%</strong>). À l'inverse, le <strong>Sujet 2 en condition AVEC (73,24%)</strong> présente une perte importante qu'il faut documenter et traiter avec prudence lors de l'analyse SSC.
        </p>
      </aside>
    </section>
  );
}