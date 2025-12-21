import { logger } from "../config/logger.js";

// service giá bán (bạn đã có/hoặc tạo theo phần trước)
import { giaBanService } from "../services/giaban.service.js";

// DTOs
import { CreateGiaBanDTO } from "../dtos/giaban/create-giaban.dto.js";
import { UpdateGiaBanDTO } from "../dtos/giaban/update-giaban.dto.js";

// Validators
import { validateCreateGiaBan } from "../validators/giaban/create-giaban.validator.js";
import { validateUpdateGiaBan } from "../validators/giaban/update-giaban.validator.js";

export const GiaBanController = {
  // GET /GiaBans/current/:MaHang
  getCurrentPrice: async (req, res) => {
    const MaHang = +req.params.MaHang;
    logger.info(`Controller: GET /GiaBans/current/${MaHang}`);

    try {
      const result = await giaBanService.getCurrentPrice(MaHang);
      res.json(result);
    } catch (err) {
      logger.error(`Controller Error: getCurrentPrice (${MaHang})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  // GET /GiaBans/history/:MaHang
  getPriceHistory: async (req, res) => {
    const MaHang = +req.params.MaHang;
    logger.info(`Controller: GET /GiaBans/history/${MaHang}`);

    try {
      const result = await giaBanService.getPriceHistory(MaHang);
      res.json(result);
    } catch (err) {
      logger.error(`Controller Error: getPriceHistory (${MaHang})`, err);
      res.status(500).json({ message: err.message });
    }
  },

  // GET /GiaBans/range?min=1000&max=5000
  getByPriceRange: async (req, res) => {
    const { min, max } = req.query;
    logger.info(`Controller: GET /GiaBans/range?min=${min}&max=${max}`);

    try {
      const result = await giaBanService.getByPriceRange(min, max);
      res.json(result);
    } catch (err) {
      logger.error("Controller Error: getByPriceRange", err);
      res.status(400).json({ message: err.message });
    }
  },

  // POST /GiaBans
  // body: { MaHang, NgayBD: "YYYY-MM-DD", Gia }
  addPrice: async (req, res) => {
    logger.info("Controller: POST /GiaBans");

    try {
      // VALIDATE
      const validData = validateCreateGiaBan(req.body);

      // DTO
      const dto = new CreateGiaBanDTO(validData);

      await giaBanService.addPrice(dto);
      res.status(201).json({ message: "Thêm giá thành công" });
    } catch (err) {
      logger.error("Controller Error: addPrice", err);
      res.status(400).json({ message: err.message });
    }
  },

  // PUT /GiaBans/:MaHang/:NgayBD
  // body: { Gia }
  updatePrice: async (req, res) => {
    const MaHang = req.params.MaHang;
    const NgayBD = req.params.NgayBD;
    logger.info(`Controller: PUT /GiaBans/${MaHang}/${NgayBD}`);

    try {
      // VALIDATE (khóa lấy từ params, giá lấy từ body)
      const validData = validateUpdateGiaBan(req.body, req.params);

      // DTO
      const dto = new UpdateGiaBanDTO(validData);

      await giaBanService.updatePrice(dto.MaHang, dto.NgayBD, dto.Gia);
      res.json({ message: "Cập nhật giá thành công" });
    } catch (err) {
      logger.error(`Controller Error: updatePrice (${MaHang}, ${NgayBD})`, err);
      res.status(400).json({ message: err.message });
    }
  },

  // DELETE /GiaBans/:MaHang/:NgayBD
  deletePrice: async (req, res) => {
    const MaHang = +req.params.MaHang;
    const NgayBD = req.params.NgayBD;
    logger.info(`Controller: DELETE /GiaBans/${MaHang}/${NgayBD}`);

    try {
      await giaBanService.deletePrice(MaHang, NgayBD);
      res.json({ message: "Xóa giá thành công" });
    } catch (err) {
      logger.error(`Controller Error: deletePrice (${MaHang}, ${NgayBD})`, err);
      res.status(400).json({ message: err.message });
    }
  },

  // GET /GiaBans/detail/:MaHang  (hàng hóa + giá hiện tại)
  getDetailWithPrice: async (req, res) => {
    const MaHang = +req.params.MaHang;
    logger.info(`Controller: GET /GiaBans/detail/${MaHang}`);

    try {
      const result = await giaBanService.getDetailWithPrice(MaHang);
      res.json(result);
    } catch (err) {
      logger.error(`Controller Error: getDetailWithPrice (${MaHang})`, err);
      res.status(404).json({ message: err.message });
    }
  },
};
