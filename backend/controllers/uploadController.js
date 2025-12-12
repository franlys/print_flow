const multer = require('multer');
const path = require('path');
const File = require('../models/File');
const { createOrder } = require('./orderController');

// Configure storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Ensure this directory exists
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

// Init upload
const upload = multer({
    storage: storage,
    limits: { fileSize: 10000000 }, // 10MB limit
    fileFilter: (req, file, cb) => {
        checkFileType(file, cb);
    }
}).single('file'); // Expecting 'file' field name

// Check file type
function checkFileType(file, cb) {
    // Allowed ext
    const filetypes = /jpeg|jpg|png|pdf|doc|docx/;
    // Check ext
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    // Check mime
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb('Error: Solo se permiten imágenes y documentos (PDF, DOC).');
    }
}

// Upload File
const uploadFile = async (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ message: err });
        } else {
            if (req.file == undefined) {
                return res.status(400).json({ message: 'No se seleccionó ningún archivo.' });
            } else {
                try {
                    // Save to MongoDB
                    const newFile = await File.create({
                        userId: req.user.id,
                        originalName: req.file.originalname,
                        storedName: req.file.filename,
                        size: req.file.size,
                        type: req.file.mimetype,
                        status: 'pendiente'
                    });

                    // Create automated order
                    await createOrder(newFile, req.user.id);

                    return res.status(200).json({
                        message: 'Archivo subido correctamente',
                        file: newFile
                    });
                } catch (error) {
                    return res.status(500).json({ message: 'Error al guardar en base de datos', error: error.message });
                }
            }
        }
    });
};

module.exports = {
    uploadFile
};
