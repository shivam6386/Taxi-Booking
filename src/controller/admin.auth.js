

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const marketingModel = require('../model/marketing.model');


const registerMarketing = async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword } = req.body;

    // Check required fields
    if (!fullName || !email || !password || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }



    
    // Check password match
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

     const existingUser = await marketingModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }
    
 const hashedPassword = await bcrypt.hash(password, 10);

    const createMarketing=await marketingModel.create({
     
    fullName,
    email,
    password:hashedPassword,
    });

    // Success response
    return res.status(200).json({
      success: true,
      message: "Signup successful",
       id:createMarketing._id,
      fullName,
      email,
    });

  } catch (error) {
    console.error("Register Marketing Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const loginAdmin = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }
 
    email = email.trim().toLowerCase();

    const admin = await marketingModel.findOne({ email });

    if (!admin) {
      return res.status(400).json({
        success: false,
        message: "Invalid email ",
      });
    }

 
    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

  
    const adminToken = jwt.sign(
      {
        id: admin._id,
        email: admin.email,
       
      },
      process.env.JWT_KEY,
      { expiresIn: "1h" }
    );

  
    res.cookie("token", adminToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        id: admin._id,
        firstName: admin.firstName,
        email: admin.email,
      },
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};





module.exports={registerMarketing,loginAdmin }