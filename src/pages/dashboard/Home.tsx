import { useQuery } from "@tanstack/react-query";
import { useCookies } from "react-cookie";
import { Link, useNavigate } from "react-router-dom";
import { Button, Card, Typography, Spin, Row, Col } from "antd";
import type { NewsType } from "../../@types/NewsType";
import { PATH } from "../../hooks/Path";
import { instance } from "../../hooks/instance";

const { Title, Paragraph } = Typography;

const Home = () => {
  const navigate = useNavigate();
  const [cookies, , removeCookies] = useCookies(["token"]);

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
        .then((res) => res.data)
        .catch((err) => {
          if (err.response?.status === 401) {
            removeCookies("token");
            navigate(PATH.login);
          }
          throw err;
        }),
  });

  if (isLoading) return <Spin fullscreen tip="Yuklanmoqda..." />;
  if (error) return <div>Xatolik yuz berdi</div>;

  return (
    <div className="bg-gray-100 h-[100vh]">
      <div className="px-6 pt-6 bg-white border-b border-gray-300">
        <div className="flex justify-between items-center mb-6">
          <Title level={1} className="!mb-0">
            Yangiliklar Portali
          </Title>
          <div className="flex gap-3 ">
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
      </div>

      <Row className="p-8" gutter={[16, 16]}>
        {newsList
          ?.filter((item) => item.isActive)
          .map((item) => (
            <Col xs={24} sm={12} md={8} lg={6} key={item.id}>
              <Card
                hoverable
                cover={
                  <img
                    alt={item.img}
                    src={`http://localhost:3000/file/${item.img}`}
                    style={{
                      height: 200,
                      objectFit: "cover",
                    }}
                  />
                }
              >
                <span className="text-gray-700">
                  {new Date(item.createdAt).toISOString().split("T")[0]}
                </span>
                <Title level={4}>{item.titleUz}</Title>
                <Paragraph ellipsis={{ rows: 2 }}>{item.noteUz}</Paragraph>
                <Link
                  to={`/news/${item.id}`}
                  type="link"
                  className="!text-black font-semibold text-[16px]"
                >
                  Ko'proq o‘qish →
                </Link>
              </Card>
            </Col>
          ))}
      </Row>
    </div>
  );
};

export default Home;
