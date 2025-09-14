import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Button, Spin } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { instance } from "../../hooks/instance";
import type { NewsType } from "../../@types/NewsType";
import { useCookies } from "react-cookie";
import Heading from "../../components/Heading";

const SingleNews = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cookies] = useCookies(["token"]);

  const {
    data: news,
    isLoading,
    error,
  } = useQuery<NewsType>({
    queryKey: ["get-one", id],
    queryFn: () =>
      instance()
        .get(`/news/${id}`, {
          headers: { Authorization: `Bearer ${cookies.token}` },
        })
        .then((res) => res.data),
  });

  if (isLoading) return <Spin tip="Yuklanmoqda..." fullscreen />;
  if (error) return <div>Xatolik yuz berdi</div>;
  if (!news) return <div>Ma’lumot topilmadi</div>;

  return (
    <>
      <div className="flex justify-between items-center px-6 py-6 border-b border-gray-300">
        <Button
          type="link"
          onClick={() => navigate(-1)}
          icon={<ArrowLeftOutlined />}
          className="!text-[18px] !rounded-md !text-black !p-5 !font-bold"
        >
          Back to News
        </Button>
        <div className="flex gap-3">
          <Button
            type="default"
            className="!text-[18px] !rounded-md !p-5 !font-bold"
          >
            O'zbek
          </Button>
          <Button
            type="default"
            className="!text-[18px] !rounded-md !p-5 !font-bold"
          >
            Русский
          </Button>
          <Button
            type="default"
            className="!text-[18px] !rounded-md !p-5 !font-bold"
          >
            English
          </Button>
        </div>
      </div>

      <div className="min-h-screen bg-gray-50 py-8">
        <div className="mx-auto w-[1100px]">
          <div className="shadow-md flex flex-col bg-white rounded-xl">
            <img
              src={`http://localhost:3000/file/${news.img}`}
              alt={news.titleUz}
              className="w-full h-[500px] object-cover rounded-2xl"
            />

            <div className="p-8 flex flex-col gap-5">
              <div className="flex justify-between text-gray-500">
                <p>{new Date(news.createdAt).toLocaleDateString("uz-UZ")}</p>
                <p>{new Date(news.updatedAt).toLocaleDateString("uz-UZ")}</p>
              </div>

              <Heading tag="h1" classList="text-[30px]">
                {news.titleUz}
              </Heading>
              <span className="text-gray-500 text-[20px]">{news.noteUz}</span>
            </div>

            {news.NewsText?.length > 0 && (
              <div className="px-8 space-y-4">
                {news.NewsText.map((item) => (
                  <p
                    key={item.id}
                    className="text-lg text-gray-700 leading-relaxed"
                  >
                    {item.textUz}
                  </p>
                ))}
              </div>
            )}

            {news.NewsImg?.length > 0 && (
              <div className="px-8 py-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {news.NewsImg.map((item) => (
                  <img
                    key={item.id}
                    src={`http://localhost:3000/file/${item.img}`}
                    alt="News related"
                    className="w-full h-[250px] object-cover rounded-lg shadow"
                  />
                ))}
              </div>
            )}

            {news.NewsUrl?.length > 0 && (
              <div className="px-8 mx-8 py-6 flex bg-gray-200 rounded-lg flex-col gap-2">
                <h2 className="text-xl font-semibold">Ko'proq o'qish</h2>
                {news.NewsUrl.map((item) => (
                  <a
                    key={item.id}
                    href={item.urlNameUz}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 font-bold !text-[18px] hover:underline"
                  >
                    {item.urlNameUz}
                  </a>
                ))}
              </div>
            )}

            <div className="py-8">
              <Button
                type="link"
                onClick={() => navigate(-1)}
                icon={<ArrowLeftOutlined />}
                className="!text-[18px] !rounded-md !font-bold"
              >
                Yangiliklarga qaytish
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SingleNews;
