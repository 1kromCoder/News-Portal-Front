import { LoadingOutlined } from "@ant-design/icons";

const PageLoading = () => {
  return (
    <div className="fixed flex flex-col items-center justify-center top-0 bottom-0 left-0 right-0 bg-white">
      <div className="flex gap-[15px] items-center justify-center">
        <LoadingOutlined className="!text-[60px]" />
      </div>
    </div>
  );
};

export default PageLoading;
