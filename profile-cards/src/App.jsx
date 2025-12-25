import './App.css'
import c1 from "./assets/c1.avif";
import c2 from "./assets/c2.avif";
import c3 from "./assets/c3.avif";
import c4 from "./assets/c4.jpeg";
import ProfileCard from './profilecard'

function App() {

  return (
    <>
    <div className="container">
      <ProfileCard
        img={c1}
        name="Emma Johnson"
        role="UI/UX Designer"
        desc="Creative designer with strong passion for user experience."
      />

      <ProfileCard
        img={c2}
        name="Sanfus Müller"
        role="Frontend Developer"
        desc="Frontend developer skilled in React and modern web design."
      />

      <ProfileCard
        img={c3}
        name="Isabella Rossi"
        role="Data Analyst"
        desc="Data enthusiast who loves turning data into insights."
      />

      <ProfileCard
        img={c4}
        name="Chloe Dubois"
        role="Product Manager"
        desc="Ensuring product success through research and strategy."
      />
    </div>

    </>
  )
}

export default App
