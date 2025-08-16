import carsData from "../../data/carsData"
import CarList from "../../components/templates/CarList.js"

function Sport() {
  const sportCars = carsData.filter(car => car.category === "sport");
  return (
    <CarList data={sportCars}/>
  )
}

export default Sport