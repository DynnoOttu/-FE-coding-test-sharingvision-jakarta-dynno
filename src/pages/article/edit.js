import React, { useEffect, useState } from "react";
import { Container, Form, Button, Spinner } from "react-bootstrap";
import { useParams, useNavigate } from "react-router";

export default function PageEditArticle() {
  const { articleId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    content: "",
    category: "",
    status: "Draft",
  });
  const [loadingData, setLoadingData] = useState(true);
  const [loadingSubmit, setLoadingSubmit] = useState(false);

  // Fetch artikel by ID
  const fetchArticleById = async () => {
    try {
      const host = process.env.REACT_APP_HOST_DEV;
      const res = await fetch(`${host}/article/${articleId}`);
      const result = await res.json();

      if (res.ok) {
        setForm({
          title: result.data.title || "",
          content: result.data.content || "",
          category: result.data.category || "",
          status: result.data.status || "Draft",
        });
      } else {
        alert(result.message || "Artikel tidak ditemukan");
        navigate("/article");
      }
    } catch (error) {
      alert(error.message || "Terjadi kesalahan saat memuat data");
      navigate("/article");
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    fetchArticleById();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [articleId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setLoadingSubmit(true);
    try {
      const host = process.env.REACT_APP_HOST_DEV;
      const res = await fetch(`${host}/article/${articleId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();

      if (res.ok) {
        alert("Artikel berhasil diperbarui");
        navigate("/article");
      } else {
        alert(result.message || "Gagal update artikel");
      }
    } catch (error) {
      alert(error.message || "Terjadi kesalahan saat update");
    } finally {
      setLoadingSubmit(false);
    }
  };

  if (loadingData) {
    return (
      <Container className="mt-4 text-center">
        <Spinner animation="border" />
        <p>Loading data artikel...</p>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <h3>Edit Article</h3>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Content</Form.Label>
          <Form.Control
            as="textarea"
            name="content"
            rows={5}
            value={form.content}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Control
            type="text"
            name="category"
            value={form.category}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Status</Form.Label>
          <Form.Select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="Draft">Draft</option>
            <option value="Publish">Publish</option>
            <option value="Thrash">Thrash</option>
          </Form.Select>
        </Form.Group>

        <Button
          variant="primary"
          onClick={handleSubmit}
          disabled={loadingSubmit}
        >
          {loadingSubmit ? (
            <Spinner animation="border" size="sm" />
          ) : (
            "Update Article"
          )}
        </Button>
      </Form>
    </Container>
  );
}
