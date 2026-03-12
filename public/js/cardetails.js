document.addEventListener('DOMContentLoaded', () => {
  const carId = localStorage.getItem('selectedCarId');
  if (!carId) {
    window.location.href = 'buy.html';
    return;
  }
  fetch('/JS/cars.json')
    .then(response => response.json())
    .then(cars => {
      const car = cars.find(c => c.id === Number(carId));
      if (!car) {
        window.location.href = 'buy.html';
        return;
      }
      document.getElementById('carImage').src = car.image;
      document.getElementById('carImage').alt = car.name;
      document.getElementById('carName').textContent = car.name;
      document.getElementById('carColor').textContent = 'Color: ' + car.color;
      document.getElementById('carPrice').textContent = '₹' + car.price.toLocaleString('en-IN');
      document.getElementById('carDescription').textContent = car.description;
      document.getElementById('carType').textContent = car.type;
      document.getElementById('carFuel').textContent = car.fuel;
      document.getElementById('carEngine').textContent = car.engine;
      document.getElementById('carSeats').textContent = car.seats;
      document.getElementById('carMileage').textContent = car.mileage;
      document.getElementById('carPower').textContent = car.horsepower;
      document.getElementById('carTopspeed').textContent = car.topspeed;
    })
    .catch(err => {
      console.error('Error loading car details:', err);
      window.location.href = 'buy.html';
    });
  document.getElementById('btnBack').addEventListener('click', () => {
    window.location.href = 'buy.html';
  });
  document.getElementById('btnBuy').addEventListener('click', () => {
    alert('Thank you! We will contact you soon for purchase.');
  });
});
