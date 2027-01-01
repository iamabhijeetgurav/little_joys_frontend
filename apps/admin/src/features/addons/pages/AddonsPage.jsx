import { useEffect, useRef, useState } from "react";
import { createAddon, deleteAddon, getAdminAddons, updateAddon } from "../../../api/addonApi";

const EMPTY_ADDON = {
  name: "",
  price: "",
  description: "",
  available: true,
  imageUrl: ""
};
const imageStorageKey = "littlejoys-admin-addon-image-urls";

const readImageUrls = () => {
  try {
    return JSON.parse(localStorage.getItem(imageStorageKey) || "{}");
  } catch {
    return {};
  }
};

const saveImageUrls = urls => localStorage.setItem(imageStorageKey, JSON.stringify(urls));

const AddonsPage = () => {
  const [addons, setAddons] = useState([]);
  const [form, setForm] = useState(EMPTY_ADDON);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const formRef = useRef(null);

  const loadAddons = async () => {
    setLoading(true);
    setError("");
    try {
      setAddons(await getAdminAddons());
    } catch (requestError) {
      setError(requestError.message || "Unable to load add-ons.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAddons();
  }, []);

  const updateField = event => {
    const { name, value, type, checked } = event.target;
    setForm(current => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  const startCreate = () => {
    setEditingId(null);
    setForm(EMPTY_ADDON);
    setError("");
    setStatusMessage("");
  };

  const startEdit = addon => {
    const imageUrls = readImageUrls();
    setEditingId(addon.id);
    setForm({
      name: addon.name || "",
      price: addon.price ?? "",
      description: addon.description || "",
      available: addon.available !== false,
      imageUrl: imageUrls[addon.id] || ""
    });
    setError("");
    setStatusMessage("");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const saveAddon = async event => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setStatusMessage("");

    const payload = {
      name: form.name.trim(),
      price: form.price,
      description: form.description.trim(),
      available: form.available
    };

    try {
      const saved = editingId ? await updateAddon(editingId, payload) : await createAddon(payload);
      const savedId = editingId || saved?.id;
      if (savedId) {
        const imageUrls = readImageUrls();
        if (form.imageUrl.trim()) {
          imageUrls[savedId] = form.imageUrl.trim();
        } else {
          delete imageUrls[savedId];
        }
        saveImageUrls(imageUrls);
      }
      setStatusMessage(editingId ? "Add-on updated." : "Add-on created.");
      startCreate();
      await loadAddons();
    } catch (requestError) {
      setError(requestError.message || "Unable to save the add-on.");
      setLoading(false);
    }
  };

  const removeAddon = async addon => {
    if (!window.confirm(`Delete ${addon.name}?`)) {
      return;
    }

    setLoading(true);
    setError("");
    try {
      await deleteAddon(addon.id);
      const imageUrls = readImageUrls();
      delete imageUrls[addon.id];
      saveImageUrls(imageUrls);
      setStatusMessage("Add-on deleted.");
      await loadAddons();
    } catch (requestError) {
      setError(requestError.message || "Unable to delete the add-on.");
      setLoading(false);
    }
  };

  const imageUrls = readImageUrls();

  return (
    <section className="admin-module">
      <div className="admin-module-heading">
        <div>
          <p>Product management</p>
          <h2>Add-ons</h2>
        </div>
        <button type="button" onClick={startCreate}>New add-on</button>
      </div>

      <div className="admin-info-note">
        Add-on image URLs are saved only in this browser&apos;s local storage. The current backend add-on API has no image
        field, so URLs are not guaranteed to persist across browsers, devices, or backend changes.
      </div>

      <form ref={formRef} className="admin-cake-form" onSubmit={saveAddon}>
        <h3>{editingId ? "Edit add-on" : "Add add-on"}</h3>
        <label htmlFor="addon-name">Name</label>
        <input id="addon-name" name="name" value={form.name} onChange={updateField} required maxLength={100} />
        <label htmlFor="addon-price">Price</label>
        <input id="addon-price" name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={updateField} required />
        <label htmlFor="addon-description">Description</label>
        <textarea id="addon-description" name="description" value={form.description} onChange={updateField} maxLength={255} />
        <label htmlFor="addon-image">Image URL (local browser only)</label>
        <input id="addon-image" name="imageUrl" type="url" value={form.imageUrl} onChange={updateField} />
        <label className="admin-checkbox">
          <input name="available" type="checkbox" checked={form.available} onChange={updateField} />
          Available
        </label>
        <div className="admin-form-actions">
          <button type="submit" disabled={loading}>{loading ? "Saving..." : editingId ? "Update add-on" : "Create add-on"}</button>
          {editingId && <button type="button" className="admin-secondary-button" onClick={startCreate}>Cancel</button>}
        </div>
      </form>

      {error && <div className="admin-form-message error" role="alert">{error}</div>}
      {statusMessage && <div className="admin-form-message" role="status">{statusMessage}</div>}

      <div className="admin-cake-grid">
        {loading && <p>Loading add-ons...</p>}
        {!loading && addons.map(addon => (
          <article className="admin-cake-card" key={addon.id}>
            {imageUrls[addon.id] ? (
              <img src={imageUrls[addon.id]} alt={addon.name} />
            ) : (
              <div className="admin-cake-placeholder">No image</div>
            )}
            <div className="admin-cake-card-body">
              <h3>{addon.name}</h3>
              <p>{addon.description}</p>
              <strong>{addon.price}</strong>
              <span>{addon.available ? "Available" : "Unavailable"}</span>
              <div className="admin-card-actions">
                <button type="button" onClick={() => startEdit(addon)}>Edit</button>
                <button type="button" className="admin-danger-button" onClick={() => removeAddon(addon)}>Delete</button>
              </div>
            </div>
          </article>
        ))}
        {!loading && addons.length === 0 && <p>No add-ons found.</p>}
      </div>
    </section>
  );
};

export default AddonsPage;
