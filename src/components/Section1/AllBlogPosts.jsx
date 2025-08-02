import "./AllBlogPosts.css"
const AllBlogPosts = ({cards,title }) => {
	return (
		<div className="allblogs">
			<h1>{title}</h1>
			<div className="cards">
				{cards?.map((card, index) => {
					return (
							<div key={index}>{card}</div>
					)
				})}
			</div>
		</div>
	)
}

export default AllBlogPosts
