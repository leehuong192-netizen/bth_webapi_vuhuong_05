import { pool } from "../config/db.js";

export const loaihangRepository = {
  async getAll() {
    const [rows] = await pool.query("SELECT * FROM LOAIHANG ORDER BY MaLoai DESC");
    return rows;
  },

  async getById(MaLoai) {
    const [rows] = await pool.query("SELECT * FROM LOAIHANG WHERE MaLoai = ?", [MaLoai]);
    return rows[0] || null;
  },

  async create(dto) {
    const [rs] = await pool.query(
      "INSERT INTO LOAIHANG (TenLoai, MoTa, TrangThai) VALUES (?, ?, ?)",
      [dto.TenLoai, dto.MoTa, dto.TrangThai]
    );
    return rs.insertId;
  },

  async update(MaLoai, dto) {
    const fields = [];
    const values = [];

    if (dto.TenLoai !== undefined) { fields.push("TenLoai=?"); values.push(dto.TenLoai); }
    if (dto.MoTa !== undefined) { fields.push("MoTa=?"); values.push(dto.MoTa); }
    if (dto.TrangThai !== undefined) { fields.push("TrangThai=?"); values.push(dto.TrangThai); }

    if (fields.length === 0) return false;

    values.push(MaLoai);
    const [rs] = await pool.query(`UPDATE LOAIHANG SET ${fields.join(", ")} WHERE MaLoai=?`, values);
    return rs.affectedRows > 0;
  },

  async delete(MaLoai) {
    // Nếu muốn soft delete: đổi thành UPDATE TrangThai=0
    const [rs] = await pool.query("DELETE FROM LOAIHANG WHERE MaLoai=?", [MaLoai]);
    return rs.affectedRows > 0;
  },
};
