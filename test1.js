var meineZahl = 5;
var meinString = "John";
var booking = {
  bookedAt: "2025-09-29Z11:45:33",
  price: 435.6,
  bookingID: "2345678"
}

booking.reservation = true;
booking.customerID = 55;

for (var parameter in booking) {
  console.log(booking[parameter]);
}
console.log(booking.bookedAt)

var meineKunden = ["John", 4, true, 4]
console.log(meineKunden[1]+meineKunden[3]);