"use client";
import { useState } from "react";
import { AiOutlineUser } from "react-icons/ai";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const User = () => {
  const { data: session } = useSession();
  const router = useRouter();
  const [openMenu, setOpenMenu] = useState(false);

  const menuFunc = (type: any) => {
    setOpenMenu(false);
    if (type == "logout") {
      signOut();
      router.push("/login");
    } else if (type == "register") {
      router.push("/register");
    } else {
      router.push("/login");
    }
  };

  return (
    <div className="hidden md:flex relative">
      <div
        onClick={() => setOpenMenu(!openMenu)}
        className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 group"
      >
        <div className="p-1 bg-gray-200 rounded-full group-hover:bg-orange-100 transition-colors duration-200">
          <AiOutlineUser
            size="20"
            className="text-gray-600 group-hover:text-orange-600 transition-colors duration-200"
          />
        </div>
        <div className="text-gray-700 font-medium">
          {session?.user ? session.user.name : "Giriş Yap"}
        </div>
      </div>
      {openMenu && (
        <div className="absolute w-[180px] top-12 bg-white shadow-xl right-0 rounded-lg border border-gray-200 overflow-hidden z-50">
          {session?.user ? (
            <div className="py-2">
              {session.user.role === "ADMIN" && (
                <div
                  onClick={() => router.push("/admin")}
                  className="px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 cursor-pointer transition-colors duration-200 flex items-center gap-2"
                >
                  <span>⚙️</span> Admin Panel
                </div>
              )}
              <div
                onClick={() => menuFunc("logout")}
                className="px-4 py-2 text-gray-700 hover:bg-red-50 hover:text-red-600 cursor-pointer transition-colors duration-200 flex items-center gap-2"
              >
                <span>🚪</span> Çıkış Yap
              </div>
            </div>
          ) : (
            <div className="py-2">
              <div
                onClick={() => menuFunc("register")}
                className="px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 cursor-pointer transition-colors duration-200 flex items-center gap-2"
              >
                <span>📝</span> Kayıt Ol
              </div>
              <div
                onClick={() => menuFunc("login")}
                className="px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 cursor-pointer transition-colors duration-200 flex items-center gap-2"
              >
                <span>🔑</span> Giriş Yap
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default User;
