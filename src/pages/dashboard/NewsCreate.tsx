import { Button, Form, Input, Tabs, Upload, Switch, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import axios from "axios";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

const NewsCreate = () => {
  const [cookies] = useCookies(["token"]);
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  const normFile = (e: any) => (Array.isArray(e) ? e : e?.fileList);

  const onFinish = async (values: any) => {
    try {
      let imageUrl = null;

      if (values.img?.[0]?.originFileObj) {
        const formData = new FormData();
        formData.append("file", values.img[0].originFileObj);

        const uploadResponse = await axios.post(
          "http://localhost:3000/file",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${cookies.token}`,
            },
          }
        );

        imageUrl = uploadResponse.data.url;
        console.log("🖼️ Yuklangan rasm URL:", imageUrl);
      }

      const payload = {
        name: values.name,
        url: values.url || null,
        isActive: values.isActive ?? false,
        titleUz: values.titleUz || "",
        titleRu: values.titleRu || "",
        titleEn: values.titleEn || "",
        noteUz: values.noteUz || "",
        noteRu: values.noteRu || "",
        noteEn: values.noteEn || "",
        img: imageUrl,
      };

      const response = await axios.post("http://localhost:3000/news", payload, {
        headers: {
          Authorization: `Bearer ${cookies.token}`,
        },
      });

      if (response.status === 201 || response.status === 200) {
        message.success("Yangilik muvaffaqiyatli yaratildi ✅");
        await queryClient.invalidateQueries({ queryKey: ["get-news"] });
        form.resetFields();
        navigate("/admin");
      }
    } catch (error: any) {
      console.error(error);
      message.error("Xatolik yuz berdi ❌");
    }
  };

  return (
    <div className="p-6">
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <div className="bg-white border rounded-xl p-6 mb-6">
          <h2 className="text-[18px] font-semibold mb-4">Asosiy ma'lumotlar</h2>

          <Form.Item label="Slug *" name="name" rules={[{ required: true }]}>
            <Input placeholder="yangilik-slug" />
          </Form.Item>

          <Form.Item label="Yo'naltirish URL (optional)" name="url">
            <Input placeholder="https://example.com" />
          </Form.Item>

          <Form.Item
            label="Bosh rasm *"
            name="img"
            valuePropName="fileList"
            getValueFromEvent={normFile}
            rules={[{ required: true, message: "Rasm tanlang" }]}
          >
            <Upload beforeUpload={() => false} maxCount={1}>
              <Button icon={<UploadOutlined />}>Fayl tanlang</Button>
            </Upload>
          </Form.Item>

          <Form.Item
            label="Aktivlashtirish holati"
            name="isActive"
            valuePropName="checked"
            initialValue={true}
          >
            <Switch />
          </Form.Item>
        </div>

        <div className="bg-white border rounded-xl p-6 mb-6">
          <h2 className="text-[18px] font-semibold mb-4">Sarlavha *</h2>
          <Tabs
            defaultActiveKey="uz"
            items={[
              {
                key: "uz",
                label: "O'zbek",
                children: (
                  <Form.Item name="titleUz" rules={[{ required: true }]}>
                    <Input placeholder="O'zbek tilidagi sarlavha" />
                  </Form.Item>
                ),
              },
              {
                key: "ru",
                label: "Русский",
                children: (
                  <Form.Item name="titleRu" rules={[{ required: true }]}>
                    <Input placeholder="Заголовок на русском" />
                  </Form.Item>
                ),
              },
              {
                key: "en",
                label: "English",
                children: (
                  <Form.Item name="titleEn" rules={[{ required: true }]}>
                    <Input placeholder="Title in English" />
                  </Form.Item>
                ),
              },
            ]}
          />
        </div>

        <div className="bg-white border rounded-xl p-6 mb-6">
          <h2 className="text-[18px] font-semibold mb-4">Tavsif *</h2>
          <Tabs
            defaultActiveKey="uz"
            items={[
              {
                key: "uz",
                label: "O'zbek",
                children: (
                  <Form.Item name="noteUz" rules={[{ required: true }]}>
                    <Input.TextArea
                      rows={4}
                      placeholder="O'zbek tilidagi tavsif"
                    />
                  </Form.Item>
                ),
              },
              {
                key: "ru",
                label: "Русский",
                children: (
                  <Form.Item name="noteRu" rules={[{ required: true }]}>
                    <Input.TextArea
                      rows={4}
                      placeholder="Описание на русском"
                    />
                  </Form.Item>
                ),
              },
              {
                key: "en",
                label: "English",
                children: (
                  <Form.Item name="noteEn" rules={[{ required: true }]}>
                    <Input.TextArea
                      rows={4}
                      placeholder="Description in English"
                    />
                  </Form.Item>
                ),
              },
            ]}
          />
        </div>

        <div className="flex gap-5 justify-end">
          <Button htmlType="button" onClick={() => form.resetFields()}>
            Bekor qilish
          </Button>
          <Button type="primary" htmlType="submit" className="!bg-black">
            Yangilik yaratish
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default NewsCreate;
