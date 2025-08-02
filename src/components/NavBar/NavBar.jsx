import { NavLink, useNavigate } from "react-router-dom"
import "./NavBar.css"

const NavBar = ({ items, logo, btn, show }) => {
	const navigate=useNavigate()
	const goToSignInPage=()=>{
		navigate("/signin")
	}
	return (
		<nav>
			<div className="left">
				<p>{logo}</p>
				<ul style={{ display: show ? "flex" : "none" }}>
					{items?.map((item, index) => {
						return (
							<li key={index}>
								<NavLink to={item?.url} className={({ isActive }) => isActive ? "active" : "unactive"}>
									{item?.content}
								</NavLink>
							</li>
						)
					})}
				</ul>
			</div>

			<button className="myButton" onClick={goToSignInPage}>{btn}</button>
		</nav>
	)
}

export default NavBar
