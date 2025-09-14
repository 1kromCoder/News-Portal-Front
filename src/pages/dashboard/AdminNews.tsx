import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { instance } from "../../hooks/instance";
import { useCookies } from "react-cookie";
import { Spin, Button, Dropdown, message } from "antd";
import {
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  DownOutlined,
} from "@ant-design/icons";
import type { NewsType } from "../../@types/NewsType";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const AdminNews = () => {
  const [cookies] = useCookies(["token"]);
  const navigate = useNavigate();
  const [filter, setFilter] = useState<"all" | "published" | "unpublished">(
    "all"
  );
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await instance().delete(`/news/${id}`, {
        headers: { Authorization: `Bearer ${cookies.token}` },
      });
    },
    onSuccess: async () => {
      message.success("Yangilik o‘chirildi ✅");
      await queryClient.invalidateQueries({ queryKey: ["get-news"] });
    },
    onError: () => {
      message.error("Xatolik yuz berdi ❌");
    },
  });

  const {
    data: newsList,
    isLoading,
    error,
  } = useQuery<NewsType[]>({
    queryKey: ["get-news"],
    queryFn: () =>
      instance()
        .get("/news", {
          headers: { Authorization: `Bearer ${cookies.token}` },
        })
        .then((res) => res.data),
  });

  if (isLoading) return <Spin tip="Yuklanmoqda..." fullscreen />;
  if (error) return <div>Xatolik yuz berdi</div>;
  if (!newsList || newsList.length === 0)
    return <div>Yangiliklar topilmadi</div>;

  const filteredNews = newsList.filter((news) => {
    if (filter === "published") return news.isActive === true;
    if (filter === "unpublished") return news.isActive === false;
    return true;
  });

  const filterMenu = [
    { key: "all", label: "All" },
    { key: "published", label: "Published" },
    { key: "unpublished", label: "Un-Published" },
  ];

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <input
          type="text"
          placeholder="🔍 Search..."
          className="px-4 py-2 border border-gray-300 text-[15px] rounded-lg w-[300px] bg-gray-50 focus:outline-none"
        />
        <Dropdown
          menu={{
            items: filterMenu,
            onClick: (e) =>
              setFilter(e.key as "all" | "published" | "unpublished"),
          }}
        >
          <Button className="!px-[30px]  !bg-gray-50">
            {filter === "all"
              ? "All"
              : filter === "published"
              ? "Published"
              : "Un-Published"}{" "}
            <DownOutlined />
          </Button>
        </Dropdown>
      </div>

      <div className="flex flex-col gap-4">
        {filteredNews.map((news) => (
          <div
            key={news.id}
            className="flex justify-between items-center p-5 rounded-xl bg-gray-50 hover:shadow-md transition"
          >
            <div className="flex flex-col">
              <h2 className="font-semibold text-[18px]">{news.titleUz}</h2>
              <span className="text-gray-600">{news.noteUz}</span>
              <span className="text-gray-500 text-sm mt-1">
                {new Date(news.createdAt).toLocaleDateString("uz-UZ")}
              </span>
            </div>

            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                news.isActive
                  ? "bg-green-200 text-green-700"
                  : "bg-red-200 text-red-700"
              }`}
            >
              {news.isActive ? "Published" : "Nashr qilinmagan"}
            </span>

            <div className="flex gap-6 text-[20px]">
              <EyeOutlined
                className="cursor-pointer hover:text-blue-500"
                onClick={() => navigate(`/news/${news.id}`)}
              />
              <EditOutlined
                className="cursor-pointer"
                onClick={() => navigate(`/admin/edit/${news.id}`)}
              />
              <DeleteOutlined
                className="cursor-pointer !text-red-600"
                onClick={() => deleteMutation.mutate(news.id)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminNews;
