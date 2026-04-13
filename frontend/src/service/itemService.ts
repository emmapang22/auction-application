export const getSpecificItem = async (itemId: string) => {
  try {
    const response = await fetch(`http://localhost:3000/item/${itemId}`);

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Kunde inte hämta auktionen från api");

    return null;
  }
};
