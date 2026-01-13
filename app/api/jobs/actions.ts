export const fetchJobById = async (id: string) => {
  try {
    const response = await fetch(`${process.env.BASE_URL}/jobs/${id}`);

    if (!response.ok) {
      throw new Error("Error fetching Job");
    }

    const responseJson = await response.json();

    return responseJson;
  } catch (error) {
    console.log("FETCH JOB BY ID ERROR", error);
  }
};
