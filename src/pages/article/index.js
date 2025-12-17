import React, { useEffect, useState } from "react";
import { Container, Table, Button, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function PageArticles() {
  const navigate = useNavigate();
  const [articles, setArticles] = useState({
    data: [],
    status: "idle",
  });

  const fetchArticles = async () => {
    try {
      setArticles((prev) => ({ ...prev, status: "loading" }));
      const host = process.env.REACT_APP_HOST_DEV;
      const res = await fetch(`${host}/article/?limit=10&offset=0`);
      const result = await res.json();

      if (res.ok) {
        setArticles({
          data: result.data || [],
          status: "success",
        });
      } else {
        alert(result.message || "Gagal mengambil data");
        setArticles((prev) => ({ ...prev, status: "error" }));
      }
    } catch (error) {
      alert(error.message || "Terjadi kesalahan");
      setArticles((prev) => ({ ...prev, status: "error" }));
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Apakah anda yakin ingin menghapus artikel ini?"))
      return;
    try {
      const host = process.env.REACT_APP_HOST_DEV;
      const res = await fetch(`${host}/article/${id}`, { method: "DELETE" });
      const result = await res.json();
      if (res.ok) {
        alert(result.message);
        fetchArticles();
      } else {
        alert(result.message || "Gagal hapus artikel");
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <Container className="mt-4">
      <h3>Articles</h3>
      <Button
        className="mb-3"
        variant="primary"
        onClick={() => navigate("/article/create")}
      >
        Tambah Article
      </Button>

      {articles.status === "loading" ? (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Title</th>
              <th>Content</th>
              <th>Category</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {articles.data.length ? (
              articles.data.map((a) => (
                <tr key={a.id}>
                  <td>{a.title}</td>
                  <td>{a.content}</td>
                  <td>{a.category}</td>
                  <td>{a.status}</td>
                  <td>
                    <Button
                      variant="success"
                      size="sm"
                      className="me-2"
                      onClick={() => navigate(`/article/edit/${a.id}`)}
                    >
                      <FaEdit />
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(a.id)}
                    >
                      <FaTrash />
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center">
                  Tidak ada data artikel
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}
    </Container>
  );
}
