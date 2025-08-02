
import { Outlet } from "react-router-dom"
import NavBar from "../components/NavBar/NavBar"
import Footer from "../components/Footer/Footer"

const Root = () => {
	return (
		<>
			<NavBar items={[
				{ content: "Home", url: "/" },
				{ content: "About", url: "/about" },
			]} logo={"Your Name"} btn={"Sign In"} show={true} />
			<Outlet />
			<Footer desc="© 2025 Blogs , vica web solutions" />
		</>
	)
}

export default Root
