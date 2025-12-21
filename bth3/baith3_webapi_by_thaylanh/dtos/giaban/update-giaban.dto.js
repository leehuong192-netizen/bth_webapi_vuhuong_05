export class UpdateGiaBanDTO {
  constructor({ MaHang, NgayBD, Gia }) {
    this.MaHang = MaHang;   // int
    this.NgayBD = NgayBD;   // YYYY-MM-DD
    this.Gia = Gia;         // number >= 0
  }
}
