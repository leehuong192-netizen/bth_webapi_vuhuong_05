import { pool } from "../config/db.js";

export const giaBanRepository = {
  async getCurrentPrice(MaHang) {
    const [rows] = await pool.query(
      "SELECT * FROM GIABAN WHERE MaHang=? ORDER BY NgayBD DESC LIMIT 1",
      [MaHang]
    );
    return rows[0] || null;
  },

  async getHistory(MaHang) {
    const [rows] = await pool.query(
      "SELECT * FROM GIABAN WHERE MaHang=? ORDER BY NgayBD DESC",
      [MaHang]
    );
    return rows;
  },

  async add(dto) {
    await pool.query(
      "INSERT INTO GIABAN (MaHang, NgayBD, Gia) VALUES (?, ?, ?)",
      [dto.MaHang, dto.NgayBD, dto.Gia]
    );
    return true;
  },

  async update(MaHang, NgayBD, Gia) {
    const [rs] = await pool.query(
      "UPDATE GIABAN SET Gia=? WHERE MaHang=? AND NgayBD=?",
      [Gia, MaHang, NgayBD]
    );
    return rs.affectedRows > 0;
  },

  async remove(MaHang, NgayBD) {
    const [rs] = await pool.query(
      "DELETE FROM GIABAN WHERE MaHang=? AND NgayBD=?",
      [MaHang, NgayBD]
    );
    return rs.affectedRows > 0;
  },

  async getByPriceRange(min, max) {
    const minN = Number(min);
    const maxN = Number(max);
    if (!Number.isFinite(minN) || !Number.isFinite(maxN)) throw new Error("min/max phải là số");

    // Lấy giá hiện tại bằng subquery max(NgayBD)
    const [rows] = await pool.query(
      `
      SELECT h.*, g.Gia AS GiaHienTai, g.NgayBD
      FROM HANGHOA h
      JOIN GIABAN g
        ON g.MaHang = h.MaHang
       AND g.NgayBD = (SELECT MAX(g2.NgayBD) FROM GIABAN g2 WHERE g2.MaHang = h.MaHang)
      WHERE g.Gia BETWEEN ? AND ?
      ORDER BY g.Gia ASC
      `,
      [minN, maxN]
    );
    return rows;
  },

  async getDetailWithPrice(MaHang) {
    const [rows] = await pool.query(
      `
      SELECT h.*, g.Gia AS GiaHienTai, g.NgayBD
      FROM HANGHOA h
      LEFT JOIN GIABAN g
        ON g.MaHang = h.MaHang
       AND g.NgayBD = (SELECT MAX(g2.NgayBD) FROM GIABAN g2 WHERE g2.MaHang = h.MaHang)
      WHERE h.MaHang = ?
      `,
      [MaHang]
    );
    return rows[0] || null;
  },
};
