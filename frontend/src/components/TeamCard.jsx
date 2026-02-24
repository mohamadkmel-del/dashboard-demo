const TeamCard = ({ team }) => {
  const statusClass = team.status.toLowerCase();

  return (
    <div className="team-card">
      <h3>{team.teamName}</h3>
      <p className="department">{team.department}</p>
      <span className={`status-badge ${statusClass}`}>
        {team.status}
      </span>
      <p className="status-note">{team.statusNote}</p>
    </div>
  );
};

export default TeamCard;
