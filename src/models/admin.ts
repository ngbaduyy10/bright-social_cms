import Base from "./base";
import { Gender, AdminRole } from "@/types";

export default interface Admin extends Base {
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  gender: Gender;
  role: AdminRole;
  image?: string;
}

