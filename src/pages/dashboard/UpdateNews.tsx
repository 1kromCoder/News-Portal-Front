import { useParams, useNavigate } from "react-router-dom";
import { Card, Button, Input, Tag, Spin, Upload, message, Tabs } from "antd";
import { useState, useEffect } from "react";
import {
  DeleteOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
  FontSizeOutlined,
  LinkOutlined,
  PictureOutlined,
  SaveOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { useCookies } from "react-cookie";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { instance } from "../../hooks/instance";
import type { NewsType } from "../../@types/NewsType";

const { TabPane } = Tabs;

const UpdateNews = () => {
  const { id } = useParams<{ id: string }>();
  const [cookies] = useCookies(["token"]);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: news,
    isLoading,
    error,
  } = useQuery<NewsType>({
    queryKey: ["get-news", id],
    queryFn: async () => {
      const res = await instance().get(`/news/${id}`, {
        headers: { Authorization: `Bearer ${cookies.token}` },
      });
      return res.data;
    },
    enabled: !!id,
  });

  const [blocks, setBlocks] = useState<
    {
      id: number | string;
      type: "text" | "image" | "url";
      value?: any;
      dbId?: number;
    }[]
  >([]);

  useEffect(() => {
    if (news) {
      const initialBlocks: any[] = [];

      if (news.NewsText?.length) {
        news.NewsText.forEach((t: any) =>
          initialBlocks.push({
            id: Date.now() + Math.random(),
            dbId: t.id,
            type: "text",
            value: { uz: t.textUz, ru: t.textRu, en: t.textEn },
          })
        );
      }

      if (news.NewsImg?.length) {
        news.NewsImg.forEach((img: any) =>
          initialBlocks.push({
            id: Date.now() + Math.random(),
            dbId: img.id,
            type: "image",
            value: img.img,
          })
        );
      }

      if (news.NewsUrl?.length) {
        news.NewsUrl.forEach((u: any) =>
          initialBlocks.push({
            id: Date.now() + Math.random(),
            dbId: u.id,
            type: "url",
            value: {
              url: u.url,
              uz: u.urlNameUz,
              ru: u.urlNameRu,
              en: u.urlNameEn,
            },
          })
        );
      }

      setBlocks(initialBlocks);
    }
  }, [news]);

  const addTextMutation = useMutation({
    mutationFn: async (data: any) =>
      await instance().post(`/news-text`, data, {
        headers: { Authorization: `Bearer ${cookies.token}` },
      }),
  });

  const addImageMutation = useMutation({
    mutationFn: async (data: any) =>
      await instance().post(`/news-img`, data, {
        headers: { Authorization: `Bearer ${cookies.token}` },
      }),
  });

  const addLinkMutation = useMutation({
    mutationFn: async (data: any) =>
      await instance().post(`/news-url`, data, {
        headers: { Authorization: `Bearer ${cookies.token}` },
      }),
  });

  const deleteMutation = useMutation({
    mutationFn: async ({ type, dbId }: { type: string; dbId: number }) =>
      await instance().delete(`/news-${type}/${dbId}`, {
        headers: { Authorization: `Bearer ${cookies.token}` },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-news"] });
    },
  });

  const updateActiveMutation = useMutation({
    mutationFn: async (newStatus: boolean) => {
      return await instance().patch(
        `/news/${id}`,
        { isActive: newStatus },
        { headers: { Authorization: `Bearer ${cookies.token}` } }
      );
    },
    onSuccess: async () => {
      message.success("Yangilik holati yangilandi ✅");

      await queryClient.invalidateQueries({ queryKey: ["get-news"] });

      navigate(-1);
    },
    onError: () => message.error("Holatni yangilashda xatolik ❌"),
  });

  const addBlock = (type: "text" | "image" | "url") => {
    setBlocks([...blocks, { id: Date.now(), type }]);
  };

  const removeBlock = async (blockId: number | string) => {
    const block = blocks.find((b) => b.id === blockId);
    if (block?.dbId) {
      let type = "";
      if (block.type === "text") type = "text";
      if (block.type === "image") type = "img";
      if (block.type === "url") type = "url";

      await deleteMutation.mutateAsync({ type, dbId: block.dbId });
    }
    setBlocks(blocks.filter((b) => b.id !== blockId));
  };

  const handleSaveBlock = async (block: any) => {
    try {
      if (block.dbId) return;
      if (block.type === "text") {
        await addTextMutation.mutateAsync({
          newsId: Number(id),
          textUz: block.value?.uz || "",
          textRu: block.value?.ru || "",
          textEn: block.value?.en || "",
          isActive: true,
        });
      } else if (block.type === "image") {
        await addImageMutation.mutateAsync({
          newsId: Number(id),
          img: block.value,
          isActive: true,
        });
      } else if (block.type === "url") {
        await addLinkMutation.mutateAsync({
          newsId: Number(id),
          url: block.value?.url,
          urlNameUz: block.value?.uz || "",
          urlNameRu: block.value?.ru || "",
          urlNameEn: block.value?.en || "",
          isActive: true,
        });
      }
    } catch {
      message.error("Blokni saqlashda xatolik ❌");
    }
  };

  const handleSaveAll = async () => {
    for (const block of blocks) {
      await handleSaveBlock(block);
    }
    message.success("Barcha bloklar saqlandi ✅");
    await queryClient.invalidateQueries({ queryKey: ["get-news"] });

    navigate(-1);
  };

  if (isLoading) return <Spin tip="Yuklanmoqda..." fullscreen />;
  if (error) return <div>Xatolik yuz berdi ❌</div>;
  if (!news) return <div>Yangilik topilmadi</div>;

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm flex flex-col gap-6">
      <Card
        title="📰 Yangilik ma'lumotlari"
        headStyle={{ background: "#f97316", color: "white", fontWeight: "600" }}
      >
        <div className="grid grid-cols-3 gap-6">
          <div>
            <p className="!text-[18px] mb-[10px]">Holati</p>
            <Tag
              color={news.isActive ? "green" : "red"}
              className="!text-[15px]"
            >
              {news.isActive ? "Nashr qilingan" : "Nashr qilinmagan"}
            </Tag>
          </div>
          <div>
            <p className="!text-[18px] mb-[12px]">Yaratilgan sanasi</p>
            <span className="font-semibold text-[15px]">{news?.createdAt}</span>
          </div>
          <div>
            <p className="!text-[18px] mb-[12px]">Slug</p>
            <p className="rounded-lg text-[15px] bg-gray-200 px-2 py-1">
              {news.name}
            </p>
          </div>
          <div className="col-span-3">
            <p className="!text-[18px]">Sarlavha (O‘zbekcha)</p>
            <span className=" text-[20px] font-semibold">{news.titleUz}</span>
          </div>
        </div>
      </Card>

      <Card
        title="📑 Kontent blocklari"
        headStyle={{ background: "#f97316", color: "white", fontWeight: "600" }}
        extra={
          <div className="flex gap-5">
            <Button
              onClick={() => addBlock("text")}
              className="!text-[15px] !bg-yellow-300 !font-semibold"
            >
              <FontSizeOutlined className="!text-[20px] pr-[10px]" />
              Matn
            </Button>
            <Button
              onClick={() => addBlock("image")}
              className="!text-[15px] !bg-yellow-300 !font-semibold"
            >
              <PictureOutlined className="!text-[20px] pr-[10px]" />
              Rasm
            </Button>
            <Button
              onClick={() => addBlock("url")}
              className="!text-[15px] !bg-yellow-300 !font-semibold"
            >
              <LinkOutlined className="!text-[20px] pr-[10px]" />
              Havola
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-4">
          {blocks.map((block) => (
            <Card
              key={block.id}
              type="inner"
              title={
                block.type === "text"
                  ? "📝 Matn Bloki"
                  : block.type === "image"
                  ? "🖼️ Rasm Bloki"
                  : "🔗 Havola Bloki"
              }
              extra={
                <Button
                  icon={<DeleteOutlined />}
                  danger
                  size="small"
                  onClick={() => removeBlock(block.id)}
                />
              }
            >
              {block.type === "text" && (
                <div className="flex flex-col gap-4">
                  <Tabs defaultActiveKey="uz">
                    <TabPane tab="O‘zbek" key="uz">
                      <Input
                        defaultValue={block.value?.uz}
                        placeholder="Matn nomi (O‘zbekcha)"
                        onChange={(e) =>
                          (block.value = { ...block.value, uz: e.target.value })
                        }
                      />
                    </TabPane>
                    <TabPane tab="Русский" key="ru">
                      <Input
                        defaultValue={block.value?.ru}
                        placeholder="Название (Русский)"
                        onChange={(e) =>
                          (block.value = { ...block.value, ru: e.target.value })
                        }
                      />
                    </TabPane>
                    <TabPane tab="English" key="en">
                      <Input
                        defaultValue={block.value?.en}
                        placeholder="Text (English)"
                        onChange={(e) =>
                          (block.value = { ...block.value, en: e.target.value })
                        }
                      />
                    </TabPane>
                  </Tabs>
                </div>
              )}

              {block.type === "image" && (
                <Upload
                  customRequest={async ({ file, onSuccess, onError }) => {
                    try {
                      const formData = new FormData();
                      formData.append("file", file as Blob);
                      const res = await instance().post("/file", formData, {
                        headers: {
                          Authorization: `Bearer ${cookies.token}`,
                          "Content-Type": "multipart/form-data",
                        },
                      });
                      block.value = res.data.url;
                      onSuccess?.(res.data);
                      message.success("Rasm yuklandi ✅");
                    } catch (err) {
                      onError?.(err as any);
                      message.error("Rasm yuklashda xatolik ❌");
                    }
                  }}
                  listType="picture"
                  defaultFileList={
                    block.value
                      ? [
                          {
                            uid: "-1",
                            name: "Rasm",
                            status: "done",
                            url: block.value,
                          },
                        ]
                      : []
                  }
                >
                  <Button icon={<UploadOutlined />}>Rasm yuklash</Button>
                </Upload>
              )}

              {block.type === "url" && (
                <div className="flex flex-col gap-4">
                  <div>
                    <p className="font-medium mb-1">Havola manzili</p>
                    <Input
                      defaultValue={block.value?.url}
                      placeholder="https://example.com"
                      onChange={(e) =>
                        (block.value = { ...block.value, url: e.target.value })
                      }
                    />
                  </div>
                  <Tabs defaultActiveKey="uz">
                    <TabPane tab="O‘zbek" key="uz">
                      <Input
                        defaultValue={block.value?.uz}
                        placeholder="Havola nomi (O‘zbekcha)"
                        onChange={(e) =>
                          (block.value = { ...block.value, uz: e.target.value })
                        }
                      />
                    </TabPane>
                    <TabPane tab="Русский" key="ru">
                      <Input
                        defaultValue={block.value?.ru}
                        placeholder="Название ссылки (Русский)"
                        onChange={(e) =>
                          (block.value = { ...block.value, ru: e.target.value })
                        }
                      />
                    </TabPane>
                    <TabPane tab="English" key="en">
                      <Input
                        defaultValue={block.value?.en}
                        placeholder="Link name (English)"
                        onChange={(e) =>
                          (block.value = { ...block.value, en: e.target.value })
                        }
                      />
                    </TabPane>
                  </Tabs>
                </div>
              )}
            </Card>
          ))}
        </div>
      </Card>

      <div className="flex justify-end gap-3">
        <Button
          className="!bg-white !text-black !border !rounded-lg !font-semibold "
          onClick={handleSaveAll}
        >
          <SaveOutlined className="!text-[20px] pr-[8px]" />
          Saqlash
        </Button>
        {news.isActive ? (
          <Button
            className="!bg-[#f97316] border !rounded-lg !font-semibold !text-white"
            onClick={() => updateActiveMutation.mutate(false)}
          >
            <EyeInvisibleOutlined className="!text-[20px] pr-[8px]" />
            Nashrdan chiqarish
          </Button>
        ) : (
          <Button
            className="!bg-[#f97316] border !rounded-lg !font-semibold !text-white"
            onClick={() => updateActiveMutation.mutate(true)}
          >
            <EyeOutlined className="!text-[20px] pr-[8px]" />
            Nashr qilish
          </Button>
        )}
      </div>
    </div>
  );
};

export default UpdateNews;
