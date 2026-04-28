import { AccountForm } from "@/components/account/account-form";
import { SecurityForm } from "@/components/account/security-form";
import { DangerZone } from "@/components/account/danger-zone";

export const metadata = {
  title: "Account",
};

export default function AccountPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">
          Account Settings
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage your account details and security
        </p>
      </div>

      <AccountForm />
      <SecurityForm />
      <DangerZone />
    </div>
  );
}
