export const getCorrection = async (text) => {
    try {
      const res = await fetch("http://localhost:5000/correct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      return data.corrected;
    } catch (err) {
      console.error(err);
      return text;
    }
  };