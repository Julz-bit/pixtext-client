import { useEffect } from "react";
import { Table } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { fetchExtractions } from "./extractionSlice";
import { RootState, AppDispatch } from "../../app/store";
import UploadModal from "./UploadModal";
import { useSocket } from "../../hooks/useSocket";

export default function ExtractionPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, total, page } = useSelector(
    (state: RootState) => state.extraction
  );

  useSocket();

  useEffect(() => {
    dispatch(fetchExtractions());
  }, [dispatch]);

  const handleTableChange = (pagination: any) => {
    const currentPage = pagination.current;
    dispatch(fetchExtractions({ page: currentPage }));
  };

  const columns = [
    { title: "Filename", dataIndex: "filename", key: "filename" },
    { title: "Extracted Text", dataIndex: "text", key: "text" },
    {
      title: "Created",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (value: string) => new Date(value).toLocaleString(),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <h2>Extracted Files</h2>
        <UploadModal />
      </div>
      <Table
        dataSource={items}
        columns={columns}
        rowKey="_id"
        loading={loading}
        pagination={{ total, current: page, pageSize: 10 }}
        onChange={handleTableChange}
      />
    </div>
  );
}
