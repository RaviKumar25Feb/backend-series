//import model
const Post = require("../model/postModel")
const Comment = require("../model/commentModel")

//business logic
exports.createComment = async (req, res) => {
    try{
        //fetch data from req ki body
        const {post, user, body} = req.body;
        //create a comment object
        const comment = new Comment({post, user, body})
        //save the new comment into the db
        const savedComment = await comment.save();

        //find the post by ID, add new comment to it's comment array
        const updatedPost = await Post.findByIdAndUpdate(post, {$push: {comments: savedComment._id}}, {new: true})
        .populate("comments") //populate the comment array with comment document
        .exec();

        res.status(201).json({
            post: updatedPost
        });

    }
    catch(error){
        return res.status(500).json({
            error: "Error while creating comment"
        })
    }
}