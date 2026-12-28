// src/pages/AdminEvent.tsx
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import axios from "axios";
import moment from "moment";
import { Editor } from "@tinymce/tinymce-react";
import BaseUrl from "../../BaseUrl";
import { cleanHtml, matches } from "../../safeContent";
import AdminNav from "./AdminNav";

const ITEMS_PER_PAGE = 10;

interface EventItem {
  _id: string;
  title: string;
  blog: string;
  image: string | string[];
  location: string;
  time: string;
  date: string;
}

const AdminEvent: React.FC = () => {
  const [title, setTitle] = useState<string>("");
  const [blog, setBlog] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [images, setImages] = useState<File[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
  const [data, setData] = useState<EventItem[]>([]);
  const [editID, setEditID] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>(""); // ← renamed & used consistently
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    fetchEvents();
  }, []);

  const editorInit = {
    height: 350,
    menubar: false,
    plugins:
      "advlist autolink lists link image charmap print preview anchor searchreplace visualblocks code fullscreen insertdatetime media table paste help wordcount",
    toolbar:
      "undo redo | blocks | bold italic forecolor | alignleft aligncenter alignright alignjustify " +
      "| bullist numlist outdent indent | removeformat | help",
    content_style:
      "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
    placeholder: "Write your event description here...",
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setImages((prev) => [...prev, ...files]);
    }
  };

  const resetForm = () => {
    setTitle("");
    setBlog("");
    setLocation("");
    setDate("");
    setTime("");
    setImages([]);
    setEditID("");
    setMessage("");
    setCurrentPage(1);
    fetchEvents();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!title.trim() || !blog.trim() || !location.trim() || !date || !time) {
      setMessage("Title, description, location, date and time are required.");
      setLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("blog", blog);
      formData.append("location", location.trim());
      formData.append("time", moment(time, "HH:mm").format("h:mm A"));
      formData.append("date", date);

      images.forEach((img) => formData.append("image", img));

      const response = editID
        ? await axios.patch(`${BaseUrl}editEvent/${editID}`, formData)
        : await axios.post(`${BaseUrl}addEvent`, formData);

      if (response.data.status) {
        resetForm();
        setMessage(editID ? "Event updated successfully" : "Event created successfully");
      } else {
        setMessage(response.data.message || "Failed to save event");
      }
    } catch (err) {
      setMessage("Failed to save event");
      console.error(err);
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 5000);
    }
  };

  const fetchEvents = async () => {
    try {
      const res = await axios.get<{ data: EventItem[] }>(`${BaseUrl}getEvent`);
      setData(res.data.data || []);
    } catch (err) {
      setMessage("Failed to load events");
      console.error(err);
    }
  };

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const filtered = data.filter(
    (item) =>
      matches(item.title, searchTerm) ||
      matches(item.date, searchTerm)
  );

  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  const deleteEvent = async (id: string) => {
    if (!confirm("Delete this event permanently?")) return;
    try {
      await axios.delete(`${BaseUrl}DeleteEvent/${id}`);
      setMessage("Event deleted");
      fetchEvents();
    } catch {
      setMessage("Delete failed");
    } finally {
      setTimeout(() => setMessage(""), 4000);
    }
  };

  const editEvent = (id: string) => {
    const ev = data.find((e) => e._id === id);
    if (ev) {
      setTitle(ev.title);
      setBlog(ev.blog);
      setLocation(ev.location || "");
      setDate(ev.date || "");
      // Stored as e.g. "3:05 PM" (sometimes with a narrow no-break space)
      const parsed = moment((ev.time || "").replace(/\s/g, " "), "h:mm A");
      setTime(parsed.isValid() ? parsed.format("HH:mm") : "");
      setEditID(id);
      setImages([]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Helper to safely render images
  const getImageArray = (img: string | string[]): string[] => {
    return Array.isArray(img) ? img : img ? [img] : [];
  };

  return (
    <>
      <AdminNav />

      <div className="container mx-auto px-4 py-10 max-w-7xl">
        <h1 className="text-5xl font-bold text-center mb-12 uppercase text-gray-800">
          Manage Events
        </h1>

        {message && (
          <div
            className={`max-w-4xl mx-auto mb-8 p-5 rounded-xl text-white text-center font-semibold ${
              message.includes("success") || message.includes("deleted")
                ? "bg-green-600"
                : "bg-red-600"
            }`}
          >
            {message}
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-10">
          {/* ===== FORM ===== */}
          <div className="bg-gray-300 rounded-2xl p-8 text-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-2xl font-bold block mb-3">
                  {editID ? "Edit Event" : "Create New Event"}
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Event title..."
                  className="w-full p-4 rounded-lg text-black"
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label className="text-xl font-semibold block mb-3">
                  Description
                </label>
                <Editor
                  apiKey="26vk7puhkio44wc8sgdmcz6lf9drp96sb5cfl3s31gmn5ra2"
                  value={blog}
                  init={editorInit}
                  onEditorChange={setBlog}
                />
              </div>

              <div>
                <label htmlFor="event-location" className="text-xl font-semibold block mb-3">
                  Location
                </label>
                <input
                  id="event-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Venue, address or online link..."
                  className="w-full p-4 rounded-lg text-black"
                  required
                  disabled={loading}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="event-date" className="text-xl font-semibold block mb-3">
                    Date
                  </label>
                  <input
                    id="event-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-4 rounded-lg text-black"
                    required
                    disabled={loading}
                  />
                </div>
                <div>
                  <label htmlFor="event-time" className="text-xl font-semibold block mb-3">
                    Time
                  </label>
                  <input
                    id="event-time"
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full p-4 rounded-lg text-black"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div>
                <label className="text-xl font-semibold block mb-3">
                  Upload Images
                </label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="w-full file:mr-4 file:py-3 file:px-6 file:rounded-full file:bg-white file:text-blue-700 file:font-bold"
                  disabled={loading}
                />
                {images.length > 0 && (
                  <div className="grid grid-cols-6 gap-3 mt-5">
                    {images.map((file, i) => (
                      <img
                        key={i}
                        src={URL.createObjectURL(file)}
                        alt="preview"
                        className="w-full h-24 object-cover rounded-lg border-4 border-white shadow"
                      />
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-white text-blue-700 font-bold py-4 rounded-xl text-xl hover:bg-gray-100 disabled:opacity-60"
              >
                {loading ? "Saving..." : editID ? "Update" : "Create"}
              </button>

              {editID && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="w-full bg-gray-700 hover:bg-gray-600 py-4 rounded-xl font-bold"
                >
                  Cancel Edit
                </button>
              )}
            </form>
          </div>

          {/* ===== LIST ===== */}
          <div className="bg-gray-300 rounded-2xl shadow-2xl p-8">
            <input
              type="text"
              placeholder="Search by title or date..."
              value={searchTerm}
              onChange={handleSearch}
              className="w-full p-4 border-2 rounded-xl mb-8 focus:outline-none focus:border-blue-500"
            />

            <div className="space-y-8 max-h-screen overflow-y-auto">
              {paginated.length === 0 ? (
                <p className="text-center text-gray-500 py-16 text-lg">
                  {searchTerm ? "No events found" : "No events yet"}
                </p>
              ) : (
                paginated.map((event) => (
                  <div
                    key={event._id}
                    className="border-b pb-8 last:border-0 hover:bg-gray-50 rounded-xl -mx-6 px-6 py-6"
                  >
                    <div className="grid grid-cols-4 gap-4 mb-6">
                      {getImageArray(event.image).slice(0, 4).map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt={`Image ${i + 1}`}
                          className="w-full h-32 object-cover rounded-lg shadow"
                          onError={(e) => (e.currentTarget.style.display = "none")}
                        />
                      ))}
                    </div>

                    <h3 className="text-2xl font-bold text-gray-800 mb-3">
                      {event.title}
                    </h3>

                    <div
                      className="prose prose-sm text-gray-700 mb-4 line-clamp-4"
                      dangerouslySetInnerHTML={cleanHtml(event.blog)}
                    />

                    <div className="text-sm text-gray-600">
                      {event.date} • {event.time} <br />
                      {event.location}
                    </div>

                    <div className="flex gap-4 mt-6">
                      <button
                        onClick={() => editEvent(event._id)}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteEvent(event._id)}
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
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setCurrentPage(p)}
                    className={`w-12 h-12 rounded-lg font-bold transition ${
                      currentPage === p
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 hover:bg-gray-300"
                    }`}
                  >
                    {p}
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

export default AdminEvent;