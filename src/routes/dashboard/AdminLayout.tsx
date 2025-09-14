import { Button, Layout, Menu } from "antd";
import {
  LogoutOutlined,
  FileTextOutlined,
  PlusOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { PATH } from "../../hooks/Path";
import Heading from "../../components/Heading";

const { Header, Sider, Content } = Layout;

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate();
  const [, , removeCookie] = useCookies(["token"]);

  const handleLogout = () => {
    removeCookie("token");
    navigate(PATH.login);
  };

  const getPageTitle = () => {
    if (location.pathname === PATH.news) {
      return "Barcha yangiliklar";
    }
    if (location.pathname === PATH.create) {
      return "Yangilik yaratish";
    }
    return "Barcha yangiliklar";
  };

  return (
    <Layout className="h-min-screen">
      <Sider width={310} className="!bg-gray-100 ">
        <div className="h-[64px] flex items-center justify-center border-b border-gray-400  text-[20px] font-bold">
          Admin Panel
        </div>
        <Menu
          theme="light"
          className="!bg-gray-100 !text-[20px] !my-4"
          mode="inline"
          defaultSelectedKeys={["1"]}
          items={[
            {
              key: "1",
              icon: <FileTextOutlined className="!text-[20px]" />,
              label: <Link to={PATH.news}>Yangiliklar ro'yxati</Link>,
            },
            {
              key: "2",
              icon: <PlusOutlined className="!text-[20px]" />,
              label: <Link to="/admin/create">Yangilik yaratish</Link>,
            },
            {
              key: "3",
              icon: <LogoutOutlined className="!text-[20px] !text-red-500" />,
              label: (
                <span
                  onClick={handleLogout}
                  className="cursor-pointer text-red-500"
                >
                  Chiqish
                </span>
              ),
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header className="!bg-white flex justify-between items-center border-b border-gray-300">
          <Heading tag="h1" classList="font-bold text-[28px]">
            {getPageTitle()}
          </Heading>
          <Button
            type="link"
            onClick={() => navigate(-1)}
            icon={<ArrowLeftOutlined />}
            className="!text-[18px] !rounded-md !text-black !p-5 !font-bold"
          >
            Asosiy menyu
          </Button>
        </Header>
        <Content className="p-6 bg-white">{children}</Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
