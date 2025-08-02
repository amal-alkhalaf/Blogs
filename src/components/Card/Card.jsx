import "./Card.css"

const Card = ({img,name,title,descrip,icon}) => {
	return (
		<div className="card">
			<img src={img} alt="" />
			<div className="info">
				<p className="name">{name}</p>
				<div className="title">
					<h2>{title}</h2>
					{icon}
				</div>
				<p className="descrip">{descrip}</p>
			</div>
		</div>
	)
}

export default Card
