import "./ProfileCard.css";

export default function ProfileCard(props) {
  return (
    <div className="card">
      <img className="profile-img" src={props.img} alt={props.name} />

      <h3>{props.name}</h3>
      <p className="role">{props.role}</p>
      <p className="desc">{props.desc}</p>
    </div>
  );
}
