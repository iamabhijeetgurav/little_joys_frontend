import { useEffect, useRef, useState } from "react";
import { createCake, deleteCake, getAdminCakes, updateCake } from "../../../api/cakeApi";

const FLAVOURS = [
  "CHOCOLATE", "VANILLA", "STRAWBERRY", "ORANGE", "MANGO", "RASBERRY", "BLUEBERRY", "BLACK_FOREST",
  "BANANA", "BUTTERSCOTCH", "RED_VELVET", "FRUIT", "PINEAPPLE", "RASMALAI", "CHEESECAKE", "CUSTOM"
];
const CATEGORIES = ["EGG", "EGGLESS"];
const OCCASIONS = ["BIRTHDAY", "WEDDING", "ANNIVERSARIES", "BABY_SHOWER", "VALENTINE_SPECIALS", "CHRISTMAS", "SPECIAL_DAYS"];
const EMPTY_CAKE = {
  cakeName: "",
  price: "",
  description: "",
  flavours: "CHOCOLATE",
  category: "EGG",
  occasions: "BIRTHDAY",
  available: true,
  imageUrl: ""
};
const imageStorageKey = "littlejoys-admin-cake-image-urls";

const readImageUrls = () => {
  try {
    return JSON.parse(localStorage.getItem(imageStorageKey) || "{}");
  } catch {
    return {};
  }
};

const saveImageUrls = urls => localStorage.setItem(imageStorageKey, JSON.stringify(urls));

const CakesPage = () => {
  const [cakes, setCakes] = useState([]);
  const [form, setForm] = useState(EMPTY_CAKE);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const formRef = useRef(null);

  const loadCakes = async () => {
    setLoading(true);
    setError("");
    try {
      setCakes(await getAdminCakes());
    } catch (requestError) {
      setError(requestError.message || "Unable to load cakes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCakes();
  }, []);

  const updateField = event => {
    const { name, value, type, checked } = event.target;
    setForm(current => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  const startCreate = () => {
    setEditingId(null);
    setForm(EMPTY_CAKE);
    setError("");
    setStatusMessage("");
  };

  const startEdit = cake => {
    const imageUrls = readImageUrls();
    setEditingId(cake.id);
    setForm({
      cakeName: cake.cakeName || "",
      price: cake.price ?? "",
      description: cake.description || "",
      flavours: cake.flavours || "CHOCOLATE",
      category: cake.category || "EGG",
      occasions: cake.occasions || "BIRTHDAY",
      available: cake.available !== false,
      imageUrl: imageUrls[cake.id] || ""
    });
    setError("");
    setStatusMessage("");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const saveCake = async event => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setStatusMessage("");

    const payload = {
      cakeName: form.cakeName.trim(),
      price: form.price,
      description: form.description.trim(),
      flavours: form.flavours,
      category: form.category,
      occasions: form.occasions,
      available: form.available
    };

    try {
      const saved = editingId ? await updateCake(editingId, payload) : await createCake(payload);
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
      setStatusMessage(editingId ? "Cake updated." : "Cake created.");
      startCreate();
      await loadCakes();
    } catch (requestError) {
      setError(requestError.message || "Unable to save the cake.");
      setLoading(false);
    }
  };

  const removeCake = async cake => {
    if (!window.confirm(`Delete ${cake.cakeName}?`)) {
      return;
    }

    setLoading(true);
    setError("");
    try {
      await deleteCake(cake.id);
      const imageUrls = readImageUrls();
      delete imageUrls[cake.id];
      saveImageUrls(imageUrls);
      setStatusMessage("Cake deleted.");
      await loadCakes();
    } catch (requestError) {
      setError(requestError.message || "Unable to delete the cake.");
      setLoading(false);
    }
  };

  const imageUrls = readImageUrls();

  return (
    <section className="admin-module">
      <div className="admin-module-heading">
        <div>
          <p>Product management</p>
          <h2>Cakes</h2>
        </div>
        <button type="button" onClick={startCreate}>New cake</button>
      </div>

      <div className="admin-info-note">
        Cake image URLs are saved only in this browser&apos;s local storage. The current backend cake API has no image field,
        so URLs are not guaranteed to persist across browsers, devices, or backend changes.
      </div>

      <form ref={formRef} className="admin-cake-form" onSubmit={saveCake}>
        <h3>{editingId ? "Edit cake" : "Add cake"}</h3>
        <label htmlFor="cake-name">Name</label>
        <input id="cake-name" name="cakeName" value={form.cakeName} onChange={updateField} required maxLength={100} />
        <label htmlFor="cake-price">Price</label>
        <input id="cake-price" name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={updateField} required />
        <label htmlFor="cake-description">Description</label>
        <textarea id="cake-description" name="description" value={form.description} onChange={updateField} maxLength={255} />
        <label htmlFor="cake-flavour">Flavour</label>
        <select id="cake-flavour" name="flavours" value={form.flavours} onChange={updateField}>
          {FLAVOURS.map(value => <option key={value} value={value}>{value.replaceAll("_", " ")}</option>)}
        </select>
        <label htmlFor="cake-category">Category</label>
        <select id="cake-category" name="category" value={form.category} onChange={updateField}>
          {CATEGORIES.map(value => <option key={value} value={value}>{value}</option>)}
        </select>
        <label htmlFor="cake-occasion">Occasion</label>
        <select id="cake-occasion" name="occasions" value={form.occasions} onChange={updateField}>
          {OCCASIONS.map(value => <option key={value} value={value}>{value.replaceAll("_", " ")}</option>)}
        </select>
        <label htmlFor="cake-image">Image URL (local browser only)</label>
        <input id="cake-image" name="imageUrl" type="url" value={form.imageUrl} onChange={updateField} />
        <label className="admin-checkbox">
          <input name="available" type="checkbox" checked={form.available} onChange={updateField} />
          Available
        </label>
        <div className="admin-form-actions">
          <button type="submit" disabled={loading}>{loading ? "Saving..." : editingId ? "Update cake" : "Create cake"}</button>
          {editingId && <button type="button" className="admin-secondary-button" onClick={startCreate}>Cancel</button>}
        </div>
      </form>

      {error && <div className="admin-form-message error" role="alert">{error}</div>}
      {statusMessage && <div className="admin-form-message" role="status">{statusMessage}</div>}

      <div className="admin-cake-grid">
        {loading && <p>Loading cakes...</p>}
        {!loading && cakes.map(cake => (
          <article className="admin-cake-card" key={cake.id}>
            {imageUrls[cake.id] ? (
              <img src={imageUrls[cake.id]} alt={cake.cakeName} />
            ) : (
              <div className="admin-cake-placeholder">No image</div>
            )}
            <div className="admin-cake-card-body">
              <h3>{cake.cakeName}</h3>
              <p>{cake.description}</p>
              <strong>{cake.price}</strong>
              <span>{cake.flavours?.replaceAll("_", " ")} · {cake.category} · {cake.available ? "Available" : "Unavailable"}</span>
              <div className="admin-card-actions">
                <button type="button" onClick={() => startEdit(cake)}>Edit</button>
                <button type="button" className="admin-danger-button" onClick={() => removeCake(cake)}>Delete</button>
              </div>
            </div>
          </article>
        ))}
        {!loading && cakes.length === 0 && <p>No cakes found.</p>}
      </div>
    </section>
  );
};

export default CakesPage;
