import { Link } from "react-router-dom"
import "./SignInUp.css"
const SignInUp = ({ address, descrip, inputs, btn, details, link, url }) => {
	return (
		<div className="signin">
			<div className="container">
				<div className="register">
					<div className="head">
						<h1>{address}</h1>
						<p>{descrip}</p>
					</div>
					<form action="">
						{inputs?.map((input, index) => {
							return (
								<input key={index} type={input.type} placeholder={input.placeholder}/>
							)
						})}
						<input type="submit" className="myButton" value={btn} />
					</form>
				</div>
				<p>{details}<Link to={url}>{link}</Link></p>
			</div>
		</div>
	)
}

export default SignInUp
