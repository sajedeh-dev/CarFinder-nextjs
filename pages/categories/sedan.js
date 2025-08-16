import carsData from "../../data/carsData"
import CarList from "../../components/templates/CarList.js"

function Sedan() {
  const sedanCars = carsData.filter(car => car.category === "sedan");
  return (
    <CarList data={sedanCars}/>
  )
}

export default Sedan