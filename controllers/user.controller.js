const User = require("../models/user.model");
const NewPatient = require("../models/newPatient.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    try {
        // Destructure all possible fields from the request body
        const { fullName, phone, email, password, startTime, endTime, remark, projectName, branchName } = req.body;

        // --- CORRECTED VALIDATION: Only check for the 4 required fields ---
        if (!fullName || !phone || !email || !password) {
            return res.status(400).json({ message: "Please provide Name, Phone, Email, and Password." });
        }

        // Check for existing user by email
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "User already exists with this email", errorCode: "USER_EXISTS" });
        }

        // Check for existing user by phone
        let phoneUser = await User.findOne({ phone });
        if (phoneUser) {
            return res.status(400).json({ message: "User already exists with this phone number", errorCode: "PHONE_EXISTS" });
        }

        // Hash password
        // const salt = await bcrypt.genSalt(10);
        // const hashedPassword = await bcrypt.hash(password, salt);

        // --- CORRECTED: Create user, passing optional fields which can be null/undefined ---
        user = new User({
            fullName,
            phone,
            email,
            password,
            startTime, // This will be null if not provided by frontend
            endTime,   // This will be null if not provided by frontend
            remark,
            password,
            projectName,
            branchName
        });
        await user.save();

        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        console.error("Error during user registration:", error);
        res.status(500).json({ message: "Server error occurred. Please try again later.", errorCode: "SERVER_ERROR" });
    }
};

// Login API
// exports.login = async (req, res) => {
//   const { email, password } = req.body;

//   if (!email || !password) {
//     return res.status(400).json({ msg: "Please provide all required fields" });
//   }

//   try {
//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(401).json({ message: "Invalid credentials", errorCode: "INVALID_CREDENTIALS" });
//     }

//     // Check if account is active
//     if (user.status !== 'active') {
//       return res.status(403).json({ 
//         message: "Account is inactive. Please contact administrator.",
//         errorCode: "ACCOUNT_INACTIVE" 
//       });
//     }

//     // Compare hashed password
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(401).json({ message: "Invalid credentials", errorCode: "INVALID_CREDENTIALS" });
//     }

//     // Generate JWT token
//     const token = jwt.sign(
//       { id: user._id, email: user.email, role: "user" },
//       process.env.JWT_SECRET,
//       { expiresIn: "24h" }
//     );

//     res.status(200).json({ message: "Login successful", token });
//   } catch (error) {
//     console.error("Error during user login:", error.message);
//     res.status(500).json({ message: "Server error occurred. Please try again later.", errorCode: "SERVER_ERROR" });
//   }
// };

// exports.login = async (req, res) => {
//     const { email, password } = req.body;

//     if (!email || !password) {
//         return res.status(400).json({ msg: "Please provide all required fields" });
//     }

//     try {
//         const user = await User.findOne({ email });
//         if (!user) {
//             return res.status(401).json({ message: "Invalid credentials", errorCode: "INVALID_CREDENTIALS" });
//         }

//         // =================================================================
//         // ==> YEH NEW CHECK HAI: User ke active status ko check karein <==
//         // =================================================================
//         // Yahan 'active' string ko aap apne system ke hisab se change kar sakte hain
//         // (jaise 'Active', 'ACTIVE', etc.)
//         if (user.status !== 'Active') {
//             return res.status(403).json({
//                 message: "Your account is inactive or blocked. Please contact administrator.",
//                 errorCode: "ACCOUNT_INACTIVE"
//             });
//         }
//         // =================================================================
//         // ==> CHECK KHATAM <==
//         // =================================================================


//         // Compare hashed password
//         // const isMatch = await bcrypt.compare(password, user.password);
//         // if (!isMatch) {
//         //     return res.status(401).json({ message: "Invalid credentials", errorCode: "INVALID_CREDENTIALS" });
//         // }

//         if (password !== user.password) {
//             console.log(`LOGIN FAILED: Plain text password did not match for user ${email}.`);
//             console.log(`Form Password: ${password}, DB Password: ${user.password});
//             return res.status(401).json({ message: "Invalid credentials" }`);
//         }

