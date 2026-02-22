import pool from "../config/db.js";

export const getDashboardStats = async (req, res) => {
  try {

    // Total users
    const totalUsers = await pool.query(
      "SELECT COUNT(*) FROM users"
    );

    // Total staff
    const totalStaff = await pool.query(
      "SELECT COUNT(*) FROM users WHERE role='staff'"
    );

    // Total customers
    const totalCustomers = await pool.query(
      "SELECT COUNT(*) FROM users WHERE role='customer'"
    );

    // Total services
    const totalServices = await pool.query(
      "SELECT COUNT(*) FROM services"
    );

    // Total appointments
    const totalAppointments = await pool.query(
      "SELECT COUNT(*) FROM appointments"
    );

    // Today's appointments
    const todayAppointments = await pool.query(
      "SELECT COUNT(*) FROM appointments WHERE appointment_date = CURRENT_DATE"
    );

    // Cancelled appointments
    const cancelledAppointments = await pool.query(
      "SELECT COUNT(*) FROM appointments WHERE status='cancelled'"
    );

    res.json({
      total_users: totalUsers.rows[0].count,
      total_staff: totalStaff.rows[0].count,
      total_customers: totalCustomers.rows[0].count,
      total_services: totalServices.rows[0].count,
      total_appointments: totalAppointments.rows[0].count,
      today_appointments: todayAppointments.rows[0].count,
      cancelled_appointments: cancelledAppointments.rows[0].count
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};