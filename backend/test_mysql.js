import { pool } from "./database/mysqlClient.js";
import { getCustomerBookings } from "./services/bookingService.js";
import { getProviderReviews, addReview } from "./services/reviewServices.js";

const run = async () => {
  try {
    console.log("Testing MySQL connection...");
    const [rows] = await pool.execute("SELECT 1 AS ok");
    console.log("Connection test result:", rows);

    console.log("\nSample getCustomerBookings(1):");
    const bookings = await getCustomerBookings(1);
    console.log(bookings);

    console.log("\nSample getProviderReviews(1):");
    const reviews = await getProviderReviews(1);
    console.log(reviews);

    // Note: addReview is demonstrated but commented out because it writes to DB
    // const newReview = { booking_id: 1, provider_id: 1, user_id: 1, rating: 5, review_text: 'Great' };
    // const added = await addReview(newReview);
    // console.log('Inserted review:', added);

    await pool.end();
  } catch (err) {
    console.error('Test failed:', err.message || err);
    process.exitCode = 1;
  }
};

run();
