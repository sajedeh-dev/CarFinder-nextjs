import carsData from "../../data/carsData"
import CarList from "../../components/templates/CarList.js"

function Hatchback() {
  const hatchbackCar = carsData.filter(car => car.category === "hatchback");
  return (
    <CarList data={hatchbackCar}/>
  )
}

export default Hatchback