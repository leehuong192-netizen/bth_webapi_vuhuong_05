export class CreateLoaiHangDTO {
  constructor({ TenLoai, MoTa = null, TrangThai = 1 }) {
    this.TenLoai = TenLoai;
    this.MoTa = MoTa;
    this.TrangThai = TrangThai;
  }
}
