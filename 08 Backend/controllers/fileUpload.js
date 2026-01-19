const File = require("../model/File");

//localFileUpload handler
exports.localFileUpload = async (req, res) => {
    try{
        //fetch file from request
        const file = req.files.file;
        console.log("FILE AAGYI JEE ->", file);

        //create the server file path where i want to store files
        let path = __dirname + "/files/" + Date.now() + `.${file.name.split('.')[1]}`;
        console.log("PATH ->", path);

        //move file to the created server path
        file.mv(path, (err) => {
            console.log(err);
        });

        //response me send kr diya
        res.json({
            success: true,
            message: "Local File Uploaded Successfully",
        });
    }
    catch(err) {
        console.log("Not able to upload file");
        console.log(err)
    }
}
