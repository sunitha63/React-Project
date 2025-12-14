import { userData } from "../data/userdata";
import type { UserData } from "../data/user.type";

export const getUserData = async (): Promise<UserData> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(userData), 500);
  });
};