//         // Generate JWT token including `role`
//         const token = jwt.sign(
//             { id: user._id, email: user.email, role: "user" }, // Include role
//             process.env.JWT_SECRET
//         );

//         res.status(200).json({ message: "Login successful", token });
//     } catch (error) {
//         console.error("Error during user login:", error.message);
//         res.status(500).json({ message: "Server error occurred. Please try again later.", errorCode: "SERVER_ERROR" });
//     }
// };

exports.login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ msg: "Please provide all required fields" });
    }

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials", errorCode: "INVALID_CREDENTIALS" });
        }

        if (user.status !== 'Active') {
            return res.status(403).json({
                message: "Your account is inactive or blocked. Please contact administrator.",
                errorCode: "ACCOUNT_INACTIVE"
            });
        }

        // 💡 Replace with bcrypt in production
        if (password !== user.password) {
            console.log(`LOGIN FAILED: Incorrect password for user ${email}`);
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // ✅ Block login on weekends for normal users
        const today = new Date().getDay(); // 0 = Sunday, 6 = Saturday
        // const today = 6;
        if ((today === 0 || today === 6) && user.role === 'user') {
            return res.status(403).json({
                message: "Login is not allowed on weekends.",
                errorCode: "WEEKEND_BLOCKED"
            });
        }

        // ✅ Calculate expiry time = midnight tonight (12:00 AM)
        const now = new Date();
        const midnight = new Date(now);
        midnight.setHours(24, 0, 0, 0); // today at 24:00 = tomorrow 00:00

        const expiresInSeconds = Math.floor((midnight - now) / 1000); // in seconds

        const token = jwt.sign(
            { id: user._id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            // { expiresIn: expiresInSeconds }
            { expiresIn: "8h" }

        );

        res.status(200).json({ message: "Login successful", token });

    } catch (error) {
        console.error("Error during user login:", error.message);
        res.status(500).json({
            message: "Server error occurred. Please try again later.",
            errorCode: "SERVER_ERROR"
        });
    }
};


exports.deactivateCurrentUser = async (req, res) => {
    try {
        // Get the user ID from the token. This is added by your authentication middleware (e.g., 'protect').
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({ message: "Not authorized." });
        }

        // Find the user and update their status to 'inactive'
        // { new: true } returns the updated document
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {
                status: 'inactive',
                // Optional: add an entry to history
                $push: {
                    updateHistory: {
                        updatedAt: new Date(),
                        updatedFields: { status: 'inactive' },
                        updatedBy: userId
                    }
                }
            },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found." });
        }

        res.status(200).json({ message: "Account has been successfully deactivated." });

    } catch (error) {
        console.error("Error deactivating user:", error);
        res.status(500).json({ message: "Server error while deactivating account." });
    }
};

