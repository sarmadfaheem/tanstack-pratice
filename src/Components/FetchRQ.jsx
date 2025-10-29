import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deletePost, fetchPosts, updatePost } from "../API/api";
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

function FetchRQ() {
  const [pagenumber, setPageNumber] = useState(0);

  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["posts", pagenumber],
    queryFn: () => fetchPosts(pagenumber),
  });

  const deletemutation = useMutation({
    mutationFn: (id) => deletePost(id),
    onSuccess: (id) => {
      queryClient.setQueryData(["posts", pagenumber], (curElem) => {
        return curElem?.filter((post) => post.id !== id);
      });
    },
  });

  const updatemutation = useMutation({
    mutationFn: (id) => updatePost(id),
    onSuccess: (data, id) => {
      queryClient.setQueryData(["posts", pagenumber], (posts) => {
        return posts?.map((post) => {
          return post.id === id ? { ...post, title: data.data.title } : post;
        });
      });
    },
  });

  if (isLoading) return "Loading...";

  return (
    <div>
      <title>Fetch React Query</title>
      <div>
        <Link to="/">Home</Link>
      </div>
      {data?.map((post) => {
        const { id, title, body } = post;
        return (
          <div key={id}>
            <NavLink to={`/rq/${id}`}>
              <div>
                <li>
                  <p>ID: {id}</p>
                  <p>Title: {title}</p>
                  <p>Body: {body}</p>
                </li>
              </div>
            </NavLink>
            <button onClick={() => deletemutation.mutate(id)}>Delete</button>
            <button onClick={() => updatemutation.mutate(id)}>Update</button>
          </div>
        );
      })}
      <button
        disabled={pagenumber === 0 ? true : false}
        onClick={() => {
          setPageNumber((prev) => prev - 4);
        }}
      >
        Prev
      </button>
      <p>{pagenumber / 4 + 1}</p>
      <button
        onClick={() => {
          setPageNumber((prev) => prev + 4);
        }}
      >
        Next
      </button>
    </div>
  );
}

export default FetchRQ;
