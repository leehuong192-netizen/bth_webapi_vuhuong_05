import { CreateLoaiHangDTO } from "../dtos/loaihang/create-loaihang.dto.js";
import { UpdateLoaiHangDTO } from "../dtos/loaihang/update-loaihang.dto.js";
import { loaihangService } from "../services/loaihang.service.js";
import { validateCreateLoaiHang } from "../validators/loaihang/create-loaihang.validator.js";
import { validateUpdateLoaiHang } from "../validators/loaihang/update-loaihang.validator.js";
import { logger } from "../config/logger.js";

export const loaiHangController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /LoaiHangs");
      const list = await loaihangService.getAll();
      res.json(list);
    } catch (err) {
      logger.error("Controller Error: getAll LoaiHang", err);
      res.status(500).json({ message: err.message });
    }
  },

  getById: async (req, res) => {
    const id = +req.params.MaLoai;
    try {
      logger.info(`Controller: GET /LoaiHangs/${id}`);
      const item = await loaihangService.getById(id);
      res.json(item);
    } catch (err) {
      logger.error(`Controller Error: getById LoaiHang (${id})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  create: async (req, res) => {
    try {
      logger.info("Controller: POST /LoaiHangs");
      const validData = validateCreateLoaiHang(req.body);
      const dto = new CreateLoaiHangDTO(validData);
      const created = await loaihangService.create(dto);
      res.status(201).json(created);
    } catch (err) {
      logger.error("Controller Error: create LoaiHang", err);
      res.status(400).json({ message: err.message });
    }
  },

  update: async (req, res) => {
    const id = +req.params.MaLoai;
    try {
      logger.info(`Controller: PUT /LoaiHangs/${id}`);
      const validData = validateUpdateLoaiHang(req.body);
      const dto = new UpdateLoaiHangDTO(validData);
      const updated = await loaihangService.update(id, dto);
      res.json(updated);
    } catch (err) {
      logger.error(`Controller Error: update LoaiHang (${id})`, err);
      res.status(400).json({ message: err.message });
    }
  },

  delete: async (req, res) => {
    const id = +req.params.MaLoai;
    try {
      logger.info(`Controller: DELETE /LoaiHangs/${id}`);
      const result = await loaihangService.delete(id);
      res.json(result);
    } catch (err) {
      logger.error(`Controller Error: delete LoaiHang (${id})`, err);
      res.status(404).json({ message: err.message });
    }
  },
};
