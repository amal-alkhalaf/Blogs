
import { TfiArrowTopRight } from "react-icons/tfi"
import Card from "../components/Card/Card"
import Hero from "../components/Hero/Hero"
import AllBlogPosts from "../components/Section1/AllBlogPosts"
import card1 from "/Blogs/card1.png"
import card2 from "/Blogs/card2.png"
import card3 from "/Blogs/card3.png"
import card4 from "/Blogs/card4.png"
import card5 from "/Blogs/card5.png"
import card6 from "/Blogs/card6.png"

const Home = () => {
	const address = "Stories and interviews"
	const desc = "Subscribe to learn about new product features, the latest in technology, solutions, and updates."
	const txt = "Enter your email"

	const name1="Alec Whitten • 1 Jan 2023"
	const name2="Demi WIlkinson • 1 Jan 2023"
	const name3="Candice Wu • 1 Jan 2023"
	const name4="Natali Craig • 1 Jan 2023"
	const name5="Drew Cano • 1 Jan 2023"
	const name6="Orlando Diggs • 1 Jan 2023"

	const title1="Bill Walsh leadership lessons"
	const title2="PM mental models"
	const title3="What is Wireframing?"
	const title4="How collaboration makes us better designers"
	const title5="Our top 10 Javascript frameworks to use"
	const title6="Podcast: Creating a better CX Community"

	const descrip1="Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?"
	const descrip2="Mental models are simple expressions of complex processes or relationships."
	const descrip3="Introduction to Wireframing and its Principles. Learn from the best in the industry."
	const descrip4="Collaboration can make our teams stronger, and our individual designs better."
	const descrip5="JavaScript frameworks make development easy with extensive features and functionalities."
	const descrip6="Starting a community doesn’t need to be complicated, but how do you get started?"
	
	return (
		<div>
			<Hero address={address} descrip={desc} txt={txt} btn="Subscribe" />
			<AllBlogPosts title="All Blog Posts" cards={[
				<Card img={card1} name={name1} title={title1} descrip={descrip1} icon={<TfiArrowTopRight />} />,
				<Card img={card2} name={name2} title={title2} descrip={descrip2} icon={<TfiArrowTopRight />} />,
				<Card img={card3} name={name3} title={title3} descrip={descrip3} icon={<TfiArrowTopRight />} />,
				<Card img={card4} name={name4} title={title4} descrip={descrip4} icon={<TfiArrowTopRight />} />,
				<Card img={card5} name={name5} title={title5} descrip={descrip5} icon={<TfiArrowTopRight />} />,
				<Card img={card6} name={name6} title={title6} descrip={descrip6} icon={<TfiArrowTopRight />} />,
			]} />
		</div>
	)
}

export default Home
