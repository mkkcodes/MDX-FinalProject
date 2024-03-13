const { S3Client, DeleteObjectCommand } = require("@aws-sdk/client-s3");
const multer = require('multer');
const multerS3 = require('multer-s3');
require('dotenv').config();
const path = require('path');

const s3Client = new S3Client({
    region: 'eu-west-2',
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
});

const upload = multer({
    storage: multerS3({
        s3: s3Client,
        bucket: 'mdx-final-project',
        acl: 'public-read', // if you want the uploaded files to be publicly readable
        metadata: function (req, file, cb) {
            cb(null, { fieldName: file.fieldname });
        },
        //TODO add a key to the file to be unique
        key: function (req, file, cb) {
            cb(null, Date.now().toString() + file.originalname) // append the timestamp to the file name
        },
        contentType: multerS3.AUTO_CONTENT_TYPE, // set ContentType automatically based on file type (so that it is not downloaded automatically in browser)
    }),
    limits: {
        fileSize: 5 * 1024 * 1024, // keep images size < 5 MB
    },
});


const deleteImage = async (key) => {
    try {
        const params = {
            Bucket: 'mdx-final-project',
            Key: key
        }
        await s3Client.send(new DeleteObjectCommand(params));
    } catch (error) {
        console.log('Error deleting image from S3', error);
    }
}

module.exports = { upload, deleteImage };