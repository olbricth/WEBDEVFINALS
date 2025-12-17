//package com.jasminn1.CRUD.Controller;



//import com.jasminn1.CRUD.Class.Car;
//import com.jasminn1.CRUD.Repository.CarRepository;
//import org.springframework.web.bind.annotation.*;


//import java.util.List;


//@RestController
//@RequestMapping("/api/cars")
// class CarRestController {


    //private final CarRepository carRepository;


    //public CarRestController(CarRepository carRepository) {
       // this.carRepository = carRepository;
   // }


    // GET all cars
  //  @GetMapping
  //  public List<Car> getAllCars() {
      //  return carRepository.findAll();
  //  }


    // GET car by ID
  //  @GetMapping("/{id}")
  //  public Car getCarById(@PathVariable("id") Long id) {  // Must match entity ID type
  //      return carRepository.findById(id)
   //             .orElseThrow(() -> new RuntimeException("Car not found"));
 //   }


    // POST - create a new car
   // @PostMapping
    //public Car createCar(@RequestBody Car car) {
    //    return carRepository.save(car);
  //  }


    // PUT - update a car
  // @PutMapping("/{id}")
   // public Car updateCar(@PathVariable("id") Long id, @RequestBody Car carDetails) {
    //    Car car = carRepository.findById(id)
     //           .orElseThrow(() -> new RuntimeException("Car not found"));


      //  car.setMake(carDetails.getMake());
      //  car.setModel(carDetails.getModel());
      //  car.setYear(carDetails.getYear());
       // car.setLicensePlateNumber(carDetails.getLicensePlateNumber());
       // car.setColor(carDetails.getColor());
       // car.setBodyType(carDetails.getBodyType());
      //  car.setEngineType(carDetails.getEngineType());
      // car.setTransmission(carDetails.getTransmission());


       // return carRepository.save(car);
   // }


    // DELETE a car
   // @DeleteMapping("/{id}")
   // public void deleteCar(@PathVariable("id") Long id) {
    //    carRepository.deleteById(id);
   // }
//}