exports.getOwnProfile = async (req, res) => {
    try {
        const id = req.user.id;

        if (!id) {
            return res.status(400).json({ message: "User ID not found in token" });
        }

        const user = await User.findById(id)

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "Fetched Successfully", data: user });
    } catch (error) {
        console.error("Error fetching user profile:", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

// This function should be in a file like controllers/userController.js
exports.getallUser = async (req, res) => {
    try {
        // --- 1. DESTRUCTURE ALL FILTERS FROM req.query ---
        const {
            search,
            status,
            projectName,
            branchName,
            startDate,
            endDate,
            page = 1,
            limit = 10
        } = req.query;

        // --- 2. BUILD THE DYNAMIC QUERY OBJECT ---
        const query = {};

        // General search for name and email
        if (search) {
            query.$or = [
                { fullName: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } }
            ];
        }

        // Filter by status ('Active' or 'Inactive')
        if (status) {
            query.status = status;
        }

        // Filter by project name (case-insensitive)
        if (projectName) {
            query.projectName = { $regex: projectName, $options: "i" };
        }

        // Filter by branch name (case-insensitive)
        if (branchName) {
            query.branchName = { $regex: branchName, $options: "i" };
        }

        // Filter by date range for the 'startTime' field
        if (startDate && endDate) {
            // Ensure the query covers the entire end day
            const endOfDay = new Date(endDate);
            endOfDay.setHours(23, 59, 59, 999);

            query.startTime = {
                $gte: new Date(startDate),
                $lte: endOfDay
            };
        } else if (startDate) {
            // Handle case where only a start date is provided
            query.startTime = { $gte: new Date(startDate) };
        } else if (endDate) {
            // Handle case where only an end date is provided
            const endOfDay = new Date(endDate);
            endOfDay.setHours(23, 59, 59, 999);
            query.startTime = { $lte: endOfDay };
        }

        // --- 3. APPLY PAGINATION ---
        const pageInt = parseInt(page);
        const limitInt = parseInt(limit);
        const skip = (pageInt - 1) * limitInt;

        // --- 4. EXECUTE QUERIES ---
        // First, count the total documents that match the filter criteria
        const totalUsers = await User.countDocuments(query);

        // Then, fetch the paginated documents
        const users = await User.find(query)
            .sort({ createdAt: -1 }) // Sort by newest first
            .skip(skip)
            .limit(limitInt);

        // --- 5. SEND THE RESPONSE ---
        res.status(200).json({
            message: "Fetched Successfully",
            users: { // Nesting the response to match the frontend expectation
                totalUsers,
                totalPages: Math.ceil(totalUsers / limitInt),
                currentPage: pageInt,
                users
            }
        });

    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

exports.getbyIdUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id)
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "Fetched Successfully", user });
    }
    catch (error) {
        console.error("Error fetching user profile:", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });

    }
}

exports.updateUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const updates = req.body;

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        const updatedFields = {};

        // Track changed fields
        for (let key in updates) {
            const newValue = updates[key];
            const currentValue = user[key];

            const isDate = currentValue instanceof Date || newValue instanceof Date;

            const isDifferent = isDate
                ? new Date(currentValue).toISOString() !== new Date(newValue).toISOString()
                : String(currentValue) !== String(newValue);

            if (isDifferent) {
                updatedFields[key] = newValue;
                user[key] = newValue;
            }
        }


        // Only push history if something was actually updated
        if (Object.keys(updatedFields).length > 0) {
            user.updateHistory.push({
                updatedAt: new Date(),
                updatedFields: updatedFields,
                updatedBy: req.userId || null  // optional
            });
        }

        await user.save();

        return res.status(200).json({ message: "User updated successfully" });

    } catch (err) {
        console.error("Update error:", err);
        return res.status(500).json({ message: "Server error", error: err.message });
    }
};


exports.deleteTasks = async (req, res) => {
  try {
    const { taskIds } = req.body; // Expecting an array of IDs: ["id1", "id2"]

    if (!taskIds || !Array.isArray(taskIds) || taskIds.length === 0) {
      return res.status(400).json({ message: "No task IDs provided" });
    }

    // Delete tasks where _id is in the taskIds array
    const result = await NewPatient.deleteMany({ _id: { $in: taskIds } });

    res.status(200).json({
      message: `${result.deletedCount} tasks deleted successfully`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

















































exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        // Check if the user exists
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Delete all NewPatient records associated with the user
        await NewPatient.deleteMany({ userId: id });

        // Delete the user
        await User.findByIdAndDelete(id);

        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        console.error("Error deleting user and associated patients:", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};


exports.updatePatientDetails = async (req, res) => {
    try {
        const patientId = req.params.id; // patient Mongo _id
        const updateData = req.body;

        // Optional: Validate logged-in user
        const userId = req.user.id;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Check if patient exists
        const existingPatient = await NewPatient.findById(patientId);
        if (!existingPatient) {
            return res.status(404).json({ message: "Patient not found" });
        }

        // Update only the fields provided
        const updatedPatient = await NewPatient.findByIdAndUpdate(
            patientId,
            { $set: updateData },
            { new: true }
        );

        res.status(200).json({
            message: "Patient details updated successfully",
            patient: updatedPatient,
        });
    } catch (error) {
        console.error("Update Error:", error);
        res
            .status(500)
            .json({ message: "Internal Server Error", error: error.message });
    }
};