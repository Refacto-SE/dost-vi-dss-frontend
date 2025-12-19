import { LoginHeader } from "./login-header";
import { LoginFooter } from "./login-footer";
import { LoginCard } from "./login-card";

export default function LoginPageInterface() {
  return (
    <div>
      <LoginHeader />
      <LoginCard />
      <LoginFooter />
    </div>
  );
}
