import pool from "../config/db.js";

export const createService = async (req, res) => {

  const { service_name, description, price, duration } = req.body;

  try {

    const result = await pool.query(
      `INSERT INTO services (service_name, description, price, duration)
       VALUES ($1,$2,$3,$4)
       RETURNING *`,
      [service_name, description, price, duration]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getServices = async (req, res) => {

  try {

    const result = await pool.query(
      "SELECT * FROM services ORDER BY created_at DESC"
    );

    res.json(result.rows);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getServiceById = async (req, res) => {

  const { id } = req.params;

  try {

    const result = await pool.query(
      "SELECT * FROM services WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateService = async (req, res) => {

  const { id } = req.params;
  const { service_name, description, price, duration } = req.body;

  try {

    const result = await pool.query(
      `UPDATE services
       SET service_name=$1,
           description=$2,
           price=$3,
           duration=$4
       WHERE id=$5
       RETURNING *`,
      [service_name, description, price, duration, id]
    );

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteService = async (req, res) => {

  const { id } = req.params;

  try {

    await pool.query(
      "DELETE FROM services WHERE id=$1",
      [id]
    );

    res.json({ message: "Service deleted successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};