import cars from "../libs/carData.js"

// getting all cars data 
export const getCarsData = (req, res) => {
    return res.status(200).json({
        message: "successfully get all car data",
        data: cars
    })
}

// getting car data on particular id basis 
export const getCarDataById = (req, res) => {
    const id = Number(req.params.id)  // convert to number

    const carData = cars.find(car => car.id === id)

    if (carData) {
        return res.status(200).json({
            message: "successfully retrieve car data",
            data: carData
        })
    } else {
        return res.status(404).json({
            error: "data not found"
        })
    }
}