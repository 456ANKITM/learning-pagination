import User from "../models/User.js";


// CREATE USER
export const createUser = async (req, res) => {
  try {
    const { name, email, age } = req.body;

    const user = await User.create({
      name,
      email,
      age,
    });

    res.status(201).json({
      success: true,
      message: "User created",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};




// GET USERS WITH PAGINATION
export const getUsers = async (req, res) => {
  try {

    // page number
    const page = Number(req.query.page);

    // how many users per page
    const limit = Number(req.query.limit) ;

    // skip formula
    const skip = (page - 1) * limit;

    // get paginated users
    const users = await User.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    // total users in database
    const totalUsers = await User.countDocuments();

    res.status(200).json({
      success: true,

      currentPage: page,

      limit,

      totalUsers,

      totalPages: Math.ceil(totalUsers / limit),

      users,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};