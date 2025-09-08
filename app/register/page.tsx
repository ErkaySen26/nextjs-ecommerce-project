import React from "react";
import RegisterClient from "../components/auth/RegisterClient";
import { getCurrentUser } from "../actions/getCurrentUser";
import { convertUserDates } from "@/utils/convertUser";

const Register = async () => {
  const currentUser = await getCurrentUser();
  return (
    <div>
      <RegisterClient currentUser={convertUserDates(currentUser)} />
    </div>
  );
};

export default Register;
