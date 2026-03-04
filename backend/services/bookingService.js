import { query } from "../database/mysqlClient.js";

export const getCustomerBookings = async (customerId) => {
  const sql = `
    SELECT b.id,
           b.service_type,
           b.booking_date,
           b.booking_time,
           b.status,
           p.name AS provider_name
    FROM bookings b
    LEFT JOIN providers p ON p.id = b.provider_id
    WHERE b.customer_id = ?
    ORDER BY b.booking_date DESC
  `;

  const rows = await query(sql, [customerId]);

  return rows;
};