const Request = require("../models/request");

// POST /api/request/submit
exports.submitRequest = async (req, res) => {
    try {
        const request = new Request(req.body);
        await request.save();
        res.status(201).json({ message: "Permohonan berhasil dikirim" });
    } catch (error) {
        console.error("Error saving request:", error);
        res.status(500).json({ message: "Gagal menyimpan permohonan" });
    }
};

// GET /api/request
exports.getAllRequests = async (req, res) => {
    try {
        const requests = await Request.find().sort({ submittedAt: -1 }) // data terbaru dulu
        res.status(200).json(requests)
    } catch (error) {
        console.error("Error fetching requests:", error)
        res.status(500).json({ message: "Gagal mengambil data permohonan" })
    }
}

// PUT /api/request/:id
exports.updateRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await Request.findByIdAndUpdate(id, req.body, { new: true });
        if (!updated) {
            return res.status(404).json({ message: "Permohonan tidak ditemukan" });
        }
        res.status(200).json({ message: "Permohonan berhasil diperbarui" });
    } catch (error) {
        console.error("Error updating request:", error);
        res.status(500).json({ message: "Gagal memperbarui permohonan" });
    }
};

// DELETE /api/request/:id
exports.deleteRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Request.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ message: "Permohonan tidak ditemukan" });
        }
        res.status(200).json({ message: "Permohonan berhasil dihapus" });
    } catch (error) {
        console.error("Error deleting request:", error);
        res.status(500).json({ message: "Gagal menghapus permohonan" });
    }
};