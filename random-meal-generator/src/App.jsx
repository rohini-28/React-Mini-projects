import MealCard from './components/MealCard'
import { useEffect, useState } from 'react'

function App() {
 const [meal,setMeal]=useState(null);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState(false);

 const fetchMeal=()=>{
  setLoading(true);
   fetch('https://www.themealdb.com/api/json/v1/1/random.php')
   .then((res)=>res.json())
   .then(data=>{
    setMeal(data.meals[0]);
    setError(false);
   })
   .catch(()=>setError(true))
   .finally(()=>setLoading(false));
 };
 useEffect(()=>{
  fetchMeal();
 },[]);

  return (
    <div className='app'>
        <h1>🍽️ Random Meal Generator</h1>
        {loading && <p>Loading Meal ....</p>}
        {error && <p>Something went wrong .please try again.</p>}
        {meal && <MealCard meal={meal} />}
        <button onClick={fetchMeal}>Get Another Meal</button>
    </div>
  )
}

export default App
