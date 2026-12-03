const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public/productImages');
    },
    filename: function (req, file, cb) {
        const ext = path.extname(file.originalname);
        cb(null, Date.now() + ext);
    }
});

const imageFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        return cb(null, true);
    }
    const error = new Error('Only image files are allowed');
    error.status = 400;
    cb(error);
};

const upload = multer({
    storage: storage,
    fileFilter: imageFilter
});

module.exports = upload;
