import './Card.css'

const Card = (props) => {
  return (
    <div className="card">
      <img
        src={props.url}
        alt={props.altr}
        className="card-img"
      />
      <h2 className="card-title">{props.title}</h2>
      <p className="card-text">{props.content}</p>
      <button className=''>{props.btn}</button>
    </div>
  );
};

export default Card;
