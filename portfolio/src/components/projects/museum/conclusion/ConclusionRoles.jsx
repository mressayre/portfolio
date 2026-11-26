export default function ConclusionRoles({ roles }) {
  return (
    <ul className="mus-conclusion-roles" aria-label="Rôles de l'IA générative">
      {roles.map((role, index) => (
        <li key={role.id} className="mus-conclusion-role">
          <span className="mus-conclusion-role-index">{String(index + 1).padStart(2, "0")}</span>
          {role.label}
        </li>
      ))}
    </ul>
  );
}
