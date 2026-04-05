import { useDispatch, useSelector } from "react-redux";
import { fetchPhotos, fetchVideos } from "../api/meadia";
import { setLoading, setResult, setError } from "../redux/features/searchslice";
import { useEffect } from "react";
import Resutlpage from "./Resutlpage";

const Resultgrid = () => {
  const dispatch = useDispatch();
  const { query, activetabs, results, loading, error } = useSelector(
    (store) => store.search,
  );

  useEffect(
    function () {
      if (!query) return;
      const getData = async () => {
        try {
          dispatch(setLoading());
          let data = [];
          if (activetabs == "photos") {
            let response = await fetchPhotos(query);
            data = (response.results || []).map((item) => ({
              id: item.id,
              title: item.alt_description || "photo",
              type: "photo",
              thumbnail: item.urls.small,
              src: item.urls.full,
              url: item.links.html,
            }));
          }
          if (activetabs == "videos") {
            let response = await fetchVideos(query);
            data = response.videos.map((item) => ({
              id: item.id,
              type: "video",
              title: item.user.name || "video",
              thumbnail: item.image,
              src: item.video_files[0].link,
              url: item.url,
            }));
          }
          dispatch(setResult(data));
        } catch (error) {
          dispatch(setError(error.message));
        }
      };
      getData();
    },
    [query, activetabs],
  );

  if (error) return <h1>oops error aagaya....</h1>;
  if (loading) return <h1>loading....</h1>;

  return (
    <div className=" h-[80%] mx-auto flex gap-3 py-3 flex-wrap overflow-y-scroll">
      {results.map((item, idx) => {
        return (
          <div key={idx}>
            <Resutlpage item={item} />
          </div>
        );
      })}
    </div>
  );
};

export default Resultgrid;
