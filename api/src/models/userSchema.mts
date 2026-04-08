import mongoose, { model, Schema, type InferSchemaType } from "mongoose";
import type { UserDto } from "./userDto.mjs";

const userSchema = new Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const User = model("User", userSchema);

export default User;

export type UserType = InferSchemaType<typeof userSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const convertUserToDto = (user: UserType): UserDto => ({
  id: user._id.toString(),
  username: user.username,
  email: user.email,
});
