import About from "./components/About/About"
import Contacts from "./components/Contacts/Contacts";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header"
import Hero from "./components/Hero/Hero"
import Portfolio from "./components/Portfolio/Portfolio"
import Skills from "./components/Skills/Skills"
import ScrollProgress from "./components/UI/ScrollProgress/ScrollProgress";
import "./styles/variables.css"
import "./styles/dark-theme.css"
import "./styles/common.css";

function App() {
	return (
		<>
			<ScrollProgress/>
			<Header/>
			<Hero/>
			<About/>
			<Skills/>
			<Portfolio/>
			<Contacts/>
			<Footer/>
		</>
	)
}

export default App;





