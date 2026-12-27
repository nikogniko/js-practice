// 10 - Closer Look at Functions

// Plan:

// Default Parameters
//

'use strict';

//
// Default Parameters
//

console.log(`----- Default Parameters -----`);

const bookings = [];

const createBooking = function (
  flightNum,
  numPassengers = 1,
  price = 199 * numPassengers, // can use previous parameters to set default values
) {
  // numPassengers ||= 1; // old way of setting default values

  const booking = {
    flightNum,
    numPassengers,
    price,
  };
  console.log(booking);
  bookings.push(booking);
};

createBooking('LH123');
createBooking('LH123', 2, 800);
createBooking('LH123', 2);
createBooking('LH123', undefined, 1000);
