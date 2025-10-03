"use client";
import { useRouter, useSearchParams } from "next/navigation";

const Category = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategory = searchParams?.get("category") || "";

  const categoryList = [
    {
      name: "Tümü",
      value: "",
    },
    {
      name: "Telefon",
      value: "Phone",
    },
    {
      name: "Aksesuar",
      value: "Accessories",
    },
    {
      name: "Saat",
      value: "Watch",
    },
  ];

  const handleCategoryClick = (categoryValue: string) => {
    if (categoryValue === "") {
      router.push("/");
    } else {
      router.push(`/?category=${categoryValue}`);
    }
  };

  return (
    <div className="flex items-center justify-center px-3 md:px-10 gap-3 md:gap-10 py-5 md:py-8 overflow-x-auto">
      {categoryList.map((category, index) => (
        <div
          className={`border rounded-full min-w-[120px] flex items-center justify-center cursor-pointer flex-1 px-4 py-2 text-center transition-all hover:bg-orange-100 hover:border-orange-300 ${
            currentCategory === category.value
              ? "bg-orange-600 text-white border-orange-600"
              : "text-slate-500 border-slate-300"
          }`}
          key={index}
          onClick={() => handleCategoryClick(category.value)}
        >
          {category.name}
        </div>
      ))}
    </div>
  );
};

export default Category;
