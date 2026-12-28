// src/pages/AdminBlog.tsx
import {
  useEffect,
  useState,
  useRef,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { Editor } from "@tinymce/tinymce-react";
// import AdminNav from "./AdminNav";
import axios from "axios";
import moment from "moment";
import BaseUrl from "../../BaseUrl";
import { cleanHtml, matches } from "../../safeContent";
import AdminNav from "./AdminNav";
// import BaseUrl from "../BaseUrl";
// 

const ITEMS_PER_PAGE = 10;
const TINYMCE_API_KEY = "26vk7puhkio44wc8sgdmcz6lf9drp96sb5cfl3s31gmn5ra2";

interface BlogItem {
  _id: string;
  title: string;
  blog: string;
  image?: string | string[];
  date: string;
  time: string;
  location: string;
}

const AdminBlog: React.FC = () => {
  const [title, setTitle] = useState<string>("");
  const [blog, setBlog] = useState<string>("");
  const [images, setImages] = useState<File[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
  const [data, setData] = useState<BlogItem[]>([]);
  const [editID, setEditID] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const editorRef = useRef<any>(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Fixed: properly handle FileList | null
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const fileArray = Array.from(files);
    setImages((prev) => [...prev, ...fileArray]);
  };

  const resetForm = () => {
    setTitle("");
    setBlog("");
    setImages([]);
    setEditID("");
    setMessage("");
    setCurrentPage(1);
    if (editorRef.current) {
      editorRef.current.setContent("");
    }
    fetchBlogs();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const content = editorRef.current?.getContent() || blog;

    if (!title.trim() || !content.trim()) {
      setMessage("Title and content are required.");
      setLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("blog", content);
      formData.append("date", moment().format("YYYY-MM-DD"));
      formData.append("time", new Date().toLocaleTimeString());
      formData.append("location", "Admin Panel");

      images.forEach((img) => formData.append("image", img));

      const url = editID ? `${BaseUrl}editBlog/${editID}` : `${BaseUrl}addBlog`;
      const res = editID
        ? await axios.patch(url, formData)
        : await axios.post(url, formData);

      if (res.data.status) {
        resetForm();
        setMessage(editID ? "Blog updated successfully" : "Blog created successfully");
      }
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Save failed");
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 5000);
    }
  };

  const fetchBlogs = async () => {
    try {
      const res = await axios.get<{ data: BlogItem[] }>(`${BaseUrl}getBlog`);
      setData(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteBlog = async (id: string) => {
    if (!confirm("Delete this blog?")) return;
    try {
      await axios.delete(`${BaseUrl}DeleteBlog/${id}`);
      fetchBlogs();
      setMessage("Blog deleted");
      setTimeout(() => setMessage(""), 3000);
    } catch {
      setMessage("Delete failed");
    }
  };

  const editBlog = (id: string) => {
    const item = data.find((b) => b._id === id);
    if (item) {
      setTitle(item.title);
      setBlog(item.blog);
      setEditID(id);
      setImages([]);
      setCurrentPage(1);

      if (editorRef.current) {
        editorRef.current.setContent(item.blog);
      }
    }
  };

  const filtered = data.filter(
    (b) =>
      matches(b.title, searchTerm) ||
      matches(b.blog, searchTerm)
  );

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const getImages = (img: string | string[] | undefined): string[] => {
    if (!img) return [];
    return Array.isArray(img) ? img : [img];
  };

  const goToPage = (page: number) => setCurrentPage(page);

  return (
    <>
      <AdminNav />

      <div className="container mx-auto px-6 py-12 max-w-7xl">
        <h1 className="text-5xl font-bold text-center mb-12 text-gray-800 uppercase">
          Blog Management
        </h1>

        {message && (
          <div
            className={`max-w-4xl mx-auto mb-8 p-5 rounded-xl text-white text-center font-bold shadow-lg ${
              message.includes("success") || message.includes("deleted")
                ? "bg-green-600"
                : "bg-red-600"
            }`}
          >
            {message}
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <div className="bg-gray-100 rounded-2xl shadow-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-2xl font-bold text-gray-800 mb-4 block">
                  {editID ? "Edit Blog" : "Create New Blog"}
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter title..."
                  className="w-full p-4 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none"
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label className="text-xl font-semibold text-gray-700 block mb-3">
                  Content
                </label>
                <Editor
                  apiKey={TINYMCE_API_KEY}
                  onInit={(_evt, editor) => (editorRef.current = editor)}
                  value={blog}
                  onEditorChange={(content) => setBlog(content)}
                  init={{
                    height: 500,
                    menubar: true,
                    plugins:
                      "advlist autolink lists link image charmap preview anchor searchreplace visualblocks code fullscreen insertdatetime media table help wordcount",
                    toolbar:
                      "undo redo | blocks | bold italic forecolor | alignleft aligncenter alignright alignjustify " +
                      "| bullist numlist | link image media | removeformat | code help",
                    content_style:
                      "body { font-family: system-ui; font-size: 16px; direction: ltr; text-align: left; }",
                    directionality: "ltr",
                    branding: false,
                    // Pasted and dropped images: the API needs the login token
                    images_upload_handler: async (blobInfo: { blob: () => Blob; filename: () => string }) => {
                      const fd = new FormData();
                      fd.append("image", blobInfo.blob(), blobInfo.filename());
                      const res = await axios.post(`${BaseUrl}uploadImage`, fd);
                      return res.data.url;
                    },
                    automatic_uploads: true,
                    file_picker_types: "image",
                    // Fixed: proper typing for callback
                    file_picker_callback: (callback: (url: string, meta?: any) => void) => {
                      const input = document.createElement("input");
                      input.setAttribute("type", "file");
                      input.setAttribute("accept", "image/*");

                      input.onchange = async () => {
                        const file = input.files?.[0];
                        if (!file) return;

                        const fd = new FormData();
                        fd.append("image", file);

                        try {
                          const res = await axios.post(`${BaseUrl}uploadImage`, fd);
                          if (res.data.url) {
                            callback(res.data.url, { title: file.name });
                          }
                        } catch (err) {
                          console.error("Upload failed:", err);
                        }
                      };

                      input.click();
                    },
                  }}
                />
              </div>

              <div>
                <label className="text-lg font-semibold block mb-3">
                  Extra Images
                </label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="w-full"
                />
                {images.length > 0 && (
                  <div className="grid grid-cols-6 gap-4 mt-5">
                    {images.map((file, i) => (
                      <img
                        key={i}
                        src={URL.createObjectURL(file)}
                        alt="preview"
                        className="w-full h-24 object-cover rounded-lg border"
                      />
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 disabled:opacity-60"
              >
                {loading ? "Saving..." : editID ? "Update" : "Create"}
              </button>

              {editID && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="w-full bg-gray-600 text-white font-bold py-4 rounded-xl hover:bg-gray-700"
                >
                  Cancel
                </button>
              )}
            </form>
          </div>

          {/* List */}
          <div className="bg-gray-100 rounded-2xl shadow-2xl p-8">
            <input
              type="text"
              placeholder="Search blogs..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full p-4 border-2 rounded-xl mb-8 focus:outline-none focus:border-blue-500"
            />

            <div className="space-y-6 max-h-screen overflow-y-auto">
              {paginated.length === 0 ? (
                <p className="text-center text-gray-500 py-20 text-lg">
                  {searchTerm ? "No results" : "No blogs yet"}
                </p>
              ) : (
                paginated.map((post) => (
                  <div
                    key={post._id}
                    className="border rounded-xl p-6 hover:shadow-lg transition"
                  >
                    <h3 className="text-2xl font-bold mb-3">{post.title}</h3>
                    <div
                      className="prose prose-sm text-gray-600 mb-4 line-clamp-4"
                      dangerouslySetInnerHTML={cleanHtml(post.blog)}
                    />
                    <div className="text-sm text-gray-500 mb-4">
                      {post.date} • {post.time} • {post.location}
                    </div>

                    {getImages(post.image).length > 0 && (
                      <div className="flex flex-wrap gap-3 mb-5">
                        {getImages(post.image).slice(0, 4).map((src, i) => (
                          <img
                            key={i}
                            src={src}
                            alt=""
                            className="w-24 h-24 object-cover rounded-lg"
                            onError={(e) => (e.currentTarget.style.display = "none")}
                          />
                        ))}
                      </div>
                    )}

                    <div className="flex gap-3">
                      <button
                        onClick={() => editBlog(post._id)}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteBlog(post._id)}
                        className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center gap-3 mt-10">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`w-12 h-12 rounded-lg font-bold ${
                      currentPage === page
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 hover:bg-gray-300"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminBlog;