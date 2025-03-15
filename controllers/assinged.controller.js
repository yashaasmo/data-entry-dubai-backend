const User = require('../models/user.model')

const assingedProjectUser = async (req, res) => {
    try {
        const { projectId, userId,startDate,endDate } = req.body;

        if (!projectId || !userId || !startDate || !endDate) {
            return res.status(400).json({ message: 'Please provide valid projectId,userId,startDate,endDate' });
        }

        // Check if user exists
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Update user's project details
        await User.findByIdAndUpdate(userId, {
            $set: {
                "project.projectId": projectId,
                "project.projectStatus": "active",
                "project.assignedDate": new Date(),
                "project.startDate": startDate,
                "project.endDate": endDate
            }
        });

        return res.status(200).json({ message: 'Project assigned to user successfully' });
    } catch (error) {
        console.log("Error", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};


module.exports = {assingedProjectUser}