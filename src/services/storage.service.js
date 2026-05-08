const ImageKit = require("imagekit");
const dotenv = require("dotenv");
dotenv.config();

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    urlEndpoint: "https://ik.imagekit.io/nxescvbx3s",
});

async function uploadFile(buffer, fileName = "my_file.jpg") {
    const result = await imagekit.upload({
        file: buffer.toString("base64"),
        fileName: fileName,
    });
    return result;
}

module.exports = { uploadFile };
