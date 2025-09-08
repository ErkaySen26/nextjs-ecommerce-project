import { getCurrentUser } from "../actions/getCurrentUser";
import { convertUserDates } from "@/utils/convertUser";
import LoginClient from "../components/auth/LoginClient";

const Login = async () => {
  const currentUser = await getCurrentUser();
  return (
    <div>
      <LoginClient currentUser={convertUserDates(currentUser)} />
    </div>
  );
};

export default Login;
