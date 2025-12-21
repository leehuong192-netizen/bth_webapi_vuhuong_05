const isInt = (v) => Number.isInteger(v);
const isNumber = (v) => typeof v === "number" && Number.isFinite(v);

export function validateCreateGiaBan(body) {
  const { MaHang, NgayBD, Gia } = body;

  if (!isInt(MaHang)) throw new Error("MaHang phải là số nguyên");
  if (!NgayBD || typeof NgayBD !== "string") throw new Error("NgayBD là bắt buộc (YYYY-MM-DD)");
  if (!isNumber(Gia) || Gia < 0) throw new Error("Gia phải là number >= 0");

  // check format YYYY-MM-DD đơn giản
  if (!/^\d{4}-\d{2}-\d{2}$/.test(NgayBD)) throw new Error("NgayBD sai định dạng YYYY-MM-DD");

  return { MaHang, NgayBD, Gia };
}
