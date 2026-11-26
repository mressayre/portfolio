import { RESULT_STATUSES } from "../../../../data/sscData/sscResultsData";

export default function ResultStatusBadge({ status }) {
  return (
    <span className={`ssc-res-status is-${status}`}>
      {RESULT_STATUSES[status]?.label ?? status}
    </span>
  );
}
