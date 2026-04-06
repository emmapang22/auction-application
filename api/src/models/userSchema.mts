import { model, Schema, type InferSchemaType } from "mongoose";
import type { UserDto } from "./userDTO.mjs";

const userSchema = new Schema({
  username: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
});

const User = model("user", userSchema);

export default User;

export type UserType = InferSchemaType<typeof userSchema>;

export const convertUserToDto = (user: UserType): UserDto => {
  return {
    username: user.username,
    email: user.email,
  };
};
