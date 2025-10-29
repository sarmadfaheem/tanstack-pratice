import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { fetchIndPost } from "../API/api";

function FetchInd() {
  const { id } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ["post", id],
    queryFn: () => fetchIndPost(id),
  });

  if (isLoading) return "Loading..";

  return (
    <>
      <div>
        <Link to="/">Home</Link>
      </div>
      <div>
        <h2>Post Detail - {id}</h2>
        <p>ID: {data.id} </p>
        <p>Title: {data.title}</p>
        <p>Body: {data.body}</p>
      </div>
      <div>
        <Link to="/rq">Go Back</Link>
      </div>
    </>
  );
}

export default FetchInd;
