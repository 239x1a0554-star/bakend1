import { query, pool } from "../database/mysqlClient.js";

export const getProviderReviews = async (providerId) => {
  const sql = `
    SELECT r.rating,
           r.review_text,
           r.created_at,
           u.name AS user_name,
           b.service_type
    FROM reviews r
    LEFT JOIN users u ON u.id = r.user_id
    LEFT JOIN bookings b ON b.id = r.booking_id
    WHERE r.provider_id = ?
  `;

  const rows = await query(sql, [providerId]);

  return rows;
};

export const addReview = async (review) => {
  // check for existing review for this booking
  const existing = await query(
    "SELECT id FROM reviews WHERE booking_id = ? LIMIT 1",
    [review.booking_id]
  );

  if (existing && existing.length) {
    throw new Error("Review already submitted for this booking");
  }

  // insert review
  const insertSql = `
    INSERT INTO reviews (booking_id, provider_id, user_id, rating, review_text, created_at)
    VALUES (?, ?, ?, ?, ?, NOW())
  `;

  const [result] = await pool.execute(insertSql, [
    review.booking_id,
    review.provider_id,
    review.user_id || null,
    review.rating,
    review.review_text,
  ]);

  const insertedId = result.insertId;

  const inserted = await query(
    `SELECT r.rating, r.review_text, r.created_at, u.name AS user_name, b.service_type
     FROM reviews r
     LEFT JOIN users u ON u.id = r.user_id
     LEFT JOIN bookings b ON b.id = r.booking_id
     WHERE r.id = ?`,
    [insertedId]
  );

  return inserted;
};