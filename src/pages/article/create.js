import React, { useState } from "react";
import { Container, Form, Button, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router";

export default function PageCreateArticle() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    content: "",
    category: "",
    status: "Draft",
  });

  const [loadingSubmit, setLoadingSubmit] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setLoadingSubmit(true);
    try {
      const host = process.env.REACT_APP_HOST_DEV;
      const res = await fetch(`${host}/article`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();

      if (res.ok) {
        alert("Artikel berhasil dibuat");
        navigate("/article");
      } else {
        alert(result.message || "Gagal membuat artikel");
      }
    } catch (error) {
      alert(error.message || "Terjadi kesalahan saat membuat artikel");
    } finally {
      setLoadingSubmit(false);
    }
  };

  return (
    <Container className="mt-4">
      <h3>Create Article</h3>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Masukkan judul artikel"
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
            placeholder="Masukkan isi artikel"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Control
            type="text"
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Masukkan kategori artikel"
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
            "Create Article"
          )}
        </Button>
      </Form>
    </Container>
  );
}
