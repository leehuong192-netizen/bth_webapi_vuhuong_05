export function validateUpdateLoaiHang(body) {
  const { TenLoai, MoTa, TrangThai } = body;

  if (TenLoai !== undefined) {
    if (typeof TenLoai !== "string" || !TenLoai.trim()) throw new Error("TenLoai không hợp lệ");
  }
  if (MoTa !== undefined) {
    if (MoTa !== null && typeof MoTa !== "string") throw new Error("MoTa phải là string hoặc null");
  }
  if (TrangThai !== undefined) {
    if (![0, 1, true, false].includes(TrangThai)) throw new Error("TrangThai phải là 0/1 hoặc true/false");
  }

  return {
    ...(TenLoai !== undefined ? { TenLoai: TenLoai.trim() } : {}),
    ...(MoTa !== undefined ? { MoTa: MoTa === null ? null : MoTa.trim() } : {}),
    ...(TrangThai !== undefined
      ? { TrangThai: TrangThai === true ? 1 : TrangThai === false ? 0 : Number(TrangThai) }
      : {}),
  };
}
