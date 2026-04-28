import { createClient } from "contentful";
import { useState, useEffect } from "react";

const client = createClient({
  space: "zzex9nweuedh",
  environment: "master",
  accessToken: import.meta.env.VITE_API_KEY,
});

export const useFetchProject = () => {
  const [loading, setloading] = useState(true);
  const [project, setProject] = useState([]);

  const getData = async () => {
    try {
      const response = await client.getEntries({
        content_type: "projects",
      });
      const projects = response.items.map((item) => {
        const { title, url, image } = item.fields;
        const id = item.sys.id;
        const img = image?.fields?.file?.url;
        return { title, url, image: img, id };
      });
      setProject(projects);
      setloading(false);
    } catch (error) {
      console.log(error);
      setloading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);
  return { loading, project };
};

//To track the data in the console, we can use the following code:

// client
//   .getEntries({
//     content_type: "projects",
//   })
//   .then((response) => console.log(response));
