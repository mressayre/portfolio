export default function CounterbalanceBadge({ data }) {
  return (
    <div className="ssc-proto-balance">
      <span className="ssc-proto-balance-badge">{data.label}</span>

      <div className="ssc-proto-balance-groups">
        {data.groups.map((group) => (
          <div key={group.id} className="ssc-proto-balance-group">
            <span className="ssc-proto-balance-share">{group.share}</span>
            <span className="ssc-proto-balance-order">
              {group.order.map((condition, index) => (
                <span key={condition}>
                  {index > 0 && <span className="ssc-proto-balance-arrow" aria-hidden="true"> → </span>}
                  <span className={`ssc-proto-condition is-${condition.toLowerCase()}`}>
                    {condition}
                  </span>
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>

      <p className="ssc-proto-balance-text">{data.description}</p>
    </div>
  );
}
