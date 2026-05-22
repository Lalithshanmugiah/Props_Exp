function ProfileCard(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.name} />
      <h2>{props.name}</h2>
      <p>{props.role}</p>
      <button>Follow</button>
    </div>
  );
}

export default ProfileCard;