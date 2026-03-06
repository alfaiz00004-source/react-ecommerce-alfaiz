
import { Outlet } from "react-router-dom";
import AccountSidebar from "../components/user/AccountSidebar";

function AccountLayout() {
  return (
    <div className="min-h-screen bg-orange-100 px-4 md:px-8 py-8 md:py-12">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr]">
          <AccountSidebar />
          <main className="p-6 md:p-10 space-y-12 bg-gray-50">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default AccountLayout;
