const uploadFile = (req, res) => {
    if (!req.file) {
        return res.status(400).send('No se subió ningún archivo.');
    }
    // En un caso real, aquí podrías subirlo a S3 o procesarlo
    // Por ahora devolvemos la URL local
    const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

    res.status(200).json({
        message: 'Archivo subido correctamente',
        filename: req.file.filename,
        originalName: req.file.originalname,
        url: fileUrl,
        size: req.file.size
    });
};

module.exports = {
    uploadFile
};
