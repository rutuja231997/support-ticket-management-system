const mongoose = require("mongoose");
const { jwt } = require("zod");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      min: 3,
    },
    lastName: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      min: 6,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true },
);

// get jwt function
userSchema.methods.getJWT = async function (expireTime) {
  const user = this;
  const _id = user._id;

  const token = await jwt.sign({ _id }, process.env.PRIVATE_KEY, {
    expiresIn: expireTime,
  });

  return token;
};

// validate password function
userSchema.methods.validatePassword = async function (PasswordInputByUser) {
  const user = this;
  const hashedPassword = user.password;

  const isPasswordValid = await bcrypt.compare(
    PasswordInputByUser,
    hashedPassword,
  );

  return isPasswordValid;
};

const User = mongoose.model("User", userSchema);
module.exports = User;
