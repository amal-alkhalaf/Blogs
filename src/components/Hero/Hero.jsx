import './Hero.css'

const Hero = ({ address, descrip, txt, btn }) => {
	return (
		<div className='hero'>
			<div className='container'>
				<div className="head">
					<h1>{address}</h1>
					<p>{descrip}</p>
				</div>
				{(txt && btn) && <form action="">
					<input type="email" className='Email' placeholder={txt} />
					<input type="submit" value={btn} className='myButton'/>
				</form>}
			</div>
		</div>
	)
}

export default Hero
