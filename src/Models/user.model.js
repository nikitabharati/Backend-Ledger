import { mongoose } from "mongoose";
import bcrypt from "bcryptjs";

// UserSchema

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required to start"],
      trim: true,
      lowercase: true,
      unique: [true, "Email already exists"],
      //   To validate the email
      match: [
        /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
        "Please enter a valid Email !",
      ],
    },
    name: {
      type: String,
      required: [true, "Please enter your name"],
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: [6, "Password should have minimum  6 characters"],
      select: false,
    },
    systemUser: {
      type: Boolean,
      default: false,
      immutable: true,
      select: false,
    },
  },
  { Timestamps: true }
);

// Using a pre-hook to run operations before the data gets stored in db -> the hpassword gets hashed before it gets stored in the db
// Do not use arrow function here since this.something-> undefined

userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }
  const hash = await bcrypt.hash(this.password, 10);
  this.password = hash;
  return;
});

// Compares the hash of the password already stored
userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

// Creating the model
export const userModel = mongoose.model("user", userSchema);
