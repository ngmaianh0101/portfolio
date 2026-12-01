/* ==========================================================================
   LOCAL PERSISTENCE (IndexedDB for multi-photo galleries & CV file + localStorage)
   ========================================================================== */

(function () {
  const DB_NAME = "MaiAnhMarioPortfolioDB";
  const DB_VERSION = 1;
  const STORE_MEDIA = "media";

  function openDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_MEDIA)) {
          db.createObjectStore(STORE_MEDIA, { keyPath: "key" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbGet(key) {
    try {
      const db = await openDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_MEDIA, "readonly");
        const store = tx.objectStore(STORE_MEDIA);
        const req = store.get(key);
        req.onsuccess = () => resolve(req.result ? req.result.value : null);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return null;
    }
  }

  async function dbSet(key, value) {
    try {
      const db = await openDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_MEDIA, "readwrite");
        const store = tx.objectStore(STORE_MEDIA);
        const req = store.put({ key, value });
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return false;
    }
  }

  async function dbDelete(key) {
    try {
      const db = await openDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_MEDIA, "readwrite");
        const store = tx.objectStore(STORE_MEDIA);
        const req = store.delete(key);
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return false;
    }
  }

  function fileToOptimizedDataUrl(file, maxWidth = 1800, quality = 0.92) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(reader.result);
        img.onload = () => {
          // Keep original data URL if already within maxWidth and small enough to stay razor-sharp
          if (img.width <= maxWidth && file.size <= 1.5 * 1024 * 1024) {
            resolve(reader.result);
            return;
          }
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const webp = canvas.toDataURL("image/webp", quality);
          resolve(webp.startsWith("data:image/webp") ? webp : canvas.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function fileToRawDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }

  window.PortfolioStorage = {
    getPref(key, fallback) {
      try {
        const raw = localStorage.getItem("maianh_" + key);
        return raw !== null ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },

    setPref(key, value) {
      try {
        localStorage.setItem("maianh_" + key, JSON.stringify(value));
      } catch {
        // Ignore small pref quota errors
      }
    },

    async getExpPhotos(expId) {
      return (await dbGet("exp_photos_" + expId)) || [];
    },

    async addExpPhotos(expId, fileList) {
      const existing = await this.getExpPhotos(expId);
      const added = [];
      for (const file of fileList) {
        if (!file.type.startsWith("image/")) continue;
        const dataUrl = await fileToOptimizedDataUrl(file);
        added.push({
          id: "ph_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
          name: file.name,
          dataUrl
        });
      }
      const next = existing.concat(added);
      await dbSet("exp_photos_" + expId, next);
      return next;
    },

    async removeExpPhoto(expId, photoId) {
      const existing = await this.getExpPhotos(expId);
      const next = existing.filter((p) => p.id !== photoId);
      await dbSet("exp_photos_" + expId, next);
      return next;
    },

    async getHeroAvatar() {
      return await dbGet("hero_avatar");
    },

    async setHeroAvatar(file) {
      const dataUrl = await fileToOptimizedDataUrl(file, 420, 0.85);
      await dbSet("hero_avatar", dataUrl);
      return dataUrl;
    },

    async getCvFile() {
      return await dbGet("attached_cv_file");
    },

    async setCvFile(file) {
      const dataUrl = file.type.startsWith("image/")
        ? await fileToOptimizedDataUrl(file, 1400, 0.88)
        : await fileToRawDataUrl(file);
      const payload = { name: file.name, type: file.type, dataUrl };
      await dbSet("attached_cv_file", payload);
      return payload;
    },

    async clearCvFile() {
      return await dbDelete("attached_cv_file");
    }
  };
})();
