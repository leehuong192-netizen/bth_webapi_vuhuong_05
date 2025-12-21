export class CreateGiaBanDTO {
  constructor({ MaHang, NgayBD, Gia }) {
    this.MaHang = MaHang;
    this.NgayBD = NgayBD; // YYYY-MM-DD
    this.Gia = Gia;
  }
}
