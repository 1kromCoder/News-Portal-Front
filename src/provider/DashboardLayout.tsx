import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="h-[100vh] relative">
      <div className="pb-[55px]">
        <Toaster position="top-center" />
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;
