import { Upload, Modal, Button, message } from "antd";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../app/store";
import { uploadExtraction } from "./extractionSlice";

export default function UploadModal() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.extraction);
  const [visible, setVisible] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [fileList, setFileList] = useState<any[]>([]);

  const handleUpload = async () => {
    if (!file) return message.warning("Please select a file first");

    const result = await dispatch(uploadExtraction(file));
    if (uploadExtraction.fulfilled.match(result)) {
      message.success("File uploaded successfully! ✅");
      setVisible(false);
      setFile(null);
      setFileList([]);
    } else {
      message.error("Upload failed ❌");
    }
  };

  const handleCancel = () => {
    setVisible(false);
    setFile(null);
    setFileList([]);
  };

  return (
    <>
      <Button type="primary" onClick={() => setVisible(true)}>
        Upload Image
      </Button>

      <Modal
        title="Upload Image for Extraction"
        open={visible}
        onCancel={handleCancel}
        onOk={handleUpload}
        confirmLoading={loading}
      >
        <Upload
          beforeUpload={(f) => {
            setFile(f);
            return false;
          }}
          fileList={fileList}
          onChange={({ fileList }) => setFileList(fileList)}
          maxCount={1}
          accept="image/*"
          listType="picture"
        >
          <div>
            <Button>Select File</Button>
          </div>
        </Upload>
      </Modal>
    </>
  );
}
