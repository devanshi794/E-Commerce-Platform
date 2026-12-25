import multer from "multer";
import path from "path";
import fs from "fs";

if (!fs.existsSync("uploads")) {
    fs.mkdirSync("uploads");
}

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "uploads/");

    },

    filename: (req, file, cb) => {

        const fileName =
            Date.now() + path.extname(file.originalname);

        file.path = `/uploads/${fileName}`;

        cb(null, fileName);

    }

});

const fileFilter = (req, file, cb) => {

    if (file.mimetype.startsWith("image/")) {

        cb(null, true);

    }

    else {

        cb(new Error("Only image files are allowed"), false);

    }

};

const upload = multer({

    storage,
    fileFilter

});

export default upload;