import pool from "../config/db.js";
import bcrypt from "bcrypt";

export const createStaff = async (req, res) => {

  const { name, email, password } =req.body;

  try {

    // 🔐 Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Insert staff into users table
    const result = await pool.query(
      `INSERT INTO users (name,email,password,role)
       VALUES ($1,$2,$3,'staff')
       RETURNING id,name,email,role`,
      [name, email, hashedPassword]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// ✅ Get services assigned to a staff
export const getStaffServices = async (req, res) => {

  const { staffId } = req.params;

  try {

    const result = await pool.query(
      `SELECT s.*
       FROM services s
       JOIN staff_services ss ON s.id = ss.service_id
       WHERE ss.staff_id = $1`,
      [staffId]
    );

    res.json(result.rows);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Assign service to staff
export const assignServiceToStaff = async (req, res) => {

  const { staff_id, service_id } = req.body;

  try {

    const result = await pool.query(
      `INSERT INTO staff_services (staff_id, service_id)
       VALUES ($1,$2)
       RETURNING *`,
      [staff_id, service_id]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};