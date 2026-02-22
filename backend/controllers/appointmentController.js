import pool from "../config/db.js";

export const bookAppointment = async (req, res) => {

  try {

    const customer_id = req.user.id;
    const { staff_id, service_id, appointment_date, start_time } = req.body;

    const service = await pool.query(
      "SELECT duration FROM services WHERE id=$1",
      [service_id]
    );

    if (service.rows.length === 0) {
      return res.status(400).json({ message: "Service not found" });
    }

    const duration = service.rows[0].duration;

    const start = new Date(`2026-01-01T${start_time}`);
    const end = new Date(start.getTime() + duration * 60000);
    const end_time = end.toTimeString().slice(0, 5);

    const conflict = await pool.query(
      `SELECT * FROM appointments
       WHERE staff_id=$1
       AND appointment_date=$2
       AND status='booked'
       AND (
          start_time < $4 AND end_time > $3
       )`,
      [staff_id, appointment_date, start_time, end_time]
    );

    if (conflict.rows.length > 0) {
      return res.status(400).json({ message: "Staff not available at this time" });
    }

    const result = await pool.query(
      `INSERT INTO appointments
       (customer_id, staff_id, service_id, appointment_date, start_time, end_time)
       VALUES ($1,$2,$3,$4,$5,$6)
       RETURNING *`,
      [customer_id, staff_id, service_id, appointment_date, start_time, end_time]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMyAppointments = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT a.*, s.service_name, u.name AS staff_name
       FROM appointments a
       JOIN services s ON a.service_id = s.id
       JOIN users u ON a.staff_id = u.id
       WHERE a.customer_id = $1
       ORDER BY appointment_date, start_time`,
      [req.user.id]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getStaffAppointments = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT a.*, s.service_name, u.name AS customer_name
       FROM appointments a
       JOIN services s ON a.service_id = s.id
       JOIN users u ON a.customer_id = u.id
       WHERE a.staff_id = $1
       ORDER BY appointment_date, start_time`,
      [req.user.id]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const cancelAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "UPDATE appointments SET status='cancelled' WHERE id=$1",
      [id]
    );

    res.json({ message: "Appointment cancelled" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};